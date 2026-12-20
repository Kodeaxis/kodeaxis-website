// Cloudflare Pages Function: POST /api/contact
// Validates a form submission on the server and emails it to KodeAxis through Resend.
// Secrets (set in Cloudflare Pages > Settings > Variables and Secrets, never in frontend code):
//   RESEND_API_KEY     required
//   CONTACT_TO         optional, defaults to kodeaxis.official@gmail.com
//   CONTACT_FROM       optional, defaults to "KodeAxis Website <onboarding@resend.dev>"
//   ALLOWED_ORIGINS    optional, comma-separated extra origins (e.g. https://www.example.com)
//   RESEND_API_URL     optional, for testing only

const DEFAULT_TO = "kodeaxis.official@gmail.com";
const DEFAULT_FROM = "KodeAxis Website <onboarding@resend.dev>";
const MIN_FILL_MS = 2500;       // humans need a moment to fill a form
const MAX_BODY_CHARS = 20000;

const SERVICES = ["Web & App Development", "AI & Business Automation", "Creative Design & Video", "Digital Marketing & Social Media", "Digital Advertising", "Business Solutions", "Website Maintenance & Support", "General Enquiry"];
const CATEGORIES = ["Business Partnerships", "Technology Partnerships", "Education Partnerships", "Startup Collaborations", "Creative & Marketing Partnerships"];

const FORMS = {
  contact: {
    subject: "New Project Enquiry | KodeAxis",
    heading: "New project enquiry",
    fields: [
      { key: "name", label: "Full name", required: true, min: 2, max: 100 },
      { key: "email", label: "Email address", required: true, type: "email" },
      { key: "phone", label: "Phone number", max: 30, type: "phone" },
      { key: "company", label: "Company or organization", max: 120 },
      { key: "service", label: "Service required", required: true, oneOf: SERVICES },
      { key: "budget", label: "Project budget", max: 60 },
      { key: "details", label: "Project details", required: true, min: 10, max: 3000, multiline: true }
    ]
  },
  partnership: {
    subject: "New Partnership Enquiry | KodeAxis",
    heading: "New partnership enquiry",
    fields: [
      { key: "organization", label: "Organization or company", required: true, min: 2, max: 120 },
      { key: "name", label: "Contact person", required: true, min: 2, max: 100 },
      { key: "email", label: "Email address", required: true, type: "email" },
      { key: "category", label: "Partnership category", required: true, oneOf: CATEGORIES },
      { key: "website", label: "Website or portfolio", max: 200, type: "url" },
      { key: "details", label: "Collaboration details", required: true, min: 10, max: 3000, multiline: true }
    ]
  },
  newsletter: {
    subject: "New Newsletter Subscriber | KodeAxis",
    heading: "New newsletter subscriber",
    fields: [{ key: "email", label: "Email address", required: true, type: "email" }]
  }
};

const HEADERS = { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" };
const reply = (status, body, extra = {}) => new Response(JSON.stringify(body), { status, headers: { ...HEADERS, ...extra } });
const fail = (status, message, extra) => reply(status, { ok: false, message, ...extra });

const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const EMAIL_RE = /^[^\s@<>(),;:"\\]+@[^\s@<>(),;:"\\]+\.[^\s@<>(),;:"\\]{2,}$/;
const CONTROL_RE = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/;

function originAllowed(request, env) {
  try {
    const own = new URL(request.url).origin;
    const allowed = new Set([own, ...String(env.ALLOWED_ORIGINS || "").split(",").map(x => x.trim()).filter(Boolean)]);
    const origin = request.headers.get("Origin");
    const referer = request.headers.get("Referer");
    const candidate = origin || (referer ? new URL(referer).origin : "");
    return !!candidate && allowed.has(candidate);
  } catch { return false; }
}

function validate(spec, input) {
  const errors = {}, values = {};
  for (const f of spec.fields) {
    let v = input[f.key];
    v = typeof v === "string" ? v.replace(/\r\n?/g, "\n").trim() : "";
    if (!f.multiline) v = v.replace(/\s+/g, " ");
    values[f.key] = v;
    if (!v) { if (f.required) errors[f.key] = `${f.label} is required.`; continue; }
    if (CONTROL_RE.test(v)) { errors[f.key] = `${f.label} contains invalid characters.`; continue; }
    if (f.min && v.length < f.min) errors[f.key] = `${f.label} must be at least ${f.min} characters.`;
    else if ((f.max || 254) && v.length > (f.max || 254)) errors[f.key] = `${f.label} must be at most ${f.max || 254} characters.`;
    else if (f.type === "email" && !EMAIL_RE.test(v)) errors[f.key] = "Please enter a valid email address.";
    else if (f.type === "phone" && !/^[0-9+()\-.\s]{5,30}$/.test(v)) errors[f.key] = "Please enter a valid phone number.";
    else if (f.type === "url" && !/^https?:\/\/[^\s]+\.[^\s]+$/i.test(v)) errors[f.key] = "Please enter a full web address starting with http:// or https://.";
    else if (f.oneOf && !f.oneOf.includes(v)) errors[f.key] = `Please choose a valid ${f.label.toLowerCase()}.`;
  }
  return { errors, values };
}

function buildEmail(spec, values) {
  const sent = new Date();
  const nepal = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kathmandu" }).format(sent);
  const rows = spec.fields.filter(f => values[f.key]);
  const text = [spec.heading.toUpperCase(), "", ...rows.map(f => f.multiline ? `${f.label}:\n${values[f.key]}\n` : `${f.label}: ${values[f.key]}`), `Received: ${nepal} (Nepal time)`, `Reply to this email to answer ${values.name || values.email}.`].join("\n");
  const html = `<div style="font-family:Arial,Helvetica,sans-serif;color:#18231f;max-width:640px">
<h2 style="margin:0 0 16px;color:#142d4e">${esc(spec.heading)}</h2>
<table style="border-collapse:collapse;width:100%">${rows.map(f => `<tr><td style="padding:8px 12px 8px 0;vertical-align:top;color:#5a635b;white-space:nowrap">${esc(f.label)}</td><td style="padding:8px 0;vertical-align:top;${f.multiline ? "white-space:pre-wrap;" : ""}">${f.key === "email" ? `<a href="mailto:${esc(values.email)}">${esc(values.email)}</a>` : esc(values[f.key])}</td></tr>`).join("")}</table>
<p style="margin-top:20px;color:#5a635b;font-size:13px">Received ${esc(nepal)} (Nepal time). Reply to this email to answer ${esc(values.name || values.email)}.</p></div>`;
  return { text, html };
}

export async function onRequestPost({ request, env }) {
  if (!originAllowed(request, env)) return fail(403, "This request is not allowed.");
  if (!/application\/json/i.test(request.headers.get("Content-Type") || "")) return fail(415, "Unsupported request format.");

  let raw;
  try { raw = await request.text(); } catch { return fail(400, "Invalid request."); }
  if (raw.length > MAX_BODY_CHARS) return fail(413, "Your message is too large.");
  let input;
  try { input = JSON.parse(raw); } catch { return fail(400, "Invalid request."); }
  if (!input || typeof input !== "object" || Array.isArray(input)) return fail(400, "Invalid request.");

  const spec = FORMS[input.formType];
  if (!spec) return fail(400, "Unknown form.");

  // Spam protection: hidden honeypot field (bots fill it in) and a minimum fill time.
  if (typeof input._hp === "string" && input._hp.trim() !== "") return reply(200, { ok: true });
  const elapsed = Number(input.elapsed);
  if (!Number.isFinite(elapsed) || elapsed < MIN_FILL_MS) return fail(429, "Please take a moment to review your message, then send it again.");

  const { errors, values } = validate(spec, input);
  if (Object.keys(errors).length) return fail(400, "Please check the form and try again.", { errors });

  if (!env.RESEND_API_KEY) {
    console.error("contact: RESEND_API_KEY is not configured");
    return fail(500, "Our enquiry system is temporarily unavailable. Please contact us on WhatsApp or by email instead.");
  }

  const { text, html } = buildEmail(spec, values);
  const key = /^[A-Za-z0-9-]{16,64}$/.test(String(input.submissionId || "")) ? input.submissionId : crypto.randomUUID();
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 10000);
  try {
    const res = await fetch(env.RESEND_API_URL || "https://api.resend.com/emails", {
      method: "POST",
      signal: ctrl.signal,
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json", "Idempotency-Key": key },
      body: JSON.stringify({ from: env.CONTACT_FROM || DEFAULT_FROM, to: [env.CONTACT_TO || DEFAULT_TO], reply_to: values.email, subject: spec.subject, html, text })
    });
    if (!res.ok) {
      console.error("contact: email provider rejected the message", res.status, (await res.text()).slice(0, 300));
      return fail(502, "We couldn't send your message right now. Please try again in a few minutes, or contact us on WhatsApp or by email.");
    }
    return reply(200, { ok: true });
  } catch (err) {
    console.error("contact: email provider request failed", err && err.name);
    return fail(502, "We couldn't send your message right now. Please try again in a few minutes, or contact us on WhatsApp or by email.");
  } finally { clearTimeout(timer); }
}

export const onRequest = () => reply(405, { ok: false, message: "Method not allowed." }, { Allow: "POST" });

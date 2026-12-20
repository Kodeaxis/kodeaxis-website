var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// api/contact.js
var DEFAULT_TO = "kodeaxis.official@gmail.com";
var DEFAULT_FROM = "KodeAxis Website <onboarding@resend.dev>";
var MIN_FILL_MS = 2500;
var MAX_BODY_CHARS = 2e4;
var SERVICES = ["Web & App Development", "AI & Business Automation", "Creative Design & Video", "Digital Marketing & Social Media", "Digital Advertising", "Business Solutions", "Website Maintenance & Support", "General Enquiry"];
var CATEGORIES = ["Business Partnerships", "Technology Partnerships", "Education Partnerships", "Startup Collaborations", "Creative & Marketing Partnerships"];
var FORMS = {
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
      { key: "details", label: "Project details", required: true, min: 10, max: 3e3, multiline: true }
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
      { key: "details", label: "Collaboration details", required: true, min: 10, max: 3e3, multiline: true }
    ]
  },
  newsletter: {
    subject: "New Newsletter Subscriber | KodeAxis",
    heading: "New newsletter subscriber",
    fields: [{ key: "email", label: "Email address", required: true, type: "email" }]
  }
};
var HEADERS = { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" };
var reply = /* @__PURE__ */ __name((status, body, extra = {}) => new Response(JSON.stringify(body), { status, headers: { ...HEADERS, ...extra } }), "reply");
var fail = /* @__PURE__ */ __name((status, message, extra) => reply(status, { ok: false, message, ...extra }), "fail");
var esc = /* @__PURE__ */ __name((s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]), "esc");
var EMAIL_RE = /^[^\s@<>(),;:"\\]+@[^\s@<>(),;:"\\]+\.[^\s@<>(),;:"\\]{2,}$/;
var CONTROL_RE = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/;
function originAllowed(request, env) {
  try {
    const own = new URL(request.url).origin;
    const allowed = /* @__PURE__ */ new Set([own, ...String(env.ALLOWED_ORIGINS || "").split(",").map((x) => x.trim()).filter(Boolean)]);
    const origin = request.headers.get("Origin");
    const referer = request.headers.get("Referer");
    const candidate = origin || (referer ? new URL(referer).origin : "");
    return !!candidate && allowed.has(candidate);
  } catch {
    return false;
  }
}
__name(originAllowed, "originAllowed");
function validate(spec, input) {
  const errors = {}, values = {};
  for (const f of spec.fields) {
    let v = input[f.key];
    v = typeof v === "string" ? v.replace(/\r\n?/g, "\n").trim() : "";
    if (!f.multiline) v = v.replace(/\s+/g, " ");
    values[f.key] = v;
    if (!v) {
      if (f.required) errors[f.key] = `${f.label} is required.`;
      continue;
    }
    if (CONTROL_RE.test(v)) {
      errors[f.key] = `${f.label} contains invalid characters.`;
      continue;
    }
    if (f.min && v.length < f.min) errors[f.key] = `${f.label} must be at least ${f.min} characters.`;
    else if ((f.max || 254) && v.length > (f.max || 254)) errors[f.key] = `${f.label} must be at most ${f.max || 254} characters.`;
    else if (f.type === "email" && !EMAIL_RE.test(v)) errors[f.key] = "Please enter a valid email address.";
    else if (f.type === "phone" && !/^[0-9+()\-.\s]{5,30}$/.test(v)) errors[f.key] = "Please enter a valid phone number.";
    else if (f.type === "url" && !/^https?:\/\/[^\s]+\.[^\s]+$/i.test(v)) errors[f.key] = "Please enter a full web address starting with http:// or https://.";
    else if (f.oneOf && !f.oneOf.includes(v)) errors[f.key] = `Please choose a valid ${f.label.toLowerCase()}.`;
  }
  return { errors, values };
}
__name(validate, "validate");
function buildEmail(spec, values) {
  const sent = /* @__PURE__ */ new Date();
  const nepal = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kathmandu" }).format(sent);
  const rows = spec.fields.filter((f) => values[f.key]);
  const text = [spec.heading.toUpperCase(), "", ...rows.map((f) => f.multiline ? `${f.label}:
${values[f.key]}
` : `${f.label}: ${values[f.key]}`), `Received: ${nepal} (Nepal time)`, `Reply to this email to answer ${values.name || values.email}.`].join("\n");
  const html = `<div style="font-family:Arial,Helvetica,sans-serif;color:#18231f;max-width:640px">
<h2 style="margin:0 0 16px;color:#142d4e">${esc(spec.heading)}</h2>
<table style="border-collapse:collapse;width:100%">${rows.map((f) => `<tr><td style="padding:8px 12px 8px 0;vertical-align:top;color:#5a635b;white-space:nowrap">${esc(f.label)}</td><td style="padding:8px 0;vertical-align:top;${f.multiline ? "white-space:pre-wrap;" : ""}">${f.key === "email" ? `<a href="mailto:${esc(values.email)}">${esc(values.email)}</a>` : esc(values[f.key])}</td></tr>`).join("")}</table>
<p style="margin-top:20px;color:#5a635b;font-size:13px">Received ${esc(nepal)} (Nepal time). Reply to this email to answer ${esc(values.name || values.email)}.</p></div>`;
  return { text, html };
}
__name(buildEmail, "buildEmail");
async function onRequestPost({ request, env }) {
  if (!originAllowed(request, env)) return fail(403, "This request is not allowed.");
  if (!/application\/json/i.test(request.headers.get("Content-Type") || "")) return fail(415, "Unsupported request format.");
  let raw;
  try {
    raw = await request.text();
  } catch {
    return fail(400, "Invalid request.");
  }
  if (raw.length > MAX_BODY_CHARS) return fail(413, "Your message is too large.");
  let input;
  try {
    input = JSON.parse(raw);
  } catch {
    return fail(400, "Invalid request.");
  }
  if (!input || typeof input !== "object" || Array.isArray(input)) return fail(400, "Invalid request.");
  const spec = FORMS[input.formType];
  if (!spec) return fail(400, "Unknown form.");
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
  const timer = setTimeout(() => ctrl.abort(), 1e4);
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
  } finally {
    clearTimeout(timer);
  }
}
__name(onRequestPost, "onRequestPost");
var onRequest = /* @__PURE__ */ __name(() => reply(405, { ok: false, message: "Method not allowed." }, { Allow: "POST" }), "onRequest");

// ../.wrangler/tmp/pages-G9GaqK/functionsRoutes-0.6776376890923157.mjs
var routes = [
  {
    routePath: "/api/contact",
    mountPath: "/api",
    method: "POST",
    middlewares: [],
    modules: [onRequestPost]
  },
  {
    routePath: "/api/contact",
    mountPath: "/api",
    method: "",
    middlewares: [],
    modules: [onRequest]
  }
];

// ../../../../AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/path-to-regexp/dist.es2015/index.js
function lexer(str) {
  var tokens = [];
  var i = 0;
  while (i < str.length) {
    var char = str[i];
    if (char === "*" || char === "+" || char === "?") {
      tokens.push({ type: "MODIFIER", index: i, value: str[i++] });
      continue;
    }
    if (char === "\\") {
      tokens.push({ type: "ESCAPED_CHAR", index: i++, value: str[i++] });
      continue;
    }
    if (char === "{") {
      tokens.push({ type: "OPEN", index: i, value: str[i++] });
      continue;
    }
    if (char === "}") {
      tokens.push({ type: "CLOSE", index: i, value: str[i++] });
      continue;
    }
    if (char === ":") {
      var name = "";
      var j = i + 1;
      while (j < str.length) {
        var code = str.charCodeAt(j);
        if (
          // `0-9`
          code >= 48 && code <= 57 || // `A-Z`
          code >= 65 && code <= 90 || // `a-z`
          code >= 97 && code <= 122 || // `_`
          code === 95
        ) {
          name += str[j++];
          continue;
        }
        break;
      }
      if (!name)
        throw new TypeError("Missing parameter name at ".concat(i));
      tokens.push({ type: "NAME", index: i, value: name });
      i = j;
      continue;
    }
    if (char === "(") {
      var count = 1;
      var pattern = "";
      var j = i + 1;
      if (str[j] === "?") {
        throw new TypeError('Pattern cannot start with "?" at '.concat(j));
      }
      while (j < str.length) {
        if (str[j] === "\\") {
          pattern += str[j++] + str[j++];
          continue;
        }
        if (str[j] === ")") {
          count--;
          if (count === 0) {
            j++;
            break;
          }
        } else if (str[j] === "(") {
          count++;
          if (str[j + 1] !== "?") {
            throw new TypeError("Capturing groups are not allowed at ".concat(j));
          }
        }
        pattern += str[j++];
      }
      if (count)
        throw new TypeError("Unbalanced pattern at ".concat(i));
      if (!pattern)
        throw new TypeError("Missing pattern at ".concat(i));
      tokens.push({ type: "PATTERN", index: i, value: pattern });
      i = j;
      continue;
    }
    tokens.push({ type: "CHAR", index: i, value: str[i++] });
  }
  tokens.push({ type: "END", index: i, value: "" });
  return tokens;
}
__name(lexer, "lexer");
function parse(str, options) {
  if (options === void 0) {
    options = {};
  }
  var tokens = lexer(str);
  var _a = options.prefixes, prefixes = _a === void 0 ? "./" : _a, _b = options.delimiter, delimiter = _b === void 0 ? "/#?" : _b;
  var result = [];
  var key = 0;
  var i = 0;
  var path = "";
  var tryConsume = /* @__PURE__ */ __name(function(type) {
    if (i < tokens.length && tokens[i].type === type)
      return tokens[i++].value;
  }, "tryConsume");
  var mustConsume = /* @__PURE__ */ __name(function(type) {
    var value2 = tryConsume(type);
    if (value2 !== void 0)
      return value2;
    var _a2 = tokens[i], nextType = _a2.type, index = _a2.index;
    throw new TypeError("Unexpected ".concat(nextType, " at ").concat(index, ", expected ").concat(type));
  }, "mustConsume");
  var consumeText = /* @__PURE__ */ __name(function() {
    var result2 = "";
    var value2;
    while (value2 = tryConsume("CHAR") || tryConsume("ESCAPED_CHAR")) {
      result2 += value2;
    }
    return result2;
  }, "consumeText");
  var isSafe = /* @__PURE__ */ __name(function(value2) {
    for (var _i = 0, delimiter_1 = delimiter; _i < delimiter_1.length; _i++) {
      var char2 = delimiter_1[_i];
      if (value2.indexOf(char2) > -1)
        return true;
    }
    return false;
  }, "isSafe");
  var safePattern = /* @__PURE__ */ __name(function(prefix2) {
    var prev = result[result.length - 1];
    var prevText = prefix2 || (prev && typeof prev === "string" ? prev : "");
    if (prev && !prevText) {
      throw new TypeError('Must have text between two parameters, missing text after "'.concat(prev.name, '"'));
    }
    if (!prevText || isSafe(prevText))
      return "[^".concat(escapeString(delimiter), "]+?");
    return "(?:(?!".concat(escapeString(prevText), ")[^").concat(escapeString(delimiter), "])+?");
  }, "safePattern");
  while (i < tokens.length) {
    var char = tryConsume("CHAR");
    var name = tryConsume("NAME");
    var pattern = tryConsume("PATTERN");
    if (name || pattern) {
      var prefix = char || "";
      if (prefixes.indexOf(prefix) === -1) {
        path += prefix;
        prefix = "";
      }
      if (path) {
        result.push(path);
        path = "";
      }
      result.push({
        name: name || key++,
        prefix,
        suffix: "",
        pattern: pattern || safePattern(prefix),
        modifier: tryConsume("MODIFIER") || ""
      });
      continue;
    }
    var value = char || tryConsume("ESCAPED_CHAR");
    if (value) {
      path += value;
      continue;
    }
    if (path) {
      result.push(path);
      path = "";
    }
    var open = tryConsume("OPEN");
    if (open) {
      var prefix = consumeText();
      var name_1 = tryConsume("NAME") || "";
      var pattern_1 = tryConsume("PATTERN") || "";
      var suffix = consumeText();
      mustConsume("CLOSE");
      result.push({
        name: name_1 || (pattern_1 ? key++ : ""),
        pattern: name_1 && !pattern_1 ? safePattern(prefix) : pattern_1,
        prefix,
        suffix,
        modifier: tryConsume("MODIFIER") || ""
      });
      continue;
    }
    mustConsume("END");
  }
  return result;
}
__name(parse, "parse");
function match(str, options) {
  var keys = [];
  var re = pathToRegexp(str, keys, options);
  return regexpToFunction(re, keys, options);
}
__name(match, "match");
function regexpToFunction(re, keys, options) {
  if (options === void 0) {
    options = {};
  }
  var _a = options.decode, decode = _a === void 0 ? function(x) {
    return x;
  } : _a;
  return function(pathname) {
    var m = re.exec(pathname);
    if (!m)
      return false;
    var path = m[0], index = m.index;
    var params = /* @__PURE__ */ Object.create(null);
    var _loop_1 = /* @__PURE__ */ __name(function(i2) {
      if (m[i2] === void 0)
        return "continue";
      var key = keys[i2 - 1];
      if (key.modifier === "*" || key.modifier === "+") {
        params[key.name] = m[i2].split(key.prefix + key.suffix).map(function(value) {
          return decode(value, key);
        });
      } else {
        params[key.name] = decode(m[i2], key);
      }
    }, "_loop_1");
    for (var i = 1; i < m.length; i++) {
      _loop_1(i);
    }
    return { path, index, params };
  };
}
__name(regexpToFunction, "regexpToFunction");
function escapeString(str) {
  return str.replace(/([.+*?=^!:${}()[\]|/\\])/g, "\\$1");
}
__name(escapeString, "escapeString");
function flags(options) {
  return options && options.sensitive ? "" : "i";
}
__name(flags, "flags");
function regexpToRegexp(path, keys) {
  if (!keys)
    return path;
  var groupsRegex = /\((?:\?<(.*?)>)?(?!\?)/g;
  var index = 0;
  var execResult = groupsRegex.exec(path.source);
  while (execResult) {
    keys.push({
      // Use parenthesized substring match if available, index otherwise
      name: execResult[1] || index++,
      prefix: "",
      suffix: "",
      modifier: "",
      pattern: ""
    });
    execResult = groupsRegex.exec(path.source);
  }
  return path;
}
__name(regexpToRegexp, "regexpToRegexp");
function arrayToRegexp(paths, keys, options) {
  var parts = paths.map(function(path) {
    return pathToRegexp(path, keys, options).source;
  });
  return new RegExp("(?:".concat(parts.join("|"), ")"), flags(options));
}
__name(arrayToRegexp, "arrayToRegexp");
function stringToRegexp(path, keys, options) {
  return tokensToRegexp(parse(path, options), keys, options);
}
__name(stringToRegexp, "stringToRegexp");
function tokensToRegexp(tokens, keys, options) {
  if (options === void 0) {
    options = {};
  }
  var _a = options.strict, strict = _a === void 0 ? false : _a, _b = options.start, start = _b === void 0 ? true : _b, _c = options.end, end = _c === void 0 ? true : _c, _d = options.encode, encode = _d === void 0 ? function(x) {
    return x;
  } : _d, _e = options.delimiter, delimiter = _e === void 0 ? "/#?" : _e, _f = options.endsWith, endsWith = _f === void 0 ? "" : _f;
  var endsWithRe = "[".concat(escapeString(endsWith), "]|$");
  var delimiterRe = "[".concat(escapeString(delimiter), "]");
  var route = start ? "^" : "";
  for (var _i = 0, tokens_1 = tokens; _i < tokens_1.length; _i++) {
    var token = tokens_1[_i];
    if (typeof token === "string") {
      route += escapeString(encode(token));
    } else {
      var prefix = escapeString(encode(token.prefix));
      var suffix = escapeString(encode(token.suffix));
      if (token.pattern) {
        if (keys)
          keys.push(token);
        if (prefix || suffix) {
          if (token.modifier === "+" || token.modifier === "*") {
            var mod = token.modifier === "*" ? "?" : "";
            route += "(?:".concat(prefix, "((?:").concat(token.pattern, ")(?:").concat(suffix).concat(prefix, "(?:").concat(token.pattern, "))*)").concat(suffix, ")").concat(mod);
          } else {
            route += "(?:".concat(prefix, "(").concat(token.pattern, ")").concat(suffix, ")").concat(token.modifier);
          }
        } else {
          if (token.modifier === "+" || token.modifier === "*") {
            throw new TypeError('Can not repeat "'.concat(token.name, '" without a prefix and suffix'));
          }
          route += "(".concat(token.pattern, ")").concat(token.modifier);
        }
      } else {
        route += "(?:".concat(prefix).concat(suffix, ")").concat(token.modifier);
      }
    }
  }
  if (end) {
    if (!strict)
      route += "".concat(delimiterRe, "?");
    route += !options.endsWith ? "$" : "(?=".concat(endsWithRe, ")");
  } else {
    var endToken = tokens[tokens.length - 1];
    var isEndDelimited = typeof endToken === "string" ? delimiterRe.indexOf(endToken[endToken.length - 1]) > -1 : endToken === void 0;
    if (!strict) {
      route += "(?:".concat(delimiterRe, "(?=").concat(endsWithRe, "))?");
    }
    if (!isEndDelimited) {
      route += "(?=".concat(delimiterRe, "|").concat(endsWithRe, ")");
    }
  }
  return new RegExp(route, flags(options));
}
__name(tokensToRegexp, "tokensToRegexp");
function pathToRegexp(path, keys, options) {
  if (path instanceof RegExp)
    return regexpToRegexp(path, keys);
  if (Array.isArray(path))
    return arrayToRegexp(path, keys, options);
  return stringToRegexp(path, keys, options);
}
__name(pathToRegexp, "pathToRegexp");

// ../../../../AppData/Local/npm-cache/_npx/32026684e21afda6/node_modules/wrangler/templates/pages-template-worker.ts
var escapeRegex = /[.+?^${}()|[\]\\]/g;
function getOriginalPathPrefix(requestPath, normalizedPrefix) {
  let end = 0;
  for (let index = 0; index < normalizedPrefix.length; index++) {
    end++;
    if (normalizedPrefix[index] === "/") {
      while (requestPath[end] === "/") {
        end++;
      }
    }
  }
  return requestPath.slice(0, end);
}
__name(getOriginalPathPrefix, "getOriginalPathPrefix");
function* executeRequest(request) {
  const requestPath = new URL(request.url).pathname;
  const normalizedRequestPath = requestPath.replace(/\/+/g, "/");
  for (const route of [...routes].reverse()) {
    if (route.method && route.method !== request.method) {
      continue;
    }
    const routeMatcher = match(route.routePath.replace(escapeRegex, "\\$&"), {
      end: false
    });
    const mountMatcher = match(route.mountPath.replace(escapeRegex, "\\$&"), {
      end: false
    });
    const matchResult = routeMatcher(requestPath) || routeMatcher(normalizedRequestPath);
    const originalMountMatch = mountMatcher(requestPath);
    const mountMatchResult = originalMountMatch || mountMatcher(normalizedRequestPath);
    if (matchResult && mountMatchResult) {
      const path = originalMountMatch ? originalMountMatch.path : getOriginalPathPrefix(requestPath, mountMatchResult.path);
      for (const handler of route.middlewares.flat()) {
        yield {
          handler,
          params: matchResult.params,
          path
        };
      }
    }
  }
  for (const route of routes) {
    if (route.method && route.method !== request.method) {
      continue;
    }
    const routeMatcher = match(route.routePath.replace(escapeRegex, "\\$&"), {
      end: true
    });
    const mountMatcher = match(route.mountPath.replace(escapeRegex, "\\$&"), {
      end: false
    });
    const matchResult = routeMatcher(requestPath);
    const mountMatchResult = mountMatcher(requestPath);
    if (matchResult && mountMatchResult && route.modules.length) {
      for (const handler of route.modules.flat()) {
        yield {
          handler,
          params: matchResult.params,
          path: matchResult.path
        };
      }
      break;
    }
  }
}
__name(executeRequest, "executeRequest");
var pages_template_worker_default = {
  async fetch(originalRequest, env, workerContext) {
    let request = originalRequest;
    const handlerIterator = executeRequest(request);
    let data = {};
    let isFailOpen = false;
    const next = /* @__PURE__ */ __name(async (input, init) => {
      if (input !== void 0) {
        let url = input;
        if (typeof input === "string") {
          url = new URL(input, request.url).toString();
        }
        request = new Request(url, init);
      }
      const result = handlerIterator.next();
      if (result.done === false) {
        const { handler, params, path } = result.value;
        const context = {
          request: new Request(request.clone()),
          functionPath: path,
          next,
          params,
          get data() {
            return data;
          },
          set data(value) {
            if (typeof value !== "object" || value === null) {
              throw new Error("context.data must be an object");
            }
            data = value;
          },
          env,
          waitUntil: workerContext.waitUntil.bind(workerContext),
          passThroughOnException: /* @__PURE__ */ __name(() => {
            isFailOpen = true;
          }, "passThroughOnException")
        };
        const response = await handler(context);
        if (!(response instanceof Response)) {
          throw new Error("Your Pages function should return a Response");
        }
        return cloneResponse(response);
      } else if ("ASSETS") {
        const response = await env["ASSETS"].fetch(request);
        return cloneResponse(response);
      } else {
        const response = await fetch(request);
        return cloneResponse(response);
      }
    }, "next");
    try {
      return await next();
    } catch (error) {
      if (isFailOpen) {
        const response = await env["ASSETS"].fetch(request);
        return cloneResponse(response);
      }
      throw error;
    }
  }
};
var cloneResponse = /* @__PURE__ */ __name((response) => (
  // https://fetch.spec.whatwg.org/#null-body-status
  new Response(
    [101, 204, 205, 304].includes(response.status) ? null : response.body,
    response
  )
), "cloneResponse");
export {
  pages_template_worker_default as default
};

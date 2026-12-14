import React from "react";
import { GA_ID } from "./seo.js";

const UPDATED = "December 13, 2026";
const CONTACT = [
  "For questions or requests, contact:",
  "KodeAxis — Kathmandu, Nepal",
  "Email: kodeaxis.official@gmail.com"
];

export const legalDocs = {
  privacy: {
    title: "Privacy Policy",
    intro: [
      "At KodeAxis, we respect your privacy and are committed to protecting the personal information you share with us.",
      "This Privacy Policy explains what information we collect, how we use it, and how we protect it when you visit our website or contact us."
    ],
    sections: [
      { h: "1. Information We Collect", p: ["We may collect the following information:"],
        ul: ["Name", "Email address", "Phone number", "Company or organization name", "Project details and enquiries", "Information submitted through contact forms", "Website usage information, such as browser type, device information, and visited pages"],
        after: ["We only collect information that is reasonably necessary for our business activities."] },
      { h: "2. How We Use Your Information", p: ["We may use your information to:"],
        ul: ["Respond to enquiries and messages.", "Provide requested services.", "Understand project requirements.", "Communicate about projects and business opportunities.", "Improve our website and user experience.", "Maintain website security and prevent misuse.", "Meet applicable legal requirements."] },
      { h: "3. Information Sharing", p: ["We do not sell your personal information.", "We may share information with trusted service providers when necessary to operate our website, communicate with customers, or deliver services.", "We may also disclose information when required by applicable law."] },
      { h: "4. Data Security", p: ["We take reasonable measures to protect personal information against unauthorized access, loss, misuse, or disclosure.", "However, no online system or method of electronic storage is completely secure."] },
      { h: "5. Cookies and Analytics", p: ["Our website may use cookies and analytics tools to understand visitor behavior, improve website performance, and provide a better experience.", "You can manage cookies through your browser settings or through our cookie preferences. Where legally required, we will request consent before using non-essential cookies. See our Cookie Policy for details."] },
      { h: "6. Third-Party Services", p: ["Our website may contain links to third-party platforms, including social media websites and external services.", "We are not responsible for the privacy practices or content of those external platforms."] },
      { h: "7. Your Privacy Rights", p: ["Subject to applicable law, you may request to:"],
        ul: ["Access your personal information.", "Correct inaccurate information.", "Request deletion of your information.", "Withdraw consent where processing is based on consent.", "Ask questions about how your information is handled."] },
      { h: "8. Children's Privacy", p: ["Our website is not intended to knowingly collect personal information from children without appropriate authorization or legal basis."] },
      { h: "9. Changes to This Policy", p: ["We may update this Privacy Policy when our services, website, or legal requirements change.", "Updates will be published on this page with a revised date."] },
      { h: "10. Contact Us", p: ["For privacy-related questions or requests, contact:", "KodeAxis, Kathmandu, Nepal", "Email: kodeaxis.official@gmail.com"] }
    ],
    outro: "By using our website, you acknowledge that you have read this Privacy Policy."
  },
  terms: {
    title: "Terms & Conditions",
    intro: [
      "Welcome to KodeAxis. These Terms & Conditions govern your access to and use of the KodeAxis website and services.",
      "By accessing our website or using our services, you agree to these terms."
    ],
    sections: [
      { h: "1. About KodeAxis", p: ["KodeAxis is a Nepal-based technology and digital solutions initiative focused on website development, web applications, UI/UX design, digital marketing, creative services, technology education, and business solutions."] },
      { h: "2. Use of Our Website", p: ["By using this website, you agree to:"],
        ul: ["Provide accurate information when submitting enquiries.", "Use the website for lawful purposes.", "Avoid activities that could damage, disrupt, or compromise the website.", "Respect our intellectual property and content.", "Avoid unauthorized access to website systems or data."] },
      { h: "3. Our Services", p: ["KodeAxis may provide services including:"],
        ul: ["Website and web application development.", "UI/UX and graphic design.", "Digital marketing and social media management.", "Technology education and training.", "Business and digital solutions."],
        after: ["Service availability may change over time. Not every service listed on the website is necessarily available for immediate booking."] },
      { h: "4. Project Agreements", p: ["Specific project requirements, pricing, payment terms, delivery schedules, revisions, and responsibilities will be agreed upon separately between KodeAxis and the client.", "A project will begin only after the relevant terms have been confirmed."] },
      { h: "5. Payments and Refunds", p: ["Payment arrangements will be communicated and agreed upon before work begins.", "Any advance payments, milestones, cancellations, refunds, and additional charges will follow the applicable project agreement."] },
      { h: "6. Intellectual Property", p: ["Unless otherwise agreed in writing:"],
        ul: ["KodeAxis retains ownership of its original website content, branding, designs, and materials.", "Clients retain ownership of materials they provide.", "Ownership and usage rights for commissioned project deliverables will be defined in the relevant project agreement.", "No content may be copied, reproduced, or redistributed without appropriate permission."] },
      { h: "7. Third-Party Services", p: ["Our website may link to or integrate with third-party services and platforms.", "We do not control those services and are not responsible for their availability, policies, or content."] },
      { h: "8. Limitation of Liability", p: ["We aim to provide reliable information and services. However, we do not guarantee uninterrupted website availability or that every website feature will always be error-free.", "To the extent permitted by applicable law, KodeAxis will not be responsible for indirect losses arising from the use of this website.", "Nothing in these terms excludes liability that cannot legally be excluded."] },
      { h: "9. Changes to These Terms", p: ["We may update these Terms & Conditions when our services, website, or business requirements change.", "Updated terms will be published on this page with a revised date."] },
      { h: "10. Governing Law", p: ["These Terms & Conditions are intended to be governed by the applicable laws of Nepal, subject to any mandatory legal requirements."] },
      { h: "11. Contact Information", p: ["For questions about these Terms & Conditions, contact:", "KodeAxis, Kathmandu, Nepal", "Email: kodeaxis.official@gmail.com"] }
    ],
    outro: "By using the KodeAxis website, you acknowledge that you have read and understood these Terms & Conditions."
  },
  cookies: {
    title: "Cookie Policy",
    intro: [
      "At KodeAxis, we use cookies and similar technologies to improve website functionality, understand visitor activity, and provide a better browsing experience.",
      "This Cookie Policy explains what cookies are, how we may use them, and how you can manage your preferences."
    ],
    sections: [
      { h: "Our current use", p: [GA_ID
        ? "This website uses analytics only if you accept analytics cookies. Marketing cookies are not currently used. Your cookie choice is stored in your browser so we can respect it on future visits."
        : "At present, this website does not use analytics or marketing cookies. The only information we store in your browser is your cookie preference, so we can respect your choice on future visits. If we add analytics or marketing tools in future, they will load only after you give consent, and this policy will be updated."] },
      { h: "1. What Are Cookies?", p: ["Cookies are small text files stored on your device when you visit a website.", "They help websites remember certain information, such as preferences, browsing sessions, and interactions."] },
      { h: "2. Types of Cookies We May Use", ul: [
        "Essential Cookies: These support basic website functionality, security, and navigation.",
        "Functional Cookies: These remember your preferences and settings to provide a more convenient experience.",
        "Analytics Cookies: These help us understand how visitors interact with our website, including which pages receive the most visits.",
        "Marketing Cookies: These may be used to measure advertising performance and understand the effectiveness of marketing campaigns."] },
      { h: "3. Why We Use Cookies", p: ["We may use cookies to:"],
        ul: ["Improve website performance.", "Maintain website functionality.", "Understand visitor behavior.", "Remember user preferences.", "Measure marketing and advertising performance.", "Improve our services and website experience."] },
      { h: "4. Third-Party Cookies", p: ["Some third-party services integrated into our website may use their own cookies.", "These may include analytics, advertising, embedded content, or social media services.", "Their cookie practices are governed by their respective privacy policies."] },
      { h: "5. Managing Cookie Preferences", p: ["You can manage or disable cookies through your browser settings, or change your choice at any time using the Cookie Preferences link in the footer of this website.", "Please note that disabling certain cookies may affect website functionality.", "Where required by applicable law, we will request your consent before placing non-essential cookies."] },
      { h: "6. Changes to This Policy", p: ["We may update this Cookie Policy when our website functionality, services, or legal requirements change.", "Any updates will be published on this page with a revised date."] },
      { h: "7. Contact Us", p: ["For questions about this Cookie Policy, contact:", "KodeAxis, Kathmandu, Nepal", "Email: kodeaxis.official@gmail.com"] }
    ]
  }
};

export function LegalBody({ doc }) {
  return (
    <section className="legal section-pad">
      <div className="container">
        <p className="legal-date">Last Updated: {UPDATED}</p>
        {doc.intro.map(t => <p key={t}>{t}</p>)}
        {doc.sections.map(sec => (
          <div key={sec.h}>
            <h2>{sec.h}</h2>
            {sec.p?.map(t => <p key={t}>{t}</p>)}
            {sec.ul && <ul>{sec.ul.map(t => { const k = t.indexOf(": "); return <li key={t}>{k > 0 && k < 30 ? <><b>{t.slice(0, k)}:</b> {t.slice(k + 2)}</> : t}</li>; })}</ul>}
            {sec.after?.map(t => <p key={t}>{t}</p>)}
          </div>
        ))}
        {doc.outro && <p><b>{doc.outro}</b></p>}
      </div>
    </section>
  );
}

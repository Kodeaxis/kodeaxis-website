// Central SEO settings. Edit SITE_URL to your real domain before deploying.
export const SITE_URL = "https://kodeaxis.com.np";
export const GA_ID = "";      // Google Analytics 4 measurement ID, e.g. "G-XXXXXXXXXX" (leave empty until you create it; it loads only after a visitor accepts analytics cookies)
export const GSC_TOKEN = "";  // Google Search Console HTML-tag verification code (the content="..." value)
export const SOCIAL_URLS = []; // Add your real profile URLs here too, so Google can link them to KodeAxis

export const routes = [
  { path: "/", title: "KodeAxis | Technology, Digital Solutions & Education in Nepal",
    description: "KodeAxis is a Nepal-based technology company offering website development, web applications, UI/UX design, digital marketing, creative services, and practical technology education." },
  { path: "/about", title: "About KodeAxis | Technology, Education & Business in Nepal",
    description: "Learn about KodeAxis, a Nepal-based company building digital solutions, sharing practical digital skills and helping businesses grow. Our mission, vision, values and journey." },
  { path: "/services", title: "Services: Web, UI/UX & Digital Marketing in Nepal | KodeAxis",
    description: "Explore KodeAxis services: website development, web applications, UI/UX design, digital marketing, graphic design, and business technology solutions for Nepal." },
  { path: "/services/website-development", title: "Website Development in Nepal | KodeAxis",
    description: "Modern, responsive websites for Nepali businesses: business websites, portfolios, landing pages, educational websites and online stores, built around your goals." },
  { path: "/services/web-application-development", title: "Web Application Development in Nepal | KodeAxis",
    description: "Custom web applications that simplify operations: business management systems, booking and ordering systems, admin dashboards and customer portals." },
  { path: "/services/ui-ux-design", title: "UI/UX Design Services in Nepal | KodeAxis",
    description: "Clean, user-friendly interface design for websites and mobile apps, including wireframes, prototypes and usability improvements." },
  { path: "/services/digital-marketing", title: "Digital Marketing & Social Media Management Nepal | KodeAxis",
    description: "Social media management, Meta ads, graphic design and brand identity to help businesses in Nepal reach the right audience and communicate clearly." },
  { path: "/academy", title: "KodeAxis Academy | Web Development Training in Nepal",
    description: "KodeAxis Academy is planned to offer practical, project-based training in web development, programming and digital skills for students and beginners in Nepal." },
  { path: "/projects", title: "Our Projects | Websites & Digital Products in Nepal | KodeAxis",
    description: "Projects connected with KodeAxis: Your Tiffin food ordering, Jalapadevi Water Solution Center, and Nepal Education Hub for online learning." },
  { path: "/faq", title: "FAQ | Web Development, Pricing & Process in Nepal | KodeAxis", description: "Answers to common questions about working with KodeAxis: services, website pricing, payments, timelines, revisions, training and international projects." },
  { path: "/blog", title: "Blog & Insights | Technology & Digital Growth | KodeAxis", description: "Practical insights on technology, web development, digital marketing, business and education from KodeAxis. Articles are planned and coming soon." },
  { path: "/careers", title: "Careers & Collaboration | KodeAxis", description: "Connect with KodeAxis as a developer, designer, marketer, educator or business collaborator. Learn how we want to work with motivated people as we grow." },
  { path: "/partnerships", title: "Partnerships & Collaborations | KodeAxis", description: "KodeAxis welcomes business, technology, education, startup and creative partnerships. Tell us about your idea and let's explore working together." },
  { path: "/testimonials", title: "Testimonials & Client Feedback | KodeAxis", description: "Client feedback for KodeAxis will be published here with permission. Worked with us? Share your experience, or start a project." },
  { path: "/resources", title: "Resources & Downloads | Guides & Templates | KodeAxis", description: "Practical guides, checklists, templates and learning materials for technology, business, digital marketing and careers, being prepared by KodeAxis." },
  { path: "/newsletter", title: "Newsletter | Technology & Digital Business Insights | KodeAxis", description: "Subscribe to the KodeAxis newsletter for practical technology updates, learning resources, business insights and company news. No unnecessary noise." },
  { path: "/privacy", title: "Privacy Policy | KodeAxis", description: "How KodeAxis collects, uses and protects personal information shared through its website and contact form." },
  { path: "/terms", title: "Terms & Conditions | KodeAxis", description: "Terms for using the KodeAxis website and engaging with its services, including project agreements, payments and intellectual property." },
  { path: "/cookies", title: "Cookie Policy | KodeAxis", description: "How KodeAxis uses cookies and similar technologies, and how you can manage your cookie preferences." },
  { path: "/contact", title: "Contact KodeAxis | Start Your Project in Nepal",
    description: "Contact KodeAxis in Kathmandu, Nepal to discuss a website, web application, design, marketing or training project. Email kodeaxis.official@gmail.com." }
];

export const orgSchema = () => ({
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": SITE_URL + "/#organization", name: "KodeAxis", url: SITE_URL + "/",
      logo: SITE_URL + "/brand/logo-dark.png", slogan: "Build. Learn. Grow.",
      description: "Nepal-based technology company offering digital solutions, creative services and practical technology education.",
      email: "kodeaxis.official@gmail.com",
      founder: { "@type": "Person", name: "Anish Basnet" },
      address: { "@type": "PostalAddress", addressLocality: "Kathmandu", addressCountry: "NP" },
      ...(SOCIAL_URLS.length ? { sameAs: SOCIAL_URLS } : {}) },
    { "@type": "WebSite", "@id": SITE_URL + "/#website", url: SITE_URL + "/", name: "KodeAxis", publisher: { "@id": SITE_URL + "/#organization" } }
  ]
});

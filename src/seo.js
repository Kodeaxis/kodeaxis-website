// Central SEO settings. Edit SITE_URL to your real domain before deploying.
export const SITE_URL = "https://kodeaxisnp.com";
// Service pages are built for the future domain: their canonical, OG url,
// Service schema and sitemap entries already point at kodeaxisnp.com.
export const DOMAIN_URL = "https://kodeaxisnp.com";
export const GA_ID = "";      // Google Analytics 4 measurement ID, e.g. "G-XXXXXXXXXX" (leave empty until you create it; it loads only after a visitor accepts analytics cookies)
export const GSC_TOKEN = "";  // Google Search Console HTML-tag verification code (the content="..." value)
export const SOCIAL_URLS = ["https://www.facebook.com/profile.php?id=61597223144866", "https://www.linkedin.com/in/kode-axis21", "https://github.com/Kodeaxis", "https://www.youtube.com/@Kodeaxis-o6e"];

export const routes = [
  { path: "/", title: "KodeAxis | Technology, Creativity & Growth for Businesses in Nepal",
    description: "KodeAxis helps businesses in Nepal grow online — websites, apps, AI automation, design and digital marketing. Packages from NPR 14,999. Based in Kathmandu, Nepal." },
  { path: "/about", title: "About KodeAxis & Founder Anish Basnet | Nepal",
    description: "KodeAxis was founded in Nepal by Anish Basnet. We combine software development, AI, creative production and digital marketing to help businesses move forward." },
  { path: "/services", title: "Our Services | Web, Apps, AI & Digital Marketing | KodeAxis",
    description: "Explore KodeAxis services in Nepal: websites, mobile apps, custom software, AI and automation, creative video production, social media, and digital advertising." },
  { path: "/pricing", title: "Website Packages & Pricing in Nepal | KodeAxis",
    description: "KodeAxis website packages in Nepal: Starter from NPR 14,999, Business from NPR 24,999, Growth / Custom from NPR 44,999. 50% advance, 50% on launch." },
  { path: "/services/website-development", canonicalBase: DOMAIN_URL, title: "Website Development in Nepal | KodeAxis",
    description: "Website development in Nepal by KodeAxis — fast, mobile-first business websites from NPR 14,999 with WhatsApp enquiries built in. Based in Kathmandu, Nepal.",
    service: { name: "Website Development in Nepal", serviceType: "Website development", description: "Business, portfolio, landing page and e-commerce website development in Nepal, mobile-first with WhatsApp enquiries built in." } },
  { path: "/services/app-development", canonicalBase: DOMAIN_URL, title: "App Development in Nepal | KodeAxis",
    description: "App development in Nepal by KodeAxis — Android and cross-platform mobile apps planned around your customers and operations. Based in Kathmandu, Nepal.",
    service: { name: "App Development in Nepal", serviceType: "Mobile app development", description: "Android and cross-platform mobile app development in Nepal for businesses, customer and e-commerce use cases." } },
  { path: "/services/ai-automation", canonicalBase: DOMAIN_URL, title: "AI Automation in Nepal | AI Features for Business | KodeAxis",
    description: "AI automation in Nepal by KodeAxis — AI chatbots, AI features and workflow automation that reduce repetitive work for businesses. Based in Kathmandu, Nepal.",
    service: { name: "AI Automation in Nepal", serviceType: "AI automation", description: "AI chatbots, AI features and business workflow automation in Nepal that reduce repetitive work and connect your tools." } },
  { path: "/services/web-application-development", title: "Web Application Development in Nepal | KodeAxis",
    description: "Custom web applications that simplify operations: business management systems, booking and ordering systems, admin dashboards and customer portals." },
  { path: "/services/ui-ux-design", title: "UI/UX Design Services in Nepal | KodeAxis",
    description: "Clean, user-friendly interface design for websites and mobile apps, including wireframes, prototypes and usability improvements." },
  { path: "/services/digital-marketing", canonicalBase: DOMAIN_URL, title: "Digital Marketing in Nepal | KodeAxis",
    description: "Digital marketing in Nepal by KodeAxis — social media management, content and Meta Ads for businesses that want to be seen and remembered. Kathmandu, Nepal.",
    service: { name: "Digital Marketing in Nepal", serviceType: "Digital marketing", description: "Social media management, content production and Meta Ads in Nepal for businesses building their online presence." } },
  { path: "/academy", title: "KodeAxis Academy | Web Development Training in Nepal",
    description: "KodeAxis Academy is planned to offer practical, project-based training in web development, programming and digital skills for students and beginners in Nepal." },
  { path: "/projects", title: "Our Projects | Websites & Digital Products in Nepal | KodeAxis",
    description: "5 real projects by KodeAxis: Your Tiffin, Nepal Education Hub, KodeAxis Business AI, KodeAxis Website and Jalapadevi Water Solutions." },
  { path: "/faq", title: "FAQ | Web Development, Pricing & Process in Nepal | KodeAxis", description: "Answers to common questions about working with KodeAxis: services, website pricing, payments, timelines, revisions, training and ongoing support." },
  { path: "/blog", title: "Blog | Website Cost, Google Reviews & Digital Growth in Nepal | KodeAxis", description: "Practical guides for businesses in Nepal: website cost, Google reviews, social media enquiries and digital growth, from KodeAxis Kathmandu." },
  { path: "/careers", title: "Careers & Collaboration | KodeAxis", description: "Connect with KodeAxis as a developer, designer, marketer, educator or business collaborator. Learn how we want to work with motivated people as we grow." },
  { path: "/partnerships", title: "Partnerships & Collaborations | KodeAxis", description: "KodeAxis welcomes business, technology, education, startup and creative partnerships. Tell us about your idea and let's explore working together." },
  { path: "/testimonials", hidden: true, title: "Testimonials & Client Feedback | KodeAxis", description: "Client feedback for KodeAxis will be published here with permission. Worked with us? Share your experience, or start a project." },
  { path: "/resources", hidden: true, title: "Resources & Downloads | Guides & Templates | KodeAxis", description: "Practical guides, checklists, templates and learning materials for technology, business, digital marketing and careers, being prepared by KodeAxis." },
  { path: "/newsletter", hidden: true, title: "Newsletter | Technology & Digital Business Insights | KodeAxis", description: "Subscribe to the KodeAxis newsletter for practical technology updates, learning resources, business insights and company news. No unnecessary noise." },
  { path: "/privacy", title: "Privacy Policy | KodeAxis", description: "How KodeAxis collects, uses and protects personal information shared through its website and contact form." },
  { path: "/terms", title: "Terms & Conditions | KodeAxis", description: "Terms for using the KodeAxis website and engaging with its services, including project agreements, payments and intellectual property." },
  { path: "/cookies", title: "Cookie Policy | KodeAxis", description: "How KodeAxis uses cookies and similar technologies, and how you can manage your cookie preferences." },
  { path: "/contact", title: "Contact KodeAxis | Start Your Project in Nepal",
    description: "Contact KodeAxis in Kathmandu, Nepal to discuss a website for your business. WhatsApp +977 9701854221 or email tech@kodeaxisnp.com." }
];

export const orgSchema = () => ({
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": SITE_URL + "/#organization", name: "KodeAxis",
      alternateName: ["Kode Axis", "KodeAxis Nepal", "Kode Axis Nepal", "kodeaxisnp", "CodeAxis", "Code Axis", "CodeAxis Nepal"], url: SITE_URL + "/",
      logo: SITE_URL + "/brand/logo-dark.png", slogan: "Don't just imagine the future. Engineer it.",
      description: "Nepal-based technology and digital innovation company offering web and app development, AI automation, creative production, digital marketing and advertising.",
      email: "tech@kodeaxisnp.com", telephone: "+9779701854221",
      contactPoint: { "@type": "ContactPoint", telephone: "+9779701854221", contactType: "customer service" },
      address: { "@type": "PostalAddress", addressLocality: "Kathmandu", addressCountry: "NP" },
      founder: { "@type": "Person", "@id": SITE_URL + "/#anish-basnet", name: "Anish Basnet", jobTitle: "Founder",
        worksFor: { "@id": SITE_URL + "/#organization" }, url: SITE_URL + "/about",
        sameAs: ["https://www.linkedin.com/in/kode-axis21", "https://github.com/Kodeaxis"] },
      ...(SOCIAL_URLS.length ? { sameAs: SOCIAL_URLS } : {}) },
    { "@type": "WebSite", "@id": SITE_URL + "/#website", url: SITE_URL + "/", name: "KodeAxis",
      alternateName: ["Kode Axis", "KodeAxis Nepal", "Kode Axis Nepal", "kodeaxisnp", "CodeAxis", "Code Axis", "CodeAxis Nepal"],
      publisher: { "@id": SITE_URL + "/#organization" } }
  ]
});

// Service schema for the SEO service pages. URLs already use the future
// domain (kodeaxisnp.com) so the pages are ready when it is connected.
export const serviceSchema = (route) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: route.service.name,
  serviceType: route.service.serviceType,
  description: route.service.description,
  url: DOMAIN_URL + route.path,
  provider: { "@type": "Organization", name: "KodeAxis", url: DOMAIN_URL + "/" },
  areaServed: { "@type": "Country", name: "Nepal" }
});

import React, { useState, useEffect, useRef } from "react";
import { routes, GA_ID, hotelFaqs, socialFaqs, clinicFaqs, salonFaqs, googleFaqs, behindFaqs } from "./seo.js";
import { legalDocs, LegalBody } from "./legal.jsx";
import { faqGroups } from "./faq.js";
import { articles, articleBySlug } from "./blog.js";
import { createRoot, hydrateRoot } from "react-dom/client";
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, Menu, X, Code2, PanelsTopLeft,
  Megaphone, GraduationCap, Briefcase, Compass, Cpu, Palette, RefreshCw, MessageSquare, Hourglass, Lightbulb, ShieldCheck, Target, BookOpen, Award, Users, TrendingUp, Mail, MessageCircle, Github,
  Linkedin, Instagram, Check, MoveUpRight
} from "lucide-react";
import "./styles.css";

const CONTACT_EMAIL = "tech@kodeaxisnp.com";
const WHATSAPP_NUMBER = "9779701854221"; // Official business number, country code, digits only (e.g. 97798XXXXXXXX). The WhatsApp button shows only when this is set.
// Add your real profile URLs. Only links that are filled in are shown.
const SOCIALS = { Facebook: "https://www.facebook.com/profile.php?id=61597223144866", Instagram: "", TikTok: "", LinkedIn: "https://www.linkedin.com/in/kode-axis21", GitHub: "https://github.com/Kodeaxis", YouTube: "https://www.youtube.com/@Behind-The-Business9", Quora: "https://www.quora.com/profile/KodeAxis", Reddit: "https://www.reddit.com/user/Kodeaxis/" };
const projects = [
  {
    number: "01", category: "Food technology | Online food ordering", name: "Your Tiffin", visual: "tiffin", image: "/projects/your-tiffin.jpg", imageSize: [960, 512], link: "https://yourtiffin.base44.app",
    description: ["Your Tiffin is a digital food ordering platform designed to make ordering fresh, quality meals easier and more convenient.", "The platform aims to connect customers with meal services through a simple digital experience, making food discovery, ordering, and order management more organized."],
    label: "Key features", tags: ["Online food ordering", "Digital menu and meal browsing", "Order management", "Customer accounts", "Order status updates", "Customer feedback and reviews"],
    focus: "Building a convenient digital ordering experience for customers and an organized management system for food operations."
  },
  {
    number: "02", category: "Education technology | Online learning", name: "Nepal Education Hub", visual: "education", video: "/projects/nepal-education-hub.mp4",
    description: ["Nepal Education Hub is an educational initiative focused on making quality learning resources more accessible to students across Nepal.", "Its goal is to support students through structured educational content, exam preparation resources, and interactive learning experiences."],
    label: "Key features", tags: ["SEE examination preparation", "Grade 11 and 12 NEB resources", "Model questions and practice materials", "Interactive quizzes", "Educational lessons and resources", "Student-focused learning experience"],
    focus: "Developing digital educational resources that make learning, practicing, and preparing for examinations easier for students."
  },
  {
    number: "03", category: "AI software | Business automation", name: "KodeAxis Business AI", visual: "education", link: "https://github.com/Kodeaxis/Kodeaxis-business-AI", linkLabel: "View code on GitHub (customer demo coming soon)",
    description: ["KodeAxis Business AI is a multi-tenant AI customer-communication platform built for businesses in Nepal, in Nepali and English including Roman Nepali.", "Businesses connect their channels, approve their knowledge, and AI answers customers while staff supervise a unified inbox, take over conversations, and capture leads."],
    label: "Key features", tags: ["AI customer replies", "Unified inbox", "Knowledge base with approval", "Lead capture", "Human takeover", "Nepali + English"],
    focus: "Helping businesses reply faster and never miss a customer enquiry, with humans always in control."
  },
  {
    number: "04", category: "Web development | Business website", name: "KodeAxis Website", visual: "tiffin",
    description: ["The official KodeAxis website: fast, mobile-first, with clear packages, WhatsApp enquiry, service pages and SEO built in.", "Designed, written and deployed by KodeAxis on Cloudflare, with analytics-ready cookie consent and a blog for practical business guides."],
    label: "Key features", tags: ["Mobile-first design", "WhatsApp enquiry", "SEO service pages", "Blog & insights", "Fast Cloudflare hosting"],
    focus: "Showing exactly what a KodeAxis business website looks like: clear prices, fast loading, enquiries on WhatsApp."
  },
  {
    number: "05", category: "E-commerce | Solar water heaters", name: "Jalapadevi Water Solutions", visual: "education",
    description: ["Online sales website for Rising solar water heaters, serving the Kathmandu Valley with product pages and enquiry flow.", "Built for online enquiries: clear product information, fast mobile pages and direct contact for customers ready to buy."],
    label: "Key features", tags: ["Product catalogue", "Online enquiries", "Mobile-first pages", "Kathmandu Valley service"],
    focus: "Turning Facebook and Google enquiries into real online sales for a Nepali business."
  }
];

const services = [
  { icon: Code2, number: "01", status: "PROJECTS OPEN", href: "/services#technology", title: "Web & app development", description: "Digital products designed around your customers, operations, and business goals.", items: ["Business and e-commerce websites", "Web applications and dashboards", "Mobile apps and UI/UX design"] },
  { icon: Cpu, number: "02", status: "PROJECTS OPEN", href: "/services#business", title: "AI & automation", description: "Practical AI integrations and automated workflows that reduce repetitive work.", items: ["AI chatbots and assistants", "Lead and email automation", "CRM and workflow integrations"] },
  { icon: Palette, number: "03", status: "PROJECTS OPEN", href: "/services#marketing", title: "Creative production", description: "Visual content that makes products, services, and brands easier to understand.", items: ["AI promotional videos", "Product and brand videos", "Graphic design and branding"] },
  { icon: Megaphone, number: "04", status: "PROJECTS OPEN", href: "/services#marketing", title: "Digital marketing", description: "Consistent content and marketing support for businesses building their online presence.", items: ["Social media management", "Content planning and production", "Brand communication"] },
  { icon: Target, number: "05", status: "PROJECTS OPEN", href: "/services#marketing", title: "Digital advertising", description: "Structured paid campaigns, monitoring, and reporting across Meta platforms.", items: ["Meta Ads setup and management", "Campaign monitoring", "Tracking and reporting"] },
  { icon: Briefcase, number: "06", status: "COMING SOON", href: "/services#business", title: "Business solutions", description: "Digital tools and connected systems that support day-to-day business operations.", items: ["Business digitalization", "Custom systems and integrations", "Ongoing technical support"] }
];

const divisions = [
  { id: "technology", live: true, status: "PROJECTS OPEN", kicker: "TECHNOLOGY", label: "Technology services", title: ["Practical solutions,", "built for the web."],
    intro: "We build practical digital solutions that help businesses, organizations and individuals establish a stronger digital presence and work more efficiently.",
    approach: "We focus on understanding your goals, identifying the right solution, and building digital products that are practical, reliable, and easy to use.",
    groups: [
      ["Website development", "We design and develop modern, responsive websites that help businesses present their services, reach customers, and grow online.", [
        "Business Websites: Professional websites that introduce your company, services, and brand.",
        "Portfolio Websites: Personal and professional portfolios to showcase skills, projects, and achievements.",
        "Landing Pages: Focused pages designed to promote products, services, or campaigns.",
        "E-commerce Websites: Available by assessment. Online stores need product management, checkout, payments and order management, so we assess each project first."]],
      ["Web application development", "We develop custom web applications that simplify business operations, improve workflows, and make everyday tasks easier to manage.", [
        "Business Management Systems: Digital systems to manage business operations and daily activities.",
        "Booking and Ordering Systems: Online solutions for appointments, reservations, and customer orders.",
        "Admin Dashboards: Centralized dashboards to manage data, users, content, and business activities.",
        "Customer Portals: Secure online spaces where customers can access services, information, and account details."]],
      ["UI/UX design", "We create clean, intuitive, and user-friendly interfaces focused on usability, accessibility, and a better user experience.", [
        "Website Design: Modern layouts and visual designs for websites.",
        "Mobile App Interface Design: User-friendly interface designs for mobile applications.",
        "Wireframes and Prototypes: Visual structures and interactive prototypes to plan and test products before development.",
        "User Experience Improvements: Improving navigation, usability, and overall interaction with digital products."]],
      ["Mobile app development", "We plan and build mobile application experiences for business, customer, and e-commerce use cases, with scope confirmed before development.", [
        "Android Applications: Mobile apps for Android devices.",
        "Cross-platform Apps: Shared-code applications for supported mobile platforms.",
        "Business Apps: Apps for bookings, customer accounts, and business workflows.",
        "App Integrations: Connecting apps with APIs and business systems."]]] },
  { id: "marketing", alt: true, status: "PROJECTS OPEN", live: true, kicker: "MARKETING & CREATIVE", label: "Digital marketing & creative", title: ["Be seen.", "Be remembered."],
    intro: "We help businesses build a strong digital presence, connect with their target audience, and communicate their value through effective marketing and creative solutions.",
    approach: "We focus on practical social media content, clear visuals and careful campaign setup. We do not promise sales results.",
    groups: [
      ["Social media management", "We help businesses keep a consistent and professional presence on social media.", [
        "Content Planning: Creating monthly content calendars and campaign plans.",
        "Social Media Posts: Designing engaging posts, stories, and promotional content.",
        "Page Management: Managing business profiles, publishing content, and maintaining page activity."]],
      ["Digital advertising", "We plan, set up, monitor, and report on paid campaigns. Campaign outcomes depend on the offer, budget, audience, and market; sales are not guaranteed.", [
        "Meta Ad Setup: Creating advertising campaigns on Facebook and Instagram.",
        "Monitoring: Tracking campaign performance.",
        "Reporting: Sharing campaign results with you."]],
      ["Social media graphic design", "We create professional visual materials for your social media and promotions.", [
        "Social Media Graphics: Promotional posts, banners, covers, and advertisements.",
        "Promotional Creatives: Visual content for campaigns, product launches, and special offers."]],
      ["Brand identity", "We create visual identity assets that help businesses present a consistent and recognizable brand.", [
        "Logo Design: Creating distinctive logos that represent a business or organization.",
        "Brand Identity Design: Consistent colors, typography, and brand guidelines.",
        "Marketing Materials: Brochures, flyers, posters, and business cards."]],
      ["Creative video production", "We produce promotional and brand-focused video content for websites, social platforms, and digital campaigns.", [
        "AI Presenter Videos: Presenter-led promotional content.",
        "Product Advertisements: Short videos that explain product features and offers.",
        "Brand Introduction Videos: Company profiles and brand explainers.",
        "Video Editing: Editing, captions, and motion graphics."]]
    ] },
  { id: "academy", kicker: "ACADEMY", label: "Education & technology training", title: ["Learn by", "building things."],
    intro: "We believe practical knowledge and digital skills create opportunities. Our goal is to make technology education accessible, understandable, and useful for students, beginners, and aspiring professionals.",
    approach: "We believe education should be practical, accessible, and focused on real skills. Structured lessons, hands-on experience, and continuous learning help people move from beginners toward confident professionals.",
    groups: [
      ["Web development training", "Beginner-friendly, practical training to help learners understand web technologies and build real projects.", [
        "HTML & CSS: The foundations of web development and responsive websites.",
        "JavaScript: Programming fundamentals and interactive web experiences.",
        "React & Next.js: Modern frontend development and dynamic web applications.",
        "Python Programming: Programming fundamentals and practical applications.",
        "Git & GitHub: Version control, project management, and collaborative development."]],
      ["Practical, project-based learning", "We focus on learning by building. Students apply their knowledge through exercises and projects instead of relying only on theory.", [
        "Real-World Projects: Build websites and applications based on practical requirements.",
        "Hands-On Exercises: Strengthen technical skills through guided practice.",
        "Portfolio Development: Create projects that demonstrate skills and progress.",
        "Problem-Solving: Develop logical thinking and approach technical challenges.",
        "Project Guidance: Structured guidance throughout the learning process."]],
      ["Digital skills & career development", "We help learners develop essential skills for entering the digital industry and pursuing professional opportunities.", [
        "UI/UX Fundamentals: Design principles and user-centered thinking.",
        "Digital Skills: Practical knowledge of commonly used digital tools and technologies.",
        "Professional Tools: Development and design tools used in real projects.",
        "Career Preparation: Build portfolios, improve technical communication, and understand professional workflows.",
        "Freelancing Fundamentals: Finding clients, presenting services, and managing digital projects."]],
      ["Online learning & resources", "We aim to make useful educational resources available to learners through digital platforms.", [
        "Online Courses: Structured learning materials for different skill levels.",
        "Video Lessons: Easy-to-follow lessons explaining important concepts.",
        "Practice Exercises: Activities designed to strengthen understanding.",
        "Learning Resources: Notes, guides, and reference materials.",
        "Quizzes & Assessments: Evaluate knowledge and track learning progress."]]] },
  { id: "business", alt: true, status: "COMING SOON", kicker: "BUSINESS", label: "Business solutions & digital transformation", title: ["From ideas to", "practical solutions."],
    intro: "We help businesses identify opportunities, improve their digital operations, and turn ideas into practical solutions, combining technology, digital tools, and business-focused thinking to support entrepreneurs, startups, and growing organizations.",
    approach: "We focus on understanding business challenges before recommending solutions. Every project should have a clear purpose, practical value, and measurable objectives.",
    groups: [
      ["Business digitalization", "We help businesses move everyday operations toward more organized and efficient digital workflows.", [
        "Digital Transformation Guidance: Identifying opportunities to improve processes through technology.",
        "Business Process Improvement: Simplifying repetitive tasks and workflows.",
        "Digital Tool Integration: Using suitable digital tools for your operations.",
        "Online Business Setup: Establishing your presence across digital platforms."]],
      ["Startup & product development support", "We help entrepreneurs and early-stage businesses plan and develop their digital ideas.", [
        "Business Idea Planning: Structuring ideas into practical business concepts.",
        "MVP Development: Planning and building initial versions of digital products.",
        "Product Strategy: Defining product goals, features, and target users.",
        "Digital Business Consultation: Guidance on technology choices and digital opportunities."]],
      ["AI & business automation", "We design practical AI and automation solutions to reduce repetitive work, connect tools, and improve business workflows.", [
        "AI Tool Integration: Introducing suitable AI tools into business workflows.",
        "Workflow Automation: Automating repetitive tasks where practical.",
        "AI Chatbot Solutions: Chatbot experiences for customer support and information.",
        "Business Process Automation: Connecting digital tools to make routine operations more efficient."]]] },
  { id: "process", noStatus: true, kicker: "HOW WE WORK", label: "Our process", title: ["Understand first.", "Then build."],
    intro: "Every successful project starts with understanding the problem. We follow a clear, organized process to turn ideas into practical digital solutions.",
    approach: "Our commitment: good work comes from clear communication, thoughtful planning, reliable execution, and continuous improvement.",
    groups: [
      ["Discover", "We start by understanding your business, goals, challenges, and requirements.", ["Discuss your ideas and objectives.", "Understand your target audience.", "Identify the problems to be solved.", "Define the project scope."]],
      ["Plan", "We create a clear direction before moving into design and development.", ["Define features and requirements.", "Prepare a project roadmap.", "Select suitable technologies and tools.", "Establish timelines and deliverables."]],
      ["Design", "We plan the visual appearance and user experience of your product.", ["Create layouts and wireframes.", "Develop the visual direction.", "Design user-friendly interfaces.", "Review and refine the design."]],
      ["Develop", "We turn the approved design and requirements into a working solution.", ["Build the required features.", "Develop responsive interfaces.", "Integrate necessary functionality.", "Keep you updated on progress."]],
      ["Test & improve", "We check the product to make sure it works as expected.", ["Test functionality and usability.", "Check responsiveness across devices.", "Identify and fix issues.", "Make necessary improvements."]],
      ["Deliver & support", "We prepare the final product and help you move forward.", ["Complete the final review.", "Deploy or hand over the project.", "Provide basic usage guidance.", "Offer ongoing maintenance and support according to the agreed service."]]] }
];

function Logo({ light = false }) {
  return (
    <a className={`logo ${light ? "logo-light" : ""}`} href="/" aria-label="KodeAxis home">
      <img src={light ? "/brand/logo-light.png" : "/brand/logo-dark.png"} alt="KodeAxis" width="560" height="96" />
    </a>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const links = [["About", "/about"], ["Services", "/services"], ["Behind the Business", "/behind-the-business"], ["Pricing", "/pricing"], ["Projects", "/projects"], ["Contact", "/contact"]];
  return (
    <header className="header">
      <div className="container nav-wrap">
        <Logo />
        <nav className={open ? "nav nav-open" : "nav"}>
          {links.map(([label, href]) => (
            <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
          <a className="nav-cta" href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi KodeAxis, I would like a website for my business.")}`} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>WhatsApp <ArrowUpRight size={15} /></a>
        </nav>
        <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}

function Hero() {
  const videoRef = useRef(null);
  useEffect(() => {
    const v = videoRef.current;
    if (v) { v.muted = true; v.defaultMuted = true; const p = v.play(); if (p) p.catch(() => {}); }
  }, []);
  return (
    <section className="hero" id="home">
      <video ref={videoRef} className="hero-bg-video" autoPlay muted loop playsInline preload="auto" aria-hidden="true">
        <source src="/kodeaxis-hero-loop-web.mp4" type="video/mp4" />
      </video>
      <div className="hero-bg-overlay" />
      <div className="hero-grid" />
      <div className="container hero-content"><div className="hero-text">
        <div className="eyebrow"><span className="status-dot" /> KODEAXIS · KATHMANDU, NEPAL <span className="eyebrow-line" /></div>
        <h1 className="hero-offer">Technology. Creativity. <span>Growth.</span></h1>
        <p className="brand-tagline">Don't just imagine the future. <b>Engineer it.</b></p>
        <div className="hero-bottom">
          <div>
            <p className="hero-copy">KodeAxis, a software company in Kathmandu, helps businesses in Nepal grow online — websites, apps, AI automation, design and digital marketing, built fast and priced clearly. Your customers find you on Google and message you on WhatsApp.</p>
            <p className="hero-copy hero-actions"><a className="primary-button" href="/pricing">See packages — from NPR 14,999 <ArrowUpRight size={17} /></a><a className="text-link" href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi KodeAxis, I would like a website for my business.")}`} target="_blank" rel="noreferrer">Message on WhatsApp <ArrowUpRight size={16} /></a></p>
            <p className="hero-small">Based in Kathmandu, Nepal · Websites in 1–3 weeks · 50% advance, 50% on launch</p>
          </div>
          <a className="round-link" href="/about" aria-label="Explore KodeAxis"><ArrowDownRight size={25} /></a>
        </div>
        </div>
        <div className="hero-meta">
          <span>TECHNOLOGY <b>·</b> CREATIVITY <b>·</b> GROWTH</span>
          <span>BASED IN KATHMANDU, NEPAL <span className="nepal-mark">◢</span></span>
        </div>
      </div>
      <div className="hero-orbit orbit-one" />
      <div className="hero-orbit orbit-two" />
      <div className="hero-cross">✳</div>
    </section>
  );
}

function Intro() {
  return (
    <section className="intro section-pad" id="about">
      <div className="container intro-grid">
        <div className="section-kicker"><span>ABOUT KODEAXIS</span><i /></div>
        <div className="intro-main">
          <p className="overline">About KodeAxis</p>
          <h2>Technology. <em>Creativity. Growth.</em></h2>
          <div className="about-text">
            <p>KodeAxis is a Nepal-based technology and digital innovation company helping businesses turn ideas into practical digital solutions.</p>
            <p>Our services bring together web and app development, AI and business automation, creative production, digital marketing, and digital advertising.</p>
            <p>Beyond technology services, we believe in sharing knowledge and making practical digital skills accessible to people who want to learn, grow, and build their own opportunities.</p>
            <p>Our delivery approach brings together the technical, creative, and marketing capabilities required for each project. We begin by understanding each client’s goals, then recommend a practical scope, build the solution, and provide ongoing support where agreed.</p>
          </div>
          <div className="about-areas"><span>SOFTWARE</span><span>AI & AUTOMATION</span><span>CREATIVE & GROWTH</span></div>
          <div className="about-actions">
            <a className="primary-button" href="/services">Explore Our Services <ArrowUpRight size={17} /></a>
            <a className="text-link" href="/contact">Contact Us <ArrowUpRight size={16} /></a>
          </div>
        </div>
        <div className="intro-side">
          <div className="side-number">K<span>/</span>A</div>
          <p>BUILD DIGITAL SOLUTIONS.<br />MAKE WORK SMARTER.<br />HELP BUSINESSES<br />MOVE FORWARD.</p>
        </div>
      </div>
    </section>
  );
}

const direction = [
  ["Technology", "Build useful websites, applications, SaaS products, and AI solutions."],
  ["Education", "Provide practical technology training and accessible learning resources."],
  ["Business", "Help businesses grow through digital solutions, tools, and innovation."]
];

function MissionVision() {
  return (
    <section className="mission section-pad" id="mission">
      <div className="container">
        <div className="section-kicker"><span>MISSION & VISION</span><i /></div>
        <p className="overline">Why KodeAxis exists</p>
        <h2>What we do today.<br /><em>What we want to become.</em></h2>
        <div className="mv-grid">
          <article className="mv-card">
            <span className="mv-tag">TODAY</span>
            <h3>Our Mission</h3>
            <p>Our mission is to make technology, digital skills, and business opportunities more accessible through practical solutions, creative thinking, and continuous learning.</p>
            <p>We aim to help businesses improve through technology, empower individuals with useful digital knowledge, and turn innovative ideas into meaningful digital products.</p>
            <p>We focus on creating solutions that are useful, accessible, and designed to solve real-world problems.</p>
          </article>
          <article className="mv-card dark">
            <span className="mv-tag">TOMORROW</span>
            <h3>Our Vision</h3>
            <p>Our vision is to build a trusted technology ecosystem that connects technology, education, and business.</p>
            <p>We aspire to become a company that develops meaningful digital products, supports business growth, creates learning opportunities, and encourages innovation.</p>
            <p>Starting in Nepal, we aim to expand our impact beyond geographical boundaries and contribute to a more digitally capable and connected future.</p>
          </article>
        </div>
        <div className="direction">
          {direction.map(([d, text]) => (
            <div className="direction-row" key={d}><b>{d.toUpperCase()}</b><span>{text}</span></div>
          ))}
        </div>
        <p className="statement">Build useful technology, share knowledge, and <em>create opportunities for growth.</em></p>
      </div>
    </section>
  );
}

const values = [
  [Lightbulb, "Innovation", "We explore new ideas, technologies, and approaches to develop better solutions and create new opportunities."],
  [ShieldCheck, "Integrity", "We believe in honesty, transparency, and responsibility. We communicate clearly, keep our commitments, and build relationships based on trust."],
  [Target, "Practicality", "We focus on solving real problems through useful, effective, and reliable solutions rather than unnecessary complexity."],
  [BookOpen, "Continuous Learning", "Technology never stands still, and neither should we. We encourage curiosity, knowledge sharing, and continuous improvement."],
  [Award, "Quality", "We pay attention to details, maintain professional standards, and continuously improve the quality of our work."],
  [Users, "Collaboration", "We believe better results come from listening, sharing ideas, respecting different perspectives, and working together."],
  [TrendingUp, "Growth", "We support the growth of individuals, businesses, and communities by creating opportunities through technology, education, and innovation."]
];

function Values() {
  return (
    <section className="values section-pad" id="values">
      <div className="container">
        <div className="section-kicker"><span>CORE VALUES</span><i /></div>
        <p className="overline">How we think and work</p>
        <h2>Our core <em>values.</em></h2>
        <p className="heading-note">At KodeAxis, our values define how we think, work, build relationships, and approach every opportunity. They guide our commitment to creating meaningful solutions and building long-term trust.</p>
        <div className="value-grid">
          {values.map(([Icon, title, text]) => (
            <article className="value-card" key={title}>
              <Icon size={24} strokeWidth={1.5} />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
          <article className="value-card principle">
            <span className="mv-tag">OUR PRINCIPLE</span>
            <p>Build with purpose. Work with integrity. Improve continuously.</p>
          </article>
        </div>
      </div>
    </section>
  );
}

const divCards = [
  { art: "tech", live: true, status: "PROJECTS OPEN", icon: Code2, name: "KodeAxis Technology", tag: "Build Digital Products.", href: "/services#technology",
    text: "We design and develop websites, web applications, mobile apps, and custom software for businesses that need reliable digital tools.",
    areas: ["Business & E-commerce Websites", "Web Applications & Dashboards", "Mobile App Development", "UI/UX Design"],
    goal: "Build useful digital products around real customer and business needs." },
  { art: "academy", live: true, status: "PROJECTS OPEN", icon: Palette, name: "KodeAxis Creative & Growth", tag: "Create. Communicate. Grow.", href: "/services#marketing",
    text: "We help brands communicate clearly through creative production, social media management, and paid digital campaigns.",
    areas: ["AI Promotional Videos", "Graphic & Brand Design", "Social Media Management", "Digital Advertising"],
    goal: "Help businesses present their value and reach the right audience." },
  { art: "biz", live: false, status: "COMING SOON", icon: Briefcase, name: "KodeAxis Business Solutions", tag: "Make Business Work Smarter.", href: "/services#business",
    text: "We connect technology, AI, and automation to simplify operations and support better business workflows.",
    areas: ["AI Assistants & Chatbots", "Workflow Automation", "CRM & System Integration", "Business Digitalization"],
    goal: "Reduce repetitive work and help businesses use technology more effectively." }
];

function Divisions() {
  return (
    <section className="mission section-pad" id="divisions">
      <div className="container">
        <div className="section-kicker"><span>OUR DIVISIONS</span><i /></div>
        <p className="overline">One connected ecosystem</p>
        <h2>Our three <em>divisions.</em></h2>
        <p className="heading-note">KodeAxis connects technology, creative production, digital growth, and business solutions. KodeAxis Academy remains a future education initiative, separate from our current commercial service catalogue.</p>
        <div className="dv-grid">
          {divCards.map(({ art, live, status, icon: Icon, name, tag, href, text, areas, goal }) => (
            <article className="dv-card" key={name}>
              <div className={`dv-art ${art}`}><Icon size={44} strokeWidth={1.3} /></div>
              <div className="dv-body">
                <span className={`status-tag ${live ? "live" : ""}`}>{status || "COMING SOON · IN PLANNING"}</span>
                <h3>{name}</h3>
                <p className="dv-tagline">{tag}</p>
                <p>{text}</p>
                <ul>{areas.map(a => <li key={a}>{a}</li>)}</ul>
                <p className="dv-goal"><b>Our goal:</b> {goal}</p>
                <a className="text-link" href={href}>Explore Division <ArrowUpRight size={15} /></a>
              </div>
            </article>
          ))}
        </div>
        <div className="ecosystem">
          <p>Technology builds solutions. Creativity communicates value. Business systems make work smarter.</p>
          <p style={{ fontWeight: 500, fontSize: 14, marginTop: 10 }}>Together, these capabilities support connected digital growth for businesses across Nepal.</p>
        </div>
      </div>
    </section>
  );
}

const why = [
  [Compass, "Solutions Focused on Your Needs", "Every business and project has different requirements. We take time to understand your goals and challenges before recommending a solution.", "Your Needs"],
  [MessageSquare, "Clear Communication", "We value transparency, honest discussions, and regular project updates so clients understand the process and progress.", "Clear Communication"],
  [Hourglass, "Long-Term Thinking", "We don't focus only on completing a project. We consider usability, future improvements, and how a solution can continue supporting your goals.", "Long-Term Thinking"]
];

function Proof() {
  const featured = ["Nepal Education Hub", "Your Tiffin", "KodeAxis Business AI"].map(name => projects.find(p => p.name === name)).filter(Boolean);
  return (
    <section className="work section-pad" id="proof">
      <div className="container">
        <div className="work-heading">
          <div>
            <div className="section-kicker"><span>OUR WORK</span><i /></div>
            <p className="overline">Real projects, built by KodeAxis</p>
            <h2>Our <em>work.</em></h2>
          </div>
          <p>Not mockups — real products we have designed, built and deployed. See all five projects, including this website.</p>
        </div>
        <div className="proof-grid">
          {featured.map(project => (
            <article className="proof-card" key={project.number}>
              <div className={`project-art ${project.visual}`}>
                <div className={project.image ? "art-window shot" : "art-window"}>
                  <div className="art-bar"><i /><i /><i /></div>
                  {project.image && <img src={project.image} alt={`${project.name} website preview`} width={project.imageSize[0]} height={project.imageSize[1]} loading="lazy" />}
                  {project.video && <video className="project-video" src={project.video} autoPlay muted loop playsInline preload="metadata" aria-label={`${project.name} demo video`} />}
                  {!project.image && !project.video && <div className="edu-art"><span>KODEAXIS<br /><b>BUSINESS AI</b></span><div className="art-block" /></div>}
                </div>
              </div>
              <div className="proof-body">
                <div className="project-category">{project.category}</div>
                <h3>{project.name}</h3>
                <p>{project.description[0]}</p>
                <div className="tag-list">{project.tags.slice(0, 3).map(tag => <span key={tag}>{tag}</span>)}</div>
              </div>
            </article>
          ))}
        </div>
        <div className="cta-row">
          <p><b>Want something like this for your business?</b> Tell us what you sell, and we will reply with a fixed quote.</p>
          <a className="primary-button" href="/projects">See all projects <ArrowUpRight size={17} /></a>
        </div>
      </div>
    </section>
  );
}

function WhyChoose() {
  return (
    <section className="values section-pad" id="why">
      <div className="container">
        <div className="section-kicker"><span>WHY KODEAXIS</span><i /></div>
        <p className="overline">Practical thinking. Meaningful solutions. Better experiences.</p>
        <h2>Why choose <em>KodeAxis?</em></h2>
        <p className="heading-note">Choosing the right technology partner can make a difference in how your ideas develop and how your business grows. We focus on understanding your needs, providing practical solutions, and building digital experiences that create real value.</p>
        <div className="why-grid">
          {why.map(([Icon, title, text, label], i) => (
            <article className="value-card why-card" key={title}>
              <span className="why-pill">{label}</span>
              <span className="why-num">{String(i + 1).padStart(2, "0")}</span>
              <h3>{title}</h3>
              <p>{text}</p>
              <Icon className="why-icon" size={26} strokeWidth={1.5} />
            </article>
          ))}
        </div>
        <div className="cta-row">
          <p><b>Let's build something meaningful.</b> Your ideas deserve thoughtful planning and practical execution. Let's work together to turn them into useful digital solutions.</p>
          <a className="primary-button" href="/contact">Start Your Project <ArrowUpRight size={17} /></a>
        </div>
      </div>
    </section>
  );
}

const techLogo = slug => slug.startsWith("http") ? slug : `https://cdn.simpleicons.org/${slug}`;
const technologyGroups = [
  { title: "Frontend Development", items: [["HTML5","html5"],["CSS3","css"],["JavaScript","javascript"],["TypeScript","typescript"],["React","react"],["Next.js","nextdotjs"],["Tailwind CSS","tailwindcss"]] },
  { title: "Backend & APIs", items: [["Node.js","nodedotjs"],["Python","python"],["REST APIs","fastapi"],["Server-side development","serverfault"]] },
  { title: "Databases & Data", items: [["PostgreSQL","postgresql"],["MySQL","mysql"],["MongoDB","mongodb"],["Supabase","supabase"]] },
  { title: "Cloud & Deployment", items: [["Cloudflare","cloudflare"],["Vercel","vercel"],["GitHub","github"],["Cloud hosting","googlecloud"]] },
  { title: "Design & Development Tools", items: [["Figma","figma"],["Visual Studio Code","https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg"],["Git","git"],["Postman","postman"]] },
  { title: "AI & Automation", items: [["AI API integration","https://cdn.jsdelivr.net/npm/simple-icons@v13/icons/openai.svg"],["Python automation","python"],["Workflow automation","n8n"],["AI-powered applications","googlegemini"]] }
];
const allTech = technologyGroups.flatMap(g => g.items);

function TechnologyStack() {
  const spotlight = e => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <section className="tech-stack section-pad" id="technologies">
      <div className="container">
        <div className="section-kicker"><span>OUR TECHNOLOGY TOOLKIT</span><i /></div>
        <p className="overline">The tools behind useful digital products</p>
        <h2 className="tech-heading">Technologies <em>we use.</em></h2>
        <p className="heading-note">We select technologies according to each project's goals, complexity, performance needs, and long-term maintenance requirements. The right tools matter more than following trends.</p>
        <div className="tech-marquee" aria-hidden="true">
          <div className="tech-marquee-track">
            {[...allTech, ...allTech].map(([name, slug], i) => (
              <span className="tech-marquee-item" key={`${name}-${i}`}><img src={techLogo(slug)} alt="" loading="lazy" width="26" height="26" />{name}</span>
            ))}
          </div>
        </div>
        <div className="technology-grid">
          {technologyGroups.map((group, gi) => (
            <article className="technology-card" key={group.title} onMouseMove={spotlight} style={{ "--d": `${gi * 0.08}s` }}>
              <h3>{group.title}</h3>
              <div className="technology-tags">
                {group.items.map(([name, slug]) => (
                  <span className="tech-tag" key={name}><img src={techLogo(slug)} alt={`${name} logo`} loading="lazy" width="18" height="18" />{name}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
        <p className="technology-note">Technology choices vary by project. We recommend and use the tools that best fit the agreed scope and requirements.</p>
      </div>
    </section>
  );
}

function Team() {
  return (
    <section className="mission section-pad" id="team">
      <div className="container">
        <div className="section-kicker"><span>HOW WE WORK</span><i /></div>
        <p className="overline">A practical, collaborative approach</p>
        <h2>Built around <em>your goals.</em></h2>
        <p className="heading-note">KodeAxis is led by its founder, Anish Basnet, in Kathmandu, Nepal. Every project starts with understanding the problem. We bring together the skills and tools required for the work, keep communication clear, and focus on delivering a useful result.</p>
        <div className="value-grid">
          <article className="value-card"><Target size={24} strokeWidth={1.5} /><h3>Understand</h3><p>We clarify your goals, users, requirements, and priorities before recommending a solution.</p></article>
          <article className="value-card"><Code2 size={24} strokeWidth={1.5} /><h3>Build</h3><p>We design and develop around the agreed scope, with attention to usability, performance, and reliability.</p></article>
          <article className="value-card"><Users size={24} strokeWidth={1.5} /><h3>Collaborate</h3><p>We value clear communication, shared responsibility, and the right expertise for each project.</p></article>
          <article className="value-card"><RefreshCw size={24} strokeWidth={1.5} /><h3>Improve</h3><p>We test, refine, and support solutions according to the project agreement.</p></article>
        </div>
        <div style={{ marginTop: 32 }}><a className="primary-button" href="/contact">Work With KodeAxis <ArrowUpRight size={17} /></a></div>
      </div>
    </section>
  );
}

const timeline = [
  ["Foundation", "Establish KodeAxis in Nepal."],
  ["Development", "Build services and complete real projects."],
  ["Expansion", "Launch Academy and digital products."],
  ["Innovation", "Develop SaaS and AI solutions."],
  ["Global growth", "Expand internationally."]
];
const goals = [
  ["Expand Technology Services", "Develop more advanced websites, applications, SaaS platforms, and AI-powered solutions."],
  ["Build KodeAxis Academy", "Create accessible learning opportunities through practical courses, training programs, and educational resources."],
  ["Develop Digital Products", "Build independent products that solve real problems and serve customers in Nepal and beyond."],
  ["Support Business Innovation", "Help entrepreneurs and organizations adopt technology, improve operations, and explore new opportunities."],
  ["Grow Beyond Nepal", "Build partnerships, serve international clients, and expand our presence into global markets."]
];

function Journey() {
  return (
    <section className="values section-pad" id="journey">
      <div className="container">
        <div className="section-kicker"><span>JOURNEY & FUTURE GOALS</span><i /></div>
        <p className="overline">Building today. Creating tomorrow.</p>
        <h2>Our journey & <em>future goals.</em></h2>
        <div className="journey-intro">
          <p>KodeAxis began with a simple ambition: to use technology, creativity, and knowledge to build useful solutions and create opportunities. We are developing our foundation through real projects, practical experience, continuous learning, and collaboration.</p>
        </div>
        <div className="goal-grid">
          <div>
            <h3>Where we are today</h3>
            <p>We are establishing KodeAxis as a technology and digital solutions company in Nepal. Our current focus includes:</p>
            <ul>
              <li>Developing websites and digital platforms.</li>
              <li>Providing UI/UX and creative design services.</li>
              <li>Supporting businesses with digital marketing.</li>
              <li>Exploring practical technology and business solutions.</li>
              <li>Developing our own digital products and educational initiatives.</li>
            </ul>
          </div>
          <div>
            <h3>Where we are going</h3>
            <p>Our long-term ambition is to build a connected ecosystem that brings technology, education, and business together.</p>
            <ul>{goals.map(([t, d]) => <li key={t}><b>{t}:</b> {d}</li>)}</ul>
          </div>
        </div>
        <div className="timeline">
          {timeline.map(([t, d], i) => (
            <div className="tl-item" key={t}><b>GOAL {String(i + 1).padStart(2, "0")}</b><h3>{t}</h3><p>{d}</p></div>
          ))}
        </div>
        <p className="statement" style={{ marginTop: 56 }}>We are not just building a company. <em>We are building something that can grow beyond its beginning.</em></p>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="services section-pad" id="services">
      <div className="container">
        <div className="section-heading">
          <div className="section-kicker"><span>WHAT WE DO</span><i /></div>
          <div>
            <p className="overline">Capabilities</p>
            <h2>Good work starts<br />with <em>the right approach.</em></h2>
          </div>
          <p className="heading-note">A coordinated set of digital services for businesses across Nepal, from software development and AI automation to creative production and marketing.</p>
        </div>
        <div className="service-grid">
          {services.map(({ icon: Icon, number, href, status, title, description, items }) => (
            <a className="service-card" href={href} key={number}>
              <div className="service-top"><span>{number}</span><Icon size={22} strokeWidth={1.5} /></div>
              <em className={`status-tag ${status.startsWith("NOW") || status.startsWith("SELECTED") ? "live" : ""}`}>{status}</em>
              <h3>{title}</h3>
              <p>{description}</p>
              <ul>{items.map(item => <li key={item}><Check size={13} />{item}</li>)}</ul>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Work() {
  return (
    <section className="work section-pad" id="work">
      <div className="container">
        <div className="work-heading">
          <div>
            <div className="section-kicker"><span>OUR PROJECTS</span><i /></div>
            <p className="overline">Our projects</p>
            <h2>Built with intent.<br /><em>Made to be useful.</em></h2>
          </div>
          <p>We believe the best way to demonstrate our capabilities is through the projects we build and the solutions we help develop. Explore some of the projects connected with KodeAxis.</p>
        </div>
        <div className="project-list">
          {projects.map(project => (
            <article className="project-row" key={project.number}>
              <div className={`project-art ${project.visual}`}>
                <div className={project.image ? "art-window shot" : "art-window"}>
                  <div className="art-bar"><i /><i /><i /></div>
                  {project.image && <img src={project.image} alt={`${project.name} website preview`} width={project.imageSize[0]} height={project.imageSize[1]} loading="lazy" />}
                  {project.video && <video className="project-video" src={project.video} autoPlay muted loop playsInline preload="metadata" aria-label={`${project.name} demo video`} />}
                  {!project.image && !project.video && project.visual === "education" && <div className="edu-art"><span>LEARN<br />WITHOUT<br /><b>LIMITS.</b></span><div className="art-block" /></div>}
                  {!project.image && project.visual === "tiffin" && <div className="tiffin-art"><div className="plate"><span /><span /><span /></div><b>YOUR<br />TIFFIN</b></div>}
                </div>
                <span className="art-index">{project.number} / {String(projects.length).padStart(2, "0")}</span>
              </div>
              <div className="project-info">
                <div className="project-category">{project.category}</div>
                <h3>{project.name}</h3>
                {project.description.map(t => <p className="project-desc" key={t}>{t}</p>)}
                <p className="project-focus"><b>{project.label.toUpperCase()}</b></p>
                <div className="tag-list">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
                <p className="project-focus"><b>PROJECT FOCUS</b>{project.focus}</p>
                {project.link && <a className="project-live-link" href={project.link} target="_blank" rel="noopener noreferrer">{project.linkLabel || "View live project"} <ArrowUpRight size={16} /></a>}
              </div>
            </article>
          ))}
        </div>
        <p className="work-disclaimer">Building ideas into digital solutions. From food technology to digital education, our projects reflect our interest in using technology to solve practical problems. Have an idea or project in mind? <a className="text-link" href="/contact">Let's build it together <ArrowUpRight size={14} /></a></p>
      </div>
    </section>
  );
}

const groupStatus = { "Website development": "PROJECTS OPEN", "Web application development": "PROJECTS OPEN", "UI/UX design": "PROJECTS OPEN", "Mobile app development": "PROJECTS OPEN", "Social media management": "PROJECTS OPEN", "Digital advertising": "PROJECTS OPEN", "Social media graphic design": "PROJECTS OPEN", "Brand identity": "PROJECTS OPEN", "Creative video production": "PROJECTS OPEN" };

function Division({ d }) {
  return (
    <section className={`approach section-pad ${d.alt ? "alt" : ""}`} id={d.id}>
      <div className="container approach-grid">
        <div>
          <div className="section-kicker"><span>{d.kicker}</span><i /></div>
          {!d.noStatus && <span className={`status-tag ${d.live ? "live" : ""}`}>{d.status || "COMING SOON · IN PLANNING"}</span>}
          <p className="overline">{d.label}</p>
          <h2>{d.title[0]}<br /><em>{d.title[1]}</em></h2>
          <p className="approach-copy">{d.intro}</p>
          <p className="approach-note"><b>{d.id === "process" ? "OUR COMMITMENT" : "OUR APPROACH"}</b>{d.approach.replace("Our commitment: ", "")}</p>
        </div>
        <div className="steps">
          {d.groups.map(([title, desc, items], i) => (
            <div className="step" key={title}>
              <span className="step-number">{String(i + 1).padStart(2, "0")}</span>
              <div>
                {!d.noGroupStatus && groupStatus[title] && <span className={`status-tag ${groupStatus[title].startsWith("NOW") || groupStatus[title] === "AVAILABLE" || groupStatus[title].startsWith("PROJECTS") ? "live" : ""}`}>{groupStatus[title]}</span>}
                <h3>{title}</h3>
                <p className="step-lead">{desc}</p>
                <ul>{items.map(item => {
                  const k = item.indexOf(": ");
                  return <li key={item}>{k > 0 && k < 40 ? <><b>{item.slice(0, k)}:</b> {item.slice(k + 2)}</> : item}</li>;
                })}</ul>
              </div>
              <ArrowUpRight size={18} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const helpWith = ["Web & App Development", "AI & Business Automation", "Creative Design & Video", "Digital Marketing & Social Media", "Digital Advertising", "Business Solutions", "Website Maintenance & Support", "General Enquiry"];

function Contact() {
  const { status, errors, message, submit, edited } = useEnquiry("contact", d => `Thank you, ${d.name}. Your enquiry has been sent to KodeAxis. We'll reply to ${d.email} during our business hours (Sunday to Friday, 9:00 AM to 6:00 PM Nepal time).`);
  const socials = Object.entries(SOCIALS).filter(([, url]) => url);
  return (
    <section className="contact2 section-pad" id="contact">
      <div className="container">
        <div className="section-kicker"><span>LET'S BUILD SOMETHING TOGETHER</span><i /></div>
        <p className="overline">Have an idea? Let's make it happen.</p>
        <h2>Let's build<br /><em>something together.</em></h2>
        <p className="heading-note">Whether you're a business looking for digital solutions, an entrepreneur with a new idea, or someone interested in working with us, we'd love to hear from you. Meaningful projects begin with good conversations. Tell us what you're planning, what challenges you're facing, or what you'd like to build.</p>
        <div className="contact-grid">
          <div>
            <div className="info-card"><b>EMAIL</b><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></div>
            {WHATSAPP_NUMBER && <div className="info-card"><b>WHATSAPP</b><a href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi KodeAxis, I'd like a website for my business.")}`} target="_blank" rel="noreferrer">Chat on WhatsApp<br />+977 9701854221</a></div>}
            <div className="info-card"><b>LOCATION</b><span>Kathmandu, Nepal</span></div>
            <div className="info-card"><b>WORKING HOURS</b><span>Sunday – Friday<br />9:00 AM – 6:00 PM (Nepal Time)<br />Saturday closed</span></div>
            <p className="overline" style={{ marginTop: 26 }}>What can we help you with?</p>
            <ul className="help-list">{helpWith.map(h => <li key={h}>{h}</li>)}</ul>
            {socials.length > 0 && <>
              <p className="overline" style={{ marginTop: 26 }}>Connect with KodeAxis</p>
              <div className="social-row">{socials.map(([n, url]) => <a key={n} href={url} target="_blank" rel="noreferrer">{n.toUpperCase()}</a>)}</div>
            </>}
          </div>
          <form className="enquiry" onSubmit={submit} onChange={edited} noValidate aria-busy={status === "sending"}>
            <h3>Send us a message</h3>
            <p className="form-note">Use the form to tell us about your project.</p>
            <Honeypot />
            <div className="two">
              <label>Full name<input name="name" required maxLength={100} autoComplete="name" /><FieldError text={errors.name} /></label>
              <label>Email address<input name="email" type="email" required maxLength={254} autoComplete="email" /><FieldError text={errors.email} /></label>
            </div>
            <div className="two">
              <label>Phone number (optional)<input name="phone" type="tel" maxLength={30} autoComplete="tel" /><FieldError text={errors.phone} /></label>
              <label>Company or organization (optional)<input name="company" maxLength={120} autoComplete="organization" /><FieldError text={errors.company} /></label>
            </div>
            <div className="two">
              <label>Service required<select name="service" required defaultValue="">
                <option value="" disabled>Select a service</option>
                {helpWith.map(h => <option key={h}>{h}</option>)}
              </select><FieldError text={errors.service} /></label>
              <label>Project budget (optional)<input name="budget" maxLength={60} /><FieldError text={errors.budget} /></label>
            </div>
            <label>Project details<textarea name="details" required minLength={10} maxLength={3000} /><FieldError text={errors.details} /></label>
            <button className="primary-button" type="submit" disabled={status === "sending" || status === "sent"}>{status === "sending" ? "Sending..." : status === "sent" ? "Message Sent" : "Send Message"} <ArrowUpRight size={17} /></button>
            <FormMessage status={status} message={message} />
          </form>
        </div>
        <div className="cta-row">
          <p><b>Start a conversation.</b> Have a project in mind? Let's discuss your goals and find a practical way forward.</p>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const socials = Object.entries(SOCIALS).filter(([, u]) => u);
  const quick = [["Home", "/"], ["About Us", "/about"], ["Our Services", "/services"], ["Pricing", "/pricing"], ["Our Projects", "/projects"], ["Behind the Business", "/behind-the-business"], ["Blog & Insights", "/blog"], ["FAQ", "/faq"], ["Partnerships", "/partnerships"], ["Resources", "/resources"], ["Testimonials", "/testimonials"], ["Newsletter", "/newsletter"], ["Our Journey", "/about#journey"], ["Contact Us", "/contact"]];
  const svc = [["Web & App Development", "/services#technology"], ["AI & Automation", "/services#business"], ["Creative Production", "/services#marketing"], ["Digital Marketing", "/services#marketing"], ["Hotel Website & Direct Booking", "/hotels"], ["Social Media Handling", "/social-media-handling"], ["Clinic & Dental Website", "/clinics"], ["Salon & Beauty Website", "/salons"], ["Google Profile & Reviews", "/google-maps-reviews"], ["Digital Advertising", "/services#marketing"], ["Business Solutions", "/services#business"]];
  return (
    <footer className="ft">
      <div className="container">
        <div className="ft-grid">
          <div className="ft-brand">
            <Logo light />
            <p className="ft-tag">Don't just imagine the future. Engineer it.</p>
            <p>We build digital solutions that move businesses forward through technology, creativity, and practical innovation.</p>
          </div>
          <div className="ft-quick">
            <h4>QUICK LINKS</h4>
            <ul>{quick.filter(([, h]) => !hiddenPaths.includes(h)).map(([l, h]) => <li key={l}><a href={h}>{l}</a></li>)}</ul>
          </div>
          <div className="ft-services">
            <h4>OUR SERVICES</h4>
            <ul>{svc.map(([l, h]) => <li key={l}><a href={h}>{l}</a></li>)}</ul>
          </div>
          <div className="ft-projects">
            <h4>OUR PROJECTS</h4>
            <ul>{["Your Tiffin", "Nepal Education Hub"].map(l => <li key={l}><a href="/projects">{l}</a></li>)}</ul>
          </div>
          <div className="ft-contact">
            <h4>CONTACT INFORMATION</h4>
            <p><b>Email:</b><br /><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p>
            <p><b>WhatsApp:</b><br /><a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer">+977 9701854221</a></p>
            <p><b>Location:</b><br />Kathmandu, Nepal</p>
            <h4 className="sub">FOLLOW US</h4>
            {socials.length ? <div className="ft-social">{socials.map(([n, u]) => <a key={n} href={u} target="_blank" rel="noreferrer">{n.toUpperCase()}</a>)}</div> : null}
          </div>
        </div>
        <div className="ft-bottom">
          <span>© {new Date().getFullYear()} KodeAxis. All Rights Reserved.</span>
          <span className="ft-tag">Don't just imagine the future. Engineer it.</span>
          <nav><a href="/privacy">Privacy Policy</a><a href="/terms">Terms &amp; Conditions</a><a href="/cookies">Cookie Policy</a><button className="linklike" onClick={() => window.dispatchEvent(new Event("kodeaxis:cookie-settings"))}>Cookie Preferences</button></nav>
        </div>
      </div>
    </footer>
  );
}

const offerItems = ["Responsive design", "Business-focused content structure", "Contact and WhatsApp integration", "Basic SEO setup", "Analytics setup", "Launch support"];

const websiteTypes = [
  ["Business Websites", "Professional websites that introduce your company, services, and brand.", "PROJECTS OPEN"],
  ["Portfolio Websites", "Personal and professional portfolios to showcase skills, projects, and achievements.", "PROJECTS OPEN"],
  ["Landing Pages", "Focused pages designed to promote products, services, or campaigns.", "PROJECTS OPEN"],
  ["E-commerce Websites", "Online stores with product catalogues, checkout, payments, and order management, scoped per project.", "BY ASSESSMENT"]
];

const packages = [
  { name: "Starter", price: "Starting NPR 14,999", tagline: "For a new business that needs to look real online. 1–2 weeks.", items: ["Up to 5 pages", "Mobile-first design", "WhatsApp + call buttons", "Contact form", "Google Maps", "Basic SEO", "30 days support"] },
  { name: "Business", price: "Starting NPR 24,999", rec: true, flag: "MOST POPULAR", tagline: "For a growing business that wants enquiries, not just a website. 2–3 weeks.", items: ["Up to 10 pages", "Editable CMS/blog", "Enquiry form that emails you", "Google Business Profile setup help", "SEO basics", "45 days support"] },
  { name: "Growth / Custom", price: "Starting NPR 44,999", tagline: "For online selling, booking, or custom features. 3–5 weeks.", items: ["E-commerce or custom features", "Booking systems", "eSewa/Khalti payments", "Dashboards", "Quoted after a short call"] }
];
const pricingTerms = ["Package prices are starting rates; final quotes depend on scope and are confirmed before work begins.", "Payment: 50% advance to start, 50% on launch.", "Domain and hosting are charged separately at cost — no markup, and accounts are set up in your name.", "Two reasonable revision rounds are included for standard project scopes, as specified in the proposal.", "Additional features or work outside the agreed scope are quoted separately.", "Advertising spend, if any, is paid separately by the client; campaign results are not guaranteed.", "Applicable taxes are stated on the quotation or invoice."];

function LaunchOffer() {
  return (
    <section className="mission section-pad" id="offer">
      <div className="container">
        <span className="status-tag live">PROJECTS OPEN</span>
        <p className="overline">Website packages</p>
        <h2>Websites that get you <em>enquiries.</em></h2>
        <p className="heading-note">Found on Google, enquiries on WhatsApp, fast on any phone. Fixed package prices before we start — 50% advance, 50% on launch. Message us on WhatsApp and tell us what you sell; we will reply with a fixed quote.</p>
        <div className="why-grid" style={{ marginTop: 32 }}>{websiteTypes.map(([t, d, st]) => <article className="value-card" key={t}><span className={`status-tag ${st === "PROJECTS OPEN" ? "live" : ""}`} style={{ justifySelf: "start", margin: 0 }}>{st}</span><h3>{t}</h3><p>{d}</p></article>)}</div>
        <div className="pkg-grid">
          {packages.map(pk => (
            <article className={`pkg-card ${pk.rec ? "rec" : ""}`} key={pk.name}>
              {pk.flag && <span className="pkg-flag">{pk.flag}</span>}
              <h3>{pk.name}</h3>
              <span className="offer-npr">{pk.price}</span>
              {pk.tagline && <p className="pkg-tagline">{pk.tagline}</p>}
              <ul>{pk.items.map(x => <li key={x}><Check size={14} />{x}</li>)}</ul>
              <a className="primary-button" href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hi KodeAxis, I am interested in the ${pk.name} package (${pk.price}).`)}`} target="_blank" rel="noreferrer">Discuss on WhatsApp <ArrowUpRight size={17} /></a>
            </article>
          ))}
        </div>
        <div className="pkg-terms"><b>COMMERCIAL TERMS</b><ul>{pricingTerms.slice(0, 4).map(x => <li key={x}>{x}</li>)}</ul><p><a className="text-link" href="/pricing">View full service pricing <ArrowUpRight size={15} /></a> <a className="text-link" href="/hotels">Hotel website &amp; direct booking in Kathmandu <ArrowUpRight size={15} /></a> <a className="text-link" href="/social-media-handling">Social media handling price in Nepal <ArrowUpRight size={15} /></a> <a className="text-link" href="/clinics">Clinic &amp; dental website in Kathmandu <ArrowUpRight size={15} /></a> <a className="text-link" href="/salons">Salon &amp; beauty website in Kathmandu <ArrowUpRight size={15} /></a> <a className="text-link" href="/google-maps-reviews">Google Business Profile &amp; reviews in Nepal <ArrowUpRight size={15} /></a></p></div>
      </div>
    </section>
  );
}

const pricingSections = [
  { title: "Website Packages", rows: [["Starter package (up to 5 pages)", "Starting NPR 14,999"], ["Business package (up to 10 pages)", "Starting NPR 24,999"], ["Growth / Custom package", "Starting NPR 44,999"], ["Website redesign", "Quoted after a short call"], ["Basic maintenance — hosting/domain check, security and backup check, up to 2 small text/photo updates/month; new pages/features quoted separately", "NPR 3,000/month"], ["Standard maintenance — everything in Basic, up to 6 small updates/month, monthly uptime/link check and priority WhatsApp support in business hours; redesign/new features quoted separately", "NPR 5,000/month"]] },
  { title: "App Development", rows: [["App UI/UX design", "NPR 20,000+"], ["Android MVP — one core user flow, basic login if needed, essential screens and admin basics; final scope, integrations, Play Store fees and timeline confirmed in written quote before work", "NPR 150,000+"], ["Cross-platform application", "NPR 200,000+"], ["Business mobile application", "NPR 200,000+"], ["E-commerce application", "NPR 250,000+"], ["Custom mobile application", "NPR 250,000+"], ["App maintenance — bug fixes and small updates within agreed scope; new features quoted separately", "NPR 8,000/month"]] },
  { title: "AI & Business Automation", rows: [["AI chatbot / assistant", "Quoted after scope check"], ["Lead and email automation", "Quoted after scope check"], ["CRM and workflow integration", "Quoted after scope check"], ["Custom AI integration", "Quoted after scope check"]] },
  { title: "Creative Design & Video", rows: [["Social media graphic", "NPR 750"], ["Promotional poster", "NPR 1,500"], ["Logo design", "NPR 8,000+"], ["Basic AI video", "NPR 5,000+"], ["AI presenter video", "NPR 6,000+"], ["Product advertisement video", "NPR 8,000+"], ["Promotional video", "NPR 10,000+"], ["Brand introduction video", "NPR 15,000+"], ["Motion graphics", "NPR 12,000+"], ["Video editing", "NPR 2,500+"], ["Brand identity package", "NPR 25,000+"]] },
  { title: "Monthly Social Media Handling (setup separate)", rows: [["Entry — 12 posts + 4 reels/month, replies in business hours, enquiries to owner WhatsApp same day, monthly Google profile check, 1-page report; shoot, ad spend and website changes excluded", "NPR 14,999/month"], ["Growth with Shoot — 16 posts + 8 reels/month, 1 shoot visit/month up to half a day inside Kathmandu Valley, WhatsApp templates and price/menu setup, weekly Google update + review QR, monthly report + 30-minute call; ad spend is client's, extra shoot/event separate", "NPR 24,999/month"], ["Billing", "Monthly in advance; cancel with 15 days' notice; content posted only after owner approval"]] },
  { title: "Digital Advertising", rows: [["Meta Ads setup", "NPR 5,000"], ["Single campaign management", "NPR 6,000"], ["Monthly Meta Ads management", "NPR 12,000/month"], ["Multiple campaign management", "NPR 20,000/month"], ["Ad creative package", "NPR 6,000"], ["Pixel / conversion tracking setup", "NPR 7,000+"], ["Advertising strategy and audit", "NPR 10,000+"]] }
];

function PricingPage() {
  return <>
    <PageHead kicker="PRICING" title="Clear starting prices. Practical solutions." intro="Our pricing is designed for businesses in Nepal. These are starting rates for defined scopes; every project receives a written quotation before work begins." />
    <section className="pricing-page section-pad" style={{ paddingTop: 20 }}>
      <div className="container">
        <div className="pricing-intro"><p><b>Ready to get your business online?</b> Message KodeAxis on WhatsApp and tell us what you sell. We will reply with a fixed quote — 50% advance, 50% on launch.</p><a className="primary-button" href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi KodeAxis, I would like a website for my business.")}`} target="_blank" rel="noreferrer">Message on WhatsApp <ArrowUpRight size={16} /></a></div>
        <div className="pricing-grid">{pricingSections.map(section => <article className="pricing-card" key={section.title}><h2>{section.title}</h2><div className="pricing-rows">{section.rows.map(([name, price]) => <div className="pricing-row" key={name}><span>{name}</span><b>{price}</b></div>)}</div></article>)}</div>
        <div className="pricing-packages"><p className="overline">WEBSITE PACKAGES</p><h2>Choose your <em>starting point.</em></h2><div className="pkg-grid">{packages.map(pk => <article className={`pkg-card ${pk.rec ? "rec" : ""}`} key={pk.name}>{pk.flag && <span className="pkg-flag">{pk.flag}</span>}<h3>{pk.name}</h3><span className="offer-npr">{pk.price}</span>{pk.tagline && <p className="pkg-tagline">{pk.tagline}</p>}<ul>{pk.items.map(x => <li key={x}><Check size={14} />{x}</li>)}</ul><a className="primary-button" href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hi KodeAxis, I am interested in the ${pk.name} package (${pk.price}).`)}`} target="_blank" rel="noreferrer">Discuss on WhatsApp <ArrowUpRight size={16} /></a></article>)}</div></div>
        <p className="heading-note">Prices checked 30 December 2026 by Anish Basnet, Founder. Setup is one-time and separate from monthly handling. See the <a className="text-link" href="/social-media-handling">social media handling scope</a>, <a className="text-link" href="/blog/social-media-cost-nepal">social media cost guide</a>, <a className="text-link" href="/hotels">hotel website and direct booking</a>, <a className="text-link" href="/clinics">clinic and dental website</a>, <a className="text-link" href="/salons">salon and beauty website</a>, and <a className="text-link" href="/google-maps-reviews">Google profile and reviews</a>.</p><div className="pkg-terms"><b>PRICING & PAYMENT TERMS</b><ul>{pricingTerms.map(x => <li key={x}>{x}</li>)}</ul><p>Final scope, quantities, revisions, timeline, support hours, and exclusions are confirmed in a written proposal or service agreement.</p></div>
      </div>
    </section>
    <CtaBand text="Have a project in mind?" />
  </>;
}

const svcPages = {
  "website-development": ["Website Development", "technology", [0]],
  "app-development": ["App Development", "technology", [3]],
  "ai-automation": ["AI Automation", "business", [2]],
  "web-application-development": ["Web Application Development", "technology", [1]],
  "ui-ux-design": ["UI/UX Design", "technology", [2]],
  "digital-marketing": ["Digital Marketing & Creative Services", "marketing", [0, 1, 2, 3, 4]]
};

function PageHead({ kicker, title, intro, children }) {
  return (
    <section className="page-head mission">
      <div className="container">
        <div className="section-kicker"><span>{kicker}</span><i /></div>
        <h1>{title}</h1>
        {intro && <p className="heading-note">{intro}</p>}
        {children}
      </div>
    </section>
  );
}

function CtaBand({ text }) {
  return (
    <section className="mission section-pad" style={{ paddingTop: 0 }}>
      <div className="container"><div className="cta-row">
        <p><b>{text || "Ready to get your business online?"}</b> Message KodeAxis on WhatsApp and tell us what you sell. We will reply with a fixed quote.</p>
        <span style={{ display: "flex", gap: 18, flexWrap: "wrap", alignItems: "center" }}><a className="primary-button" href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi KodeAxis, I would like a website for my business.")}`} target="_blank" rel="noreferrer">Message on WhatsApp <ArrowUpRight size={17} /></a><a className="text-link" href="/pricing">See packages — from NPR 14,999 <ArrowUpRight size={16} /></a></span>
      </div></div>
    </section>
  );
}

function ServicePage({ slug }) {
  const [name, did, idx] = svcPages[slug];
  const d = divisions.find(x => x.id === did);
  const groups = idx.map(i => d.groups[i]);
  const dd = { ...d, id: slug, alt: false, kicker: "SERVICE DETAILS", label: name, title: [name, "with KodeAxis."], intro: groups[0][1], approach: d.approach, noStatus: true, noGroupStatus: true };
  const isLive = slug === "website-development";
  return <>
    <PageHead kicker="SERVICES" title={name} intro={groups[0][1]}>
      <span className={`status-tag ${isLive || slug === "digital-marketing" ? "live" : ""}`}>{isLive ? "PROJECTS OPEN" : slug === "digital-marketing" ? "PROJECTS OPEN" : "PROJECTS OPEN BY ASSESSMENT"}</span>
      <div className="social-row">{Object.entries(svcPages).filter(([k]) => k !== slug).map(([k, v]) => <a key={k} href={`/services/${k}`}>{v[0].toUpperCase()}</a>)}</div>
      <div style={{ display: "flex", gap: 18, flexWrap: "wrap", alignItems: "center", marginTop: 28 }}>
        <a className="primary-button" href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hi KodeAxis, I am interested in ${name}.`)}`} target="_blank" rel="noreferrer">Message on WhatsApp <ArrowUpRight size={17} /></a>
        <a className="text-link" href="/pricing">See packages — from NPR 14,999 <ArrowUpRight size={16} /></a>
      </div>
    </PageHead>
    {isLive && <LaunchOffer />}
    <Division d={dd} />
    <CtaBand />
  </>;
}


const hotelProblems = [
  ["Guests cannot find you on Google", "A guest searches for a hotel near the airport, Pashupatinath or Thamel. If your Google profile is empty, wrong or missing, another hotel gets the call."],
  ["No rooms, prices or photos online", "Guests compare before they message. If room types, prices and photos are not easy to see, the enquiry goes to a hotel that shows them."],
  ["OTA commission on every booking", "Booking platforms commonly take around 15–20% commission. A direct WhatsApp enquiry from your own website and Google profile keeps that money with your hotel."],
  ["Name and number confusion", "Similar hotel names, old phone numbers and different information on different sites send guests to the wrong place — or make them give up."]
];
const hotelFixes = [
  ["Google profile, fixed first", "Correct name, location, phone, WhatsApp, hours and photos on Google Maps, so guests who search nearby find the right hotel."],
  ["Rooms and prices on your website", "A fast, mobile-first hotel website with room types, prices, photos and location — clear on any phone, in English for guests."],
  ["Direct WhatsApp booking enquiry", "One tap from Google or your website to WhatsApp. The guest asks about dates and rooms, your team replies and confirms directly."],
  ["Honest review QR at reception", "A QR code guests scan to leave an honest Google review after their stay. No fake reviews, no incentives — real reviews build trust."]
];
const hotelMonthly = [
  { name: "Monthly handling", price: "NPR 14,999/month", tagline: "Separate from setup. Content and replies handled every month.", items: ["12 Facebook + Instagram posts/month", "4 reels/month from your photos/videos", "Comment and message replies in business hours", "Enquiries passed to owner WhatsApp same day", "Monthly Google profile check + report"] },
  { name: "Monthly with shoot", price: "NPR 24,999/month", rec: true, flag: "WITH SHOOT", tagline: "Separate from setup. We come and shoot fresh content.", items: ["16 posts + 8 reels/month", "1 shoot visit/month inside Kathmandu Valley", "WhatsApp quick-reply and price message setup", "Weekly Google profile update + review QR", "Monthly report + 30-minute review call"] }
];

function HotelPage() {
  const wa = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi KodeAxis, I run a hotel in Kathmandu. Please show me a free demo homepage for our hotel.")}`;
  return <>
    <PageHead kicker="FOR HOTELS · KATHMANDU, NEPAL" title="Hotel ko guest Google ma khojchha. Hajur ko hotel bhetinchha?" intro="Hotel website and direct booking in Kathmandu, Nepal: rooms and prices online, a correct Google profile, WhatsApp booking enquiries and an honest review QR — so guests find your hotel and message you directly. Setup from NPR 14,999 one-time. Free demo homepage first, decide after you see it.">
      <div style={{ display: "flex", gap: 18, flexWrap: "wrap", alignItems: "center", marginTop: 28 }}>
        <a className="primary-button" href={wa} target="_blank" rel="noreferrer">WhatsApp for a free hotel demo <ArrowUpRight size={17} /></a>
        <a className="text-link" href="/pricing">See setup packages <ArrowUpRight size={16} /></a>
      </div>
      <p className="heading-note" style={{ marginTop: 16 }}>WhatsApp +977 9701854221 · Kathmandu, Nepal</p>
    </PageHead>
    <section className="values section-pad" style={{ paddingTop: 20 }}>
      <div className="container">
        <p className="overline">The problem</p>
        <h2>Why hotel enquiries <em>go elsewhere.</em></h2>
        <div className="value-grid">{hotelProblems.map(([t, d]) => <article className="value-card" key={t}><h3>{t}</h3><p>{d}</p></article>)}</div>
      </div>
    </section>
    <section className="mission section-pad">
      <div className="container">
        <p className="overline">What we set up</p>
        <h2>One system: found on Google, <em>booked on WhatsApp.</em></h2>
        <div className="value-grid">{hotelFixes.map(([t, d]) => <article className="value-card" key={t}><h3>{t}</h3><p>{d}</p></article>)}</div>
        <div className="cta-row">
          <p><b>How it works:</b> 1) Free demo homepage for your hotel. 2) You approve the direction. 3) We build the website, Google profile and WhatsApp path. 4) Review QR goes at reception. No guarantee of bookings — a clear system guests can actually use.</p>
          <a className="primary-button" href={wa} target="_blank" rel="noreferrer">Start with the free demo <ArrowUpRight size={17} /></a>
        </div>
      </div>
    </section>
    <section className="values section-pad">
      <div className="container">
        <p className="overline">Setup price — one-time</p>
        <h2>Hotel setup <em>packages.</em></h2>
        <p className="heading-note">Setup is paid once. Monthly handling below is separate and optional — posting and replies are not included forever in the setup price.</p>
        <div className="pkg-grid">
          {packages.map(pk => (
            <article className={`pkg-card ${pk.rec ? "rec" : ""}`} key={pk.name}>
              {pk.flag && <span className="pkg-flag">{pk.flag}</span>}
              <h3>{pk.name}</h3>
              <span className="offer-npr">{pk.price} one-time</span>
              {pk.tagline && <p className="pkg-tagline">{pk.tagline}</p>}
              <ul>{pk.items.map(x => <li key={x}><Check size={14} />{x}</li>)}</ul>
              <a className="primary-button" href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hi KodeAxis, I run a hotel and I am interested in the ${pk.name} setup (${pk.price} one-time). Please show me a free demo first.`)}`} target="_blank" rel="noreferrer">Discuss on WhatsApp <ArrowUpRight size={17} /></a>
            </article>
          ))}
        </div>
        <p className="overline" style={{ marginTop: 56 }}>Monthly handling — separate, optional</p>
        <h2>Social media handling <em>per month.</em></h2>
        <div className="pkg-grid" style={{ gridTemplateColumns: undefined }}>
          {hotelMonthly.map(pk => (
            <article className={`pkg-card ${pk.rec ? "rec" : ""}`} key={pk.name}>
              {pk.flag && <span className="pkg-flag">{pk.flag}</span>}
              <h3>{pk.name}</h3>
              <span className="offer-npr">{pk.price}</span>
              <p className="pkg-tagline">{pk.tagline}</p>
              <ul>{pk.items.map(x => <li key={x}><Check size={14} />{x}</li>)}</ul>
              <a className="primary-button" href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hi KodeAxis, I run a hotel and I am interested in ${pk.name} (${pk.price}).`)}`} target="_blank" rel="noreferrer">Discuss on WhatsApp <ArrowUpRight size={17} /></a>
            </article>
          ))}
        </div>
        <p className="heading-note" style={{ marginTop: 20 }}>Content is posted only after owner approval. Ad spend, if any, is paid by the hotel. Related: <a className="text-link" href="/services/website-development">website development in Nepal</a>, <a className="text-link" href="/social-media-handling">social media handling in Nepal</a>, <a className="text-link" href="/services/digital-marketing">digital marketing in Nepal</a>, <a className="text-link" href="/blog/google-reviews-hotels-clinics-nepal">Google reviews for hotels in Nepal</a>, <a className="text-link" href="/blog/hotel-website-cost-nepal">hotel website cost in Nepal guide</a>, <a className="text-link" href="/blog/ota-vs-direct-booking-nepal">OTA vs direct booking guide for hotels in Nepal</a>.</p>
      </div>
    </section>
    <section className="faq section-pad" style={{ paddingTop: 0 }}>
      <div className="container">
        <p className="overline">Hotel questions</p>
        <h2>Before you <em>decide.</em></h2>
        {hotelFaqs.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
      </div>
    </section>
    <CtaBand text="Hotel ko free demo homepage hernu huncha?" />
  </>;
}

const socialProblems = [
  ["Page chha, post regular chhaina", "Customer le page kholchha, last post mahina agadi ko dekhinchha. Business ajhai khula chha ki chhaina bhanne nai doubt hunchha."],
  ["Message aauchha, reply dhilo hunchha", "Price, location ra booking sodhne message busy time ma chhutchha. Reply dhilo bhayo bhane customer arko business tira jancha."],
  ["Photo chha, caption ra reel chhaina", "Phone ma ramro photo/video hunchha, tara script, caption ra edit garne time hudaina. Content phone mai baschha, page ma aaudaina."],
  ["Google profile purano chha", "Hours, photo ra review reply update nabhauda Google bata aune customer le pani purano information dekchha."]
];
const socialFixes = [
  ["Regular post ra reel", "Mahina bhari ko content plan, Roman Nepali + English caption, owner approval pachi matra post."],
  ["Reply ra enquiry handover", "Business hours ma comment/message reply, serious enquiry owner ko WhatsApp ma same day."],
  ["Google profile check", "Photo, hours ra review-reply draft update garera Google ra social duitai current rakhne."],
  ["Monthly report", "Ke post bhayo, ke response aayo, arko mahina ke garne — one-page report ma clear."]
];
const socialMonthly = [
  { name: "Entry", price: "NPR 14,999/month", tagline: "Regular page, regular reply. Shoot bina ko monthly handling.", items: ["12 Facebook + Instagram posts/month, Roman Nepali + English captions", "4 reels/month from owner-supplied photo/video, script + edit by KodeAxis", "Comment/message replies in business hours", "Enquiries passed to owner WhatsApp same day", "Monthly Google profile check: photo/hours update, review-reply draft", "Monthly 1-page report", "Not included: shoot visit, ad spend, website changes"] },
  { name: "Growth with Shoot", price: "NPR 24,999/month", rec: true, flag: "WITH SHOOT", tagline: "Fresh content chahine business ko lagi, mahina ma ek shoot sahit.", items: ["16 Facebook + Instagram posts/month", "8 reels/month", "1 shoot visit/month, up to half a day, inside Kathmandu Valley", "WhatsApp quick-reply templates and price/menu message setup", "Weekly Google profile update + review QR at reception", "Monthly report + 30-minute review call", "Ad spend is client's; extra shoot/event separate"] }
];

function SocialPage() {
  const wa = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi KodeAxis, I am interested in social media handling for my business. Please share the monthly package details.")}`;
  return <>
    <PageHead kicker="SOCIAL MEDIA HANDLING · KATHMANDU, NEPAL" title="Page chha, tara post regular chhaina?" intro="Social media handling in Nepal from NPR 14,999 per month: 12 Facebook and Instagram posts, 4 reels, comment and message replies, Google profile check and a monthly report. Growth with Shoot is NPR 24,999 per month with 16 posts, 8 reels and one monthly shoot inside Kathmandu Valley. Content is posted only after owner approval.">
      <div style={{ display: "flex", gap: 18, flexWrap: "wrap", alignItems: "center", marginTop: 28 }}>
        <a className="primary-button" href={wa} target="_blank" rel="noreferrer">WhatsApp for monthly handling <ArrowUpRight size={17} /></a>
        <a className="text-link" href="/hotels">Hotel website &amp; direct booking <ArrowUpRight size={16} /></a>
      </div>
      <p className="heading-note" style={{ marginTop: 16 }}>WhatsApp +977 9701854221 · Kathmandu, Nepal</p>
    </PageHead>
    <section className="values section-pad" style={{ paddingTop: 20 }}>
      <div className="container">
        <p className="overline">The problem</p>
        <h2>Page bhayera matra <em>pugdaina.</em></h2>
        <div className="value-grid">{socialProblems.map(([t, d]) => <article className="value-card" key={t}><h3>{t}</h3><p>{d}</p></article>)}</div>
      </div>
    </section>
    <section className="mission section-pad">
      <div className="container">
        <p className="overline">What we handle</p>
        <h2>Post, reel, reply — <em>regular.</em></h2>
        <div className="value-grid">{socialFixes.map(([t, d]) => <article className="value-card" key={t}><h3>{t}</h3><p>{d}</p></article>)}</div>
        <div className="cta-row">
          <p><b>How it works:</b> 1) We plan the month's content. 2) You approve before anything is posted. 3) We post, reply in business hours and pass enquiries to your WhatsApp the same day. 4) You get a monthly report. No guarantee of sales or followers — regular, honest handling.</p>
          <a className="primary-button" href={wa} target="_blank" rel="noreferrer">Start on WhatsApp <ArrowUpRight size={17} /></a>
        </div>
      </div>
    </section>
    <section className="values section-pad">
      <div className="container">
        <p className="overline">Monthly price — per month</p>
        <h2>Social media handling <em>packages.</em></h2>
        <p className="heading-note">Monthly handling is billed in advance and can be cancelled with 15 days' notice. Ad spend, if any, is paid by the client.</p>
        <div className="pkg-grid">
          {socialMonthly.map(pk => (
            <article className={`pkg-card ${pk.rec ? "rec" : ""}`} key={pk.name}>
              {pk.flag && <span className="pkg-flag">{pk.flag}</span>}
              <h3>{pk.name}</h3>
              <span className="offer-npr">{pk.price}</span>
              <p className="pkg-tagline">{pk.tagline}</p>
              <ul>{pk.items.map(x => <li key={x}><Check size={14} />{x}</li>)}</ul>
              <a className="primary-button" href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hi KodeAxis, I am interested in ${pk.name} social media handling (${pk.price}).`)}`} target="_blank" rel="noreferrer">Discuss on WhatsApp <ArrowUpRight size={17} /></a>
            </article>
          ))}
        </div>
        <p className="overline" style={{ marginTop: 56 }}>Setup price — one-time, separate</p>
        <h2>Website setup <em>packages.</em></h2>
        <p className="heading-note">Setup is paid once and is separate from monthly handling. A setup package does not include posting, replies or shoots forever — that is what the monthly packages above cover.</p>
        <div className="pkg-grid">
          {packages.map(pk => (
            <article className={`pkg-card ${pk.rec ? "rec" : ""}`} key={pk.name}>
              {pk.flag && <span className="pkg-flag">{pk.flag}</span>}
              <h3>{pk.name}</h3>
              <span className="offer-npr">{pk.price} one-time</span>
              {pk.tagline && <p className="pkg-tagline">{pk.tagline}</p>}
              <ul>{pk.items.map(x => <li key={x}><Check size={14} />{x}</li>)}</ul>
              <a className="primary-button" href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hi KodeAxis, I am interested in the ${pk.name} setup (${pk.price} one-time).`)}`} target="_blank" rel="noreferrer">Discuss on WhatsApp <ArrowUpRight size={17} /></a>
            </article>
          ))}
        </div>
        <p className="heading-note" style={{ marginTop: 20 }}>Related: <a className="text-link" href="/hotels">hotel website and direct booking in Kathmandu</a>, <a className="text-link" href="/clinics">clinic and dental website in Kathmandu</a>, <a className="text-link" href="/salons">salon and beauty website in Kathmandu</a>, <a className="text-link" href="/services/digital-marketing">digital marketing in Nepal</a>, <a className="text-link" href="/services/website-development">website development in Nepal</a>, <a className="text-link" href="/blog/social-media-cost-nepal">social media handling cost in Nepal guide</a>.</p>
      </div>
    </section>
    <section className="faq section-pad" style={{ paddingTop: 0 }}>
      <div className="container">
        <p className="overline">Monthly handling questions</p>
        <h2>Before you <em>decide.</em></h2>
        {socialFaqs.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
      </div>
    </section>
    <CtaBand text="Page regular banaune ho?" />
  </>;
}

const clinicProblems = [
  ["Treatment price dekhidaina", "Patient Google ma treatment khojchha, tara price wa price range katai dekhidaina. Price clear bhako clinic tira enquiry jancha."],
  ["Doctor ko naam chaina", "Kasle herchha, kun doctor, kun time — yo information nabhauda patient le trust garna sakdaina, call pani gardaina."],
  ["Hours ra information galat chha", "Google ma euta time, Facebook ma arko, website ma purano number. Patient aauchha, clinic banda wa number mildaina."],
  ["WhatsApp appointment chaina", "Appointment ko lagi call matra option chha. Busy time ma call chhutchha, patient arko clinic ma jancha."]
];
const clinicFixes = [
  ["Google profile, fixed first", "Correct name, location, phone, WhatsApp, opening hours and photos on Google Maps, so patients searching nearby find the right clinic."],
  ["Doctor, treatment ra price range website ma", "A fast, mobile-first website with doctor names, treatments and the price ranges you approve. Case-dependent treatment shows a starting price or range, final cost after consultation."],
  ["WhatsApp appointment enquiry", "One tap from Google or your website to WhatsApp. The patient asks for a time, your team confirms. No medical advice from the website."],
  ["Honest review QR at reception", "A QR code patients scan to leave an honest Google review after their visit. No fake reviews, no incentives — real reviews build trust."]
];
const clinicMonthly = [
  { name: "Monthly handling", price: "NPR 14,999/month", tagline: "Separate from setup. Content and replies handled every month.", items: ["12 Facebook + Instagram posts/month, Roman Nepali + English captions", "4 reels/month from your photos/videos, script + edit by KodeAxis", "Comment/message replies in business hours", "Appointment enquiries passed to clinic WhatsApp same day", "Monthly Google profile check: photo/hours update, review-reply draft", "Monthly 1-page report", "Not included: shoot visit, ad spend, website changes"] },
  { name: "Monthly with shoot", price: "NPR 24,999/month", rec: true, flag: "WITH SHOOT", tagline: "Separate from setup. We come and shoot fresh content.", items: ["16 posts + 8 reels/month", "1 shoot visit/month, up to half a day, inside Kathmandu Valley", "WhatsApp quick-reply templates and treatment/price message setup", "Weekly Google profile update + review QR at reception", "Monthly report + 30-minute review call", "Ad spend is client's; extra shoot/event separate"] }
];

function ClinicPage() {
  const wa = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi KodeAxis, I run a clinic/dental clinic in Kathmandu. Please show me a free demo homepage for our clinic.")}`;
  return <>
    <PageHead kicker="FOR CLINICS & DENTAL · KATHMANDU, NEPAL" title="Patient Google ma khojchha. Hajur ko clinic bhetinchha?" intro="Clinic and dental website in Kathmandu, Nepal: doctor names, treatments and approved price ranges online, a correct Google profile, WhatsApp appointment enquiries and an honest review QR — so patients find your clinic and message you directly. Setup from NPR 14,999 one-time. Free demo homepage first, decide after you see it.">
      <div style={{ display: "flex", gap: 18, flexWrap: "wrap", alignItems: "center", marginTop: 28 }}>
        <a className="primary-button" href={wa} target="_blank" rel="noreferrer">WhatsApp for a free clinic demo <ArrowUpRight size={17} /></a>
        <a className="text-link" href="/pricing">See setup packages <ArrowUpRight size={16} /></a>
      </div>
      <p className="heading-note" style={{ marginTop: 16 }}>WhatsApp +977 9701854221 · Kathmandu, Nepal</p>
    </PageHead>
    <section className="values section-pad" style={{ paddingTop: 20 }}>
      <div className="container">
        <p className="overline">The problem</p>
        <h2>Why patient enquiries <em>go elsewhere.</em></h2>
        <div className="value-grid">{clinicProblems.map(([t, d]) => <article className="value-card" key={t}><h3>{t}</h3><p>{d}</p></article>)}</div>
      </div>
    </section>
    <section className="mission section-pad">
      <div className="container">
        <p className="overline">What we set up</p>
        <h2>One system: found on Google, <em>appointment on WhatsApp.</em></h2>
        <div className="value-grid">{clinicFixes.map(([t, d]) => <article className="value-card" key={t}><h3>{t}</h3><p>{d}</p></article>)}</div>
        <div className="cta-row">
          <p><b>How it works:</b> 1) Free demo homepage for your clinic. 2) You approve doctor, treatment and price information. 3) We build the website, Google profile and WhatsApp path. 4) Review QR goes at reception. No guarantee of patients, and no medical advice from the website — a clear system patients can actually use.</p>
          <a className="primary-button" href={wa} target="_blank" rel="noreferrer">Start with the free demo <ArrowUpRight size={17} /></a>
        </div>
      </div>
    </section>
    <section className="values section-pad">
      <div className="container">
        <p className="overline">Setup price — one-time</p>
        <h2>Clinic setup <em>packages.</em></h2>
        <p className="heading-note">Setup is paid once. Monthly handling below is separate and optional — posting and replies are not included forever in the setup price.</p>
        <div className="pkg-grid">
          {packages.map(pk => (
            <article className={`pkg-card ${pk.rec ? "rec" : ""}`} key={pk.name}>
              {pk.flag && <span className="pkg-flag">{pk.flag}</span>}
              <h3>{pk.name}</h3>
              <span className="offer-npr">{pk.price} one-time</span>
              {pk.tagline && <p className="pkg-tagline">{pk.tagline}</p>}
              <ul>{pk.items.map(x => <li key={x}><Check size={14} />{x}</li>)}</ul>
              <a className="primary-button" href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hi KodeAxis, I run a clinic and I am interested in the ${pk.name} setup (${pk.price} one-time). Please show me a free demo first.`)}`} target="_blank" rel="noreferrer">Discuss on WhatsApp <ArrowUpRight size={17} /></a>
            </article>
          ))}
        </div>
        <p className="overline" style={{ marginTop: 56 }}>Monthly handling — separate, optional</p>
        <h2>Social media handling <em>per month.</em></h2>
        <p className="heading-note">Monthly handling is billed in advance and can be cancelled with 15 days' notice. Content is posted only after owner approval. Ad spend, if any, is paid by the clinic.</p>
        <div className="pkg-grid">
          {clinicMonthly.map(pk => (
            <article className={`pkg-card ${pk.rec ? "rec" : ""}`} key={pk.name}>
              {pk.flag && <span className="pkg-flag">{pk.flag}</span>}
              <h3>{pk.name}</h3>
              <span className="offer-npr">{pk.price}</span>
              <p className="pkg-tagline">{pk.tagline}</p>
              <ul>{pk.items.map(x => <li key={x}><Check size={14} />{x}</li>)}</ul>
              <a className="primary-button" href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hi KodeAxis, I run a clinic and I am interested in ${pk.name} (${pk.price}).`)}`} target="_blank" rel="noreferrer">Discuss on WhatsApp <ArrowUpRight size={17} /></a>
            </article>
          ))}
        </div>
        <p className="heading-note" style={{ marginTop: 20 }}>Related: <a className="text-link" href="/services/website-development">website development in Nepal</a>, <a className="text-link" href="/social-media-handling">social media handling in Nepal</a>, <a className="text-link" href="/hotels">hotel website and direct booking in Kathmandu</a>, <a className="text-link" href="/blog/google-reviews-hotels-clinics-nepal">Google reviews for clinics in Nepal</a>.</p>
      </div>
    </section>
    <section className="faq section-pad" style={{ paddingTop: 0 }}>
      <div className="container">
        <p className="overline">Clinic questions</p>
        <h2>Before you <em>decide.</em></h2>
        {clinicFaqs.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
      </div>
    </section>
    <CtaBand text="Clinic ko free demo homepage hernu huncha?" />
  </>;
}

const salonProblems = [
  ["Price menu dekhidaina", "Customer service ko price sodhera matra message garchha. Price menu clear bhako salon tira booking enquiry sajilai jancha."],
  ["Timing ra hours galat chha", "Google ma euta time, Facebook ma arko, Saturday khula ki banda clear chaina. Customer aauchha, salon banda wa timing mildaina."],
  ["WhatsApp booking chaina", "Booking ko lagi call matra option chha. Busy time ma call chhutchha, customer arko salon ma jancha."],
  ["Google profile ra review weak chha", "Photo purano, review thorai, profile adha. Naya customer le trust garna sakdaina, najik ko arko salon rojchha."]
];
const salonFixes = [
  ["Google profile, fixed first", "Correct name, location, phone, WhatsApp, opening hours and photos on Google Maps, so customers searching nearby find the right salon."],
  ["Price menu ra timing website ma", "A fast, mobile-first website with the services, prices and opening hours you approve — clear on any phone before the customer messages."],
  ["WhatsApp booking enquiry", "One tap from Google or your website to WhatsApp. The customer asks for a service and time, your team confirms the booking directly."],
  ["Honest review QR at the counter", "A QR code customers scan to leave an honest Google review after their visit. No fake reviews, no incentives, and customer photos only with consent — no fake results."]
];
const salonMonthly = [
  { name: "Monthly handling", price: "NPR 14,999/month", tagline: "Separate from setup. Content and replies handled every month.", items: ["12 Facebook + Instagram posts/month, Roman Nepali + English captions", "4 reels/month from your photos/videos, script + edit by KodeAxis", "Comment/message replies in business hours", "Booking enquiries passed to salon WhatsApp same day", "Monthly Google profile check: photo/hours update, review-reply draft", "Monthly 1-page report", "Not included: shoot visit, ad spend, website changes"] },
  { name: "Monthly with shoot", price: "NPR 24,999/month", rec: true, flag: "WITH SHOOT", tagline: "Separate from setup. We come and shoot fresh content.", items: ["16 posts + 8 reels/month", "1 shoot visit/month, up to half a day, inside Kathmandu Valley", "WhatsApp quick-reply templates and price menu message setup", "Weekly Google profile update + review QR at the counter", "Monthly report + 30-minute review call", "Ad spend is client's; extra shoot/event separate"] }
];

function SalonPage() {
  const wa = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi KodeAxis, I run a salon/beauty business in Kathmandu. Please show me a free demo homepage for our salon.")}`;
  return <>
    <PageHead kicker="FOR SALONS & BEAUTY · KATHMANDU, NEPAL" title="Customer price sodhera matra message garchha?" intro="Salon and beauty website in Kathmandu, Nepal: approved price menu and timing online, a correct Google profile, WhatsApp booking enquiries and an honest review QR — so customers see the price first and message you directly. Setup from NPR 14,999 one-time. Free demo homepage first, decide after you see it.">
      <div style={{ display: "flex", gap: 18, flexWrap: "wrap", alignItems: "center", marginTop: 28 }}>
        <a className="primary-button" href={wa} target="_blank" rel="noreferrer">WhatsApp for a free salon demo <ArrowUpRight size={17} /></a>
        <a className="text-link" href="/pricing">See setup packages <ArrowUpRight size={16} /></a>
      </div>
      <p className="heading-note" style={{ marginTop: 16 }}>WhatsApp +977 9701854221 · Kathmandu, Nepal</p>
    </PageHead>
    <section className="values section-pad" style={{ paddingTop: 20 }}>
      <div className="container">
        <p className="overline">The problem</p>
        <h2>Why booking enquiries <em>go elsewhere.</em></h2>
        <div className="value-grid">{salonProblems.map(([t, d]) => <article className="value-card" key={t}><h3>{t}</h3><p>{d}</p></article>)}</div>
      </div>
    </section>
    <section className="mission section-pad">
      <div className="container">
        <p className="overline">What we set up</p>
        <h2>One system: price clear, <em>booking on WhatsApp.</em></h2>
        <div className="value-grid">{salonFixes.map(([t, d]) => <article className="value-card" key={t}><h3>{t}</h3><p>{d}</p></article>)}</div>
        <div className="cta-row">
          <p><b>How it works:</b> 1) Free demo homepage for your salon. 2) You approve the price menu, timing and photos. 3) We build the website, Google profile and WhatsApp path. 4) Review QR goes at the counter. Customer photos are used only with consent, and there is no guarantee of customers — a clear system customers can actually use.</p>
          <a className="primary-button" href={wa} target="_blank" rel="noreferrer">Start with the free demo <ArrowUpRight size={17} /></a>
        </div>
      </div>
    </section>
    <section className="values section-pad">
      <div className="container">
        <p className="overline">Setup price — one-time</p>
        <h2>Salon setup <em>packages.</em></h2>
        <p className="heading-note">Setup is paid once. Monthly handling below is separate and optional — posting and replies are not included forever in the setup price.</p>
        <div className="pkg-grid">
          {packages.map(pk => (
            <article className={`pkg-card ${pk.rec ? "rec" : ""}`} key={pk.name}>
              {pk.flag && <span className="pkg-flag">{pk.flag}</span>}
              <h3>{pk.name}</h3>
              <span className="offer-npr">{pk.price} one-time</span>
              {pk.tagline && <p className="pkg-tagline">{pk.tagline}</p>}
              <ul>{pk.items.map(x => <li key={x}><Check size={14} />{x}</li>)}</ul>
              <a className="primary-button" href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hi KodeAxis, I run a salon and I am interested in the ${pk.name} setup (${pk.price} one-time). Please show me a free demo first.`)}`} target="_blank" rel="noreferrer">Discuss on WhatsApp <ArrowUpRight size={17} /></a>
            </article>
          ))}
        </div>
        <p className="overline" style={{ marginTop: 56 }}>Monthly handling — separate, optional</p>
        <h2>Social media handling <em>per month.</em></h2>
        <p className="heading-note">Monthly handling is billed in advance and can be cancelled with 15 days' notice. Content is posted only after owner approval, and customer photos only with consent. Ad spend, if any, is paid by the salon.</p>
        <div className="pkg-grid">
          {salonMonthly.map(pk => (
            <article className={`pkg-card ${pk.rec ? "rec" : ""}`} key={pk.name}>
              {pk.flag && <span className="pkg-flag">{pk.flag}</span>}
              <h3>{pk.name}</h3>
              <span className="offer-npr">{pk.price}</span>
              <p className="pkg-tagline">{pk.tagline}</p>
              <ul>{pk.items.map(x => <li key={x}><Check size={14} />{x}</li>)}</ul>
              <a className="primary-button" href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hi KodeAxis, I run a salon and I am interested in ${pk.name} (${pk.price}).`)}`} target="_blank" rel="noreferrer">Discuss on WhatsApp <ArrowUpRight size={17} /></a>
            </article>
          ))}
        </div>
        <p className="heading-note" style={{ marginTop: 20 }}>Related: <a className="text-link" href="/services/website-development">website development in Nepal</a>, <a className="text-link" href="/social-media-handling">social media handling in Nepal</a>, <a className="text-link" href="/clinics">clinic and dental website in Kathmandu</a>, <a className="text-link" href="/hotels">hotel website and direct booking in Kathmandu</a>.</p>
      </div>
    </section>
    <section className="faq section-pad" style={{ paddingTop: 0 }}>
      <div className="container">
        <p className="overline">Salon questions</p>
        <h2>Before you <em>decide.</em></h2>
        {salonFaqs.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
      </div>
    </section>
    <CtaBand text="Salon ko free demo homepage hernu huncha?" />
  </>;
}

const googleProblems = [
  ["Profile claim nai bhako chaina", "Google ma business chha tara owner le claim gareko chaina. Photo, hours, number sabai purano wa aru le haleko — customer le galat info herchha."],
  ["Pin, hours ra number galat chha", "Map pin arko thau ma, Saturday khula dekhauchha tara banda chha, phone number purano. Customer aauchha, bhetidaina, arko business jancha."],
  ["Photo chaina, review thorai chha", "Profile adha khali chha bhane naya customer le trust gardaina. Najik ko, photo ra review bhako business rojchha."],
  ["Review magne system chaina", "Khusi customer review nadiera jancha, risako matra lekhchha. Counter ma QR bhaye real customer le sajilai honest review dinchha."]
];
const googleFixes = [
  ["Profile claim ra fix, your account ma", "We help you claim your Google Business Profile in your own account and fix name, category, map pin, phone, WhatsApp, hours, photos and website link. The profile stays yours."],
  ["Correct info everywhere", "One correct set of name, number, hours and location on Google, your website and social pages — so customers are never confused about where or when to come."],
  ["Honest review QR", "A QR code for counter, table or reception that opens your Google review page. Real customers, after a real visit, leave honest reviews. No fake reviews, no incentives, no filtering."],
  ["Review replies ra monthly check", "We draft replies to reviews in your voice and check the profile monthly — photo, hours and holiday updates — so it never goes stale again."]
];
const googleMonthly = [
  { name: "Monthly handling", price: "NPR 14,999/month", tagline: "Separate from setup. Profile, content and replies handled every month.", items: ["12 Facebook + Instagram posts/month, Roman Nepali + English captions", "4 reels/month from your photos/videos, script + edit by KodeAxis", "Comment/message replies in business hours", "Enquiries passed to owner WhatsApp same day", "Monthly Google profile check: photo/hours update, review-reply draft", "Monthly 1-page report", "Not included: shoot visit, ad spend, website changes"] },
  { name: "Monthly with shoot", price: "NPR 24,999/month", rec: true, flag: "WITH SHOOT", tagline: "Separate from setup. We come and shoot fresh content.", items: ["16 posts + 8 reels/month", "1 shoot visit/month, up to half a day, inside Kathmandu Valley", "WhatsApp quick-reply templates and price/menu message setup", "Weekly Google profile update + review QR at the counter", "Monthly report + 30-minute review call", "Ad spend is client's; extra shoot/event separate"] }
];

function GooglePage() {
  const wa = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi KodeAxis, our business is in Kathmandu. Please check our Google profile and show us what needs fixing.")}`;
  return <>
    <PageHead kicker="GOOGLE PROFILE & REVIEWS · KATHMANDU, NEPAL" title="Google ma hajur ko business sahi bhetinchha?" intro="Google Business Profile setup and fix in Kathmandu, Nepal: claim your profile, correct the map pin, hours, photos and WhatsApp number, and put an honest review QR at your counter — so customers find the right business and real reviews come in. Setup from NPR 14,999 one-time. No fake reviews, no ranking guarantee.">
      <div style={{ display: "flex", gap: 18, flexWrap: "wrap", alignItems: "center", marginTop: 28 }}>
        <a className="primary-button" href={wa} target="_blank" rel="noreferrer">WhatsApp for a free profile check <ArrowUpRight size={17} /></a>
        <a className="text-link" href="/pricing">See setup packages <ArrowUpRight size={16} /></a>
      </div>
      <p className="heading-note" style={{ marginTop: 16 }}>WhatsApp +977 9701854221 · Kathmandu, Nepal</p>
    </PageHead>
    <section className="values section-pad" style={{ paddingTop: 20 }}>
      <div className="container">
        <p className="overline">The problem</p>
        <h2>Why customers <em>go elsewhere.</em></h2>
        <div className="value-grid">{googleProblems.map(([t, d]) => <article className="value-card" key={t}><h3>{t}</h3><p>{d}</p></article>)}</div>
      </div>
    </section>
    <section className="mission section-pad">
      <div className="container">
        <p className="overline">What we set up</p>
        <h2>One system: sahi profile, <em>honest reviews.</em></h2>
        <div className="value-grid">{googleFixes.map(([t, d]) => <article className="value-card" key={t}><h3>{t}</h3><p>{d}</p></article>)}</div>
        <div className="cta-row">
          <p><b>How it works:</b> 1) Free check of your current Google profile. 2) You approve the correct name, hours, photos and number. 3) We claim and fix the profile in your account. 4) Review QR goes at the counter. Reviews are honest only — we never write fake reviews, and nobody can guarantee a ranking position or star rating.</p>
          <a className="primary-button" href={wa} target="_blank" rel="noreferrer">Start with the free check <ArrowUpRight size={17} /></a>
        </div>
      </div>
    </section>
    <section className="values section-pad">
      <div className="container">
        <p className="overline">Setup price — one-time</p>
        <h2>Google profile setup <em>packages.</em></h2>
        <p className="heading-note">Setup is paid once. Monthly handling below is separate and optional — posting, replies and profile checks are not included forever in the setup price.</p>
        <div className="pkg-grid">
          {packages.map(pk => (
            <article className={`pkg-card ${pk.rec ? "rec" : ""}`} key={pk.name}>
              {pk.flag && <span className="pkg-flag">{pk.flag}</span>}
              <h3>{pk.name}</h3>
              <span className="offer-npr">{pk.price} one-time</span>
              {pk.tagline && <p className="pkg-tagline">{pk.tagline}</p>}
              <ul>{pk.items.map(x => <li key={x}><Check size={14} />{x}</li>)}</ul>
              <a className="primary-button" href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hi KodeAxis, I am interested in the ${pk.name} setup (${pk.price} one-time) for our Google profile. Please check our profile first.`)}`} target="_blank" rel="noreferrer">Discuss on WhatsApp <ArrowUpRight size={17} /></a>
            </article>
          ))}
        </div>
        <p className="overline" style={{ marginTop: 56 }}>Monthly handling — separate, optional</p>
        <h2>Profile and social handling <em>per month.</em></h2>
        <p className="heading-note">Monthly handling is billed in advance and can be cancelled with 15 days' notice. Content is posted only after owner approval. Ad spend, if any, is paid by the client.</p>
        <div className="pkg-grid">
          {googleMonthly.map(pk => (
            <article className={`pkg-card ${pk.rec ? "rec" : ""}`} key={pk.name}>
              {pk.flag && <span className="pkg-flag">{pk.flag}</span>}
              <h3>{pk.name}</h3>
              <span className="offer-npr">{pk.price}</span>
              <p className="pkg-tagline">{pk.tagline}</p>
              <ul>{pk.items.map(x => <li key={x}><Check size={14} />{x}</li>)}</ul>
              <a className="primary-button" href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hi KodeAxis, I am interested in ${pk.name} (${pk.price}) for our Google profile and social media.`)}`} target="_blank" rel="noreferrer">Discuss on WhatsApp <ArrowUpRight size={17} /></a>
            </article>
          ))}
        </div>
        <p className="heading-note" style={{ marginTop: 20 }}>Related: <a className="text-link" href="/hotels">hotel website and direct booking in Kathmandu</a>, <a className="text-link" href="/clinics">clinic and dental website in Kathmandu</a>, <a className="text-link" href="/salons">salon and beauty website in Kathmandu</a>, <a className="text-link" href="/social-media-handling">social media handling in Nepal</a>, <a className="text-link" href="/blog/google-reviews-hotels-clinics-nepal">Google reviews for hotels and clinics in Nepal</a>.</p>
      </div>
    </section>
    <section className="faq section-pad" style={{ paddingTop: 0 }}>
      <div className="container">
        <p className="overline">Google profile questions</p>
        <h2>Before you <em>decide.</em></h2>
        {googleFaqs.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
      </div>
    </section>
    <CtaBand text="Google profile free check garne?" />
  </>;
}

const behindVisit = [
  ["Owner interview", "A 10–15 minute conversation with the owner or manager — how the business started, the hardest days, and what kept them going."],
  ["Business tour", "A short walk through the place: reception, rooms, kitchen, workshop or shop floor, filmed with permission."],
  ["Short clips", "From one visit we cut 3–5 short vertical videos — the start, the biggest struggle, the lesson, the advice for young people."],
  ["The real story", "Not an advertisement. Struggle, mistakes, success and the dream ahead, in the owner's own words."]
];
const behindThemes = [
  ["The beginning", "How did it start? Whose idea was it? What was the first challenge?"],
  ["The struggle", "When did it feel impossible? What happened, and what made you continue?"],
  ["Customers today", "Who comes, how do they find you, and what has Google and social media changed?"],
  ["The lesson", "What is the biggest lesson? Which mistake would you never repeat?"],
  ["Advice for youth", "What should a young person in Nepal know before starting a business?"],
  ["The dream ahead", "Where do you want this business to be in five years?"]
];

function BehindBand() {
  return (
    <section className="mission section-pad">
      <div className="container">
        <p className="overline">KodeAxis Original Series</p>
        <h2>Behind the Business — <em>व्यवसायका कथा.</em></h2>
        <p className="heading-note">Every business has a story. We visit Nepali businesses, sit with the owner, and bring their struggle, success and lessons to the screen. Our first episode launches on January 9, 2027 on YouTube, starting with hotels in Kathmandu.</p>
        <div className="cta-row">
          <p><b>Want your story told?</b> There is no interview fee — only your permission and some time.</p>
          <a className="primary-button" href="/behind-the-business">See the series <ArrowUpRight size={17} /></a>
        </div>
      </div>
    </section>
  );
}

function BehindBusinessPage() {
  const wa = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Namaste KodeAxis, I want my business featured in Behind the Business. Business name and location: ")}`;
  return <>
    <PageHead kicker="KODEAXIS ORIGINAL SERIES · KATHMANDU, NEPAL" title="Behind the Business — व्यवसायका कथा" intro="हरेक व्यवसायको पछाडि एउटा कथा हुन्छ। Every business has a story. We bring it to the screen. KodeAxis visits Nepali businesses and interviews the people behind them — their start, their struggle, their mistakes, their success and their dream.">
      <div style={{ display: "flex", gap: 18, flexWrap: "wrap", alignItems: "center", marginTop: 28 }}>
        <a className="primary-button" href={wa} target="_blank" rel="noreferrer">Feature my business <ArrowUpRight size={17} /></a>
        <a className="text-link" href="https://www.youtube.com/@Behind-The-Business9" target="_blank" rel="noreferrer">KodeAxis on YouTube <ArrowUpRight size={16} /></a>
      </div>
      <p className="heading-note" style={{ marginTop: 16 }}><b>First episode launches January 9, 2027</b> — starting with hotels in Kathmandu. Watch it on <a className="text-link" href="https://www.youtube.com/@Behind-The-Business9" target="_blank" rel="noreferrer">YouTube @Behind-The-Business9</a>. One new story at a time.</p>
    </PageHead>
    <section className="values section-pad" style={{ paddingTop: 20 }}>
      <div className="container">
        <p className="overline">One visit</p>
        <h2>What happens when <em>we visit.</em></h2>
        <div className="value-grid">{behindVisit.map(([t, d]) => <article className="value-card" key={t}><h3>{t}</h3><p>{d}</p></article>)}</div>
      </div>
    </section>
    <section className="mission section-pad">
      <div className="container">
        <p className="overline">The conversation</p>
        <h2>Not an interrogation. <em>A real talk.</em></h2>
        <div className="value-grid">{behindThemes.map(([t, d]) => <article className="value-card" key={t}><h3>{t}</h3><p>{d}</p></article>)}</div>
        <div className="cta-row">
          <p><b>Our signature question, every episode:</b> “If you could change one thing about doing business in Nepal, what would it be?”</p>
        </div>
      </div>
    </section>
    <section className="values section-pad">
      <div className="container">
        <p className="overline">Our promise</p>
        <h2>Your story first. <em>No sales pitch.</em></h2>
        <p className="heading-note">The interview is editorial, not a disguised advertisement. There is no interview or production fee. Before filming, we confirm your permission, which areas can be filmed, and where the video will be published — YouTube, Facebook, Instagram and TikTok. Guests and staff are filmed only with permission. If you later want help with a website, Google profile or social media, that is a separate conversation, only if you ask.</p>
        <p className="heading-note" style={{ marginTop: 20 }}>Related: <a className="text-link" href="/hotels">hotel website and direct booking in Kathmandu</a>, <a className="text-link" href="/social-media-handling">social media handling in Nepal</a>, <a className="text-link" href="/blog/behind-the-business-nepal">Behind the Business Nepal — व्यवसायका कथा blog</a>, <a className="text-link" href="/blog">KodeAxis blog</a>.</p>
      </div>
    </section>
    <section className="faq section-pad" style={{ paddingTop: 0 }}>
      <div className="container">
        <p className="overline">Behind the Business questions</p>
        <h2>Before you <em>invite us.</em></h2>
        {behindFaqs.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
      </div>
    </section>
    <CtaBand text="Tell your business story?" />
  </>;
}

function NotFound() {
  return <PageHead kicker="404" title="Page not found" intro="The page you are looking for does not exist."><p><a className="primary-button" href="/">Back to home <ArrowUpRight size={17} /></a></p></PageHead>;
}

const byId = id => divisions.find(d => d.id === id);

function FAQPage() {
  return <>
    <PageHead kicker="FAQ" title="Frequently Asked Questions" intro="Answers to common questions about working with KodeAxis, so you can find what you need before getting in touch." />
    <section className="faq section-pad" style={{ paddingTop: 0 }}>
      <div className="container">
        {faqGroups.map(g => (
          <div key={g.title}>
            <h2>{g.title}</h2>
            {g.items.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
          </div>
        ))}
        <div className="cta-row" style={{ marginTop: 56 }}>
          <p><b>Still have questions?</b> Can't find the information you're looking for? Contact our team and tell us what you need. We'll help you understand the available options.</p>
          <a className="primary-button" href="/contact">Contact KodeAxis <ArrowUpRight size={17} /></a>
        </div>
      </div>
    </section>
  </>;
}

const fmtDate = iso => new Date(iso + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

function ArticleMeta({ a }) {
  const author = a.author || { name: "Anish Basnet", initials: "AB" };
  return (
    <p className="article-meta">
      <span className="article-author"><span className="author-dot" aria-hidden="true">{author.initials}</span> {author.name}</span>
      <span aria-hidden="true">·</span>
      <time dateTime={a.date}>{fmtDate(a.date)}</time>
      <span aria-hidden="true">·</span>
      <span>{a.readMins} min read</span>
    </p>
  );
}

function BlogPage() {
  const [featured, ...rest] = articles;
  return <>
    <section className="blog-head">
      <div className="container blog-narrow">
        <p className="overline">Blog &amp; Insights</p>
        <h1>Practical guides for businesses in Nepal</h1>
        <p className="blog-lede">Website cost, Google reviews, social media and digital growth — written plainly, with real prices, by the KodeAxis team in Kathmandu.</p>
      </div>
    </section>
    <section className="blog-list-wrap">
      <div className="container blog-narrow">
        <a className="article-card featured" href={`/blog/${featured.slug}`}>
          <span className="article-cat">{featured.category}</span>
          <h2>{featured.title}</h2>
          <p>{featured.excerpt}</p>
          <ArticleMeta a={featured} />
          <span className="article-read">Read article <ArrowRight size={15} /></span>
        </a>
        {rest.map(a => (
          <a className="article-card" key={a.slug} href={`/blog/${a.slug}`}>
            <span className="article-cat">{a.category}</span>
            <h2>{a.title}</h2>
            <p>{a.excerpt}</p>
            <ArticleMeta a={a} />
            <span className="article-read">Read article <ArrowRight size={15} /></span>
          </a>
        ))}
        <div className="blog-topics">
          <h2>More topics coming</h2>
          <p>How to start a website for your business in Nepal · How AI is changing businesses in Nepal · A beginner's guide to learning web development · What is UI/UX design and why does it matter?</p>
        </div>
      </div>
    </section>
    <CtaBand text="Have a question the blog has not answered yet?" />
  </>;
}

function ArticlePage({ slug }) {
  const a = articleBySlug(slug);
  if (!a) return <NotFound />;
  const related = articles.filter(x => x.slug !== slug);
  const tocId = h => h.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return <>
    <article className="article-page">
      <div className="container blog-narrow">
        <nav className="article-crumb" aria-label="Breadcrumb">
          <a href="/blog">Blog</a> <span aria-hidden="true">/</span> <span>{a.category}</span>
        </nav>
        <header className="article-head">
          <span className="article-cat">{a.category}</span>
          <h1>{a.title}</h1>
          <p className="article-lede">{a.excerpt}</p>
          <ArticleMeta a={a} />
        </header>
        <div className="article-hero" aria-hidden="true">
          <b>{a.hero}</b>
          <span>{a.heroNote}</span>
        </div>
        <nav className="article-toc" aria-label="In this article">
          <p>In this article</p>
          <ol>
            {a.sections.map(sec => <li key={sec.h}><a href={`#${tocId(sec.h)}`}>{sec.h}</a></li>)}
          </ol>
        </nav>
        <div className="article-body">
          {a.sections.map(sec => (
            <section key={sec.h}>
              <h2 id={tocId(sec.h)}>{sec.h}</h2>
              {sec.p.map((para, i) => <p key={i}>{para}</p>)}
              {sec.list && <ul>{sec.list.map(item => <li key={item}>{item}</li>)}</ul>}
              {sec.links && <ul>{sec.links.map(l => <li key={l.href}><a className="text-link" href={l.href}>{l.label}</a></li>)}</ul>}
            </section>
          ))}
        </div>
        {a.sources && <section className="article-body"><h2>Sources and price check</h2><p>Checked {fmtDate(a.date)} by {(a.author || { name: "Anish Basnet" }).name}. KodeAxis prices below are our published prices; market ranges are scope comparisons from our December 2026 check, not guarantees.</p><ul>{a.sources.map(src => <li key={src.href}><a className="text-link" href={src.href}>{src.label}</a></li>)}</ul></section>}
        <aside className="article-author-box">
          <span className="author-dot big" aria-hidden="true">{(a.author || { initials: "AB" }).initials}</span>
          <div>
            <b>{(a.author || { name: "Anish Basnet" }).name}</b>
            <p>{(a.author || {}).bio || "Founder of KodeAxis, Kathmandu. We help businesses in Nepal grow with websites, apps, AI automation and digital marketing."}</p>
          </div>
        </aside>
        <div className="article-cta">
          <p>{a.cta.text}</p>
          <a className="primary-button" href={a.cta.link}>{a.cta.label} <ArrowUpRight size={16} /></a>
        </div>
      </div>
    </article>
    <section className="blog-list-wrap related-wrap">
      <div className="container blog-narrow">
        <p className="overline">Keep reading</p>
        <h2 className="related-title">Related articles</h2>
        {related.map(r => (
          <a className="article-card" key={r.slug} href={`/blog/${r.slug}`}>
            <span className="article-cat">{r.category}</span>
            <h3>{r.title}</h3>
            <p>{r.excerpt}</p>
            <ArticleMeta a={r} />
          </a>
        ))}
      </div>
    </section>
  </>;
}

const collab = [
  ["Web Development", ["Frontend Developers", "Backend Developers", "Full-Stack Developers", "WordPress Developers"]],
  ["UI/UX & Creative Design", ["UI/UX Designers", "Graphic Designers", "Brand Designers", "Video Editors"]],
  ["Digital Marketing", ["Digital Marketing Specialists", "Social Media Managers", "Content Creators", "SEO Specialists"]],
  ["Education & Content", ["Technology Educators", "Technical Writers", "Educational Content Creators", "Course Instructors"]],
  ["Business & Operations", ["Business Development", "Project Coordination", "Sales & Client Relations", "Startup Collaboration"]]
];

function CareersPage() {
  return <>
    <PageHead kicker="CAREERS" title="Careers at KodeAxis" intro="Build your skills. Create something meaningful. At KodeAxis, we believe great ideas become valuable when people work together to build them. We are building a technology-driven company focused on digital solutions, education, and business innovation, and we want to connect with motivated people who enjoy learning, solving problems, sharing ideas, and creating useful digital products.">
      <span className="status-tag">COMING SOON</span>
      <div className="note-box">We are not advertising specific vacancies right now. Specific opportunities, responsibilities, compensation, and working arrangements will be communicated for each position.</div>
    </PageHead>
    <section className="values section-pad">
      <div className="container">
        <p className="overline">Areas of collaboration</p>
        <h2>Where we <em>could work together.</em></h2>
        <div className="grid3">{collab.map(([t, roles]) => <article className="value-card" key={t}><h3>{t}</h3><ul>{roles.map(x => <li key={x}>{x}</li>)}</ul></article>)}</div>
      </div>
    </section>
    <section className="mission section-pad">
      <div className="container">
        <div className="goal-grid" style={{ marginTop: 0 }}>
          <div>
            <h3>Who we are looking for</h3>
            <ul className="plain-list">{["Curiosity and willingness to learn.", "Problem-solving ability.", "Creativity and practical thinking.", "Responsibility and consistency.", "Communication and teamwork.", "Interest in technology and innovation."].map(x => <li key={x}>{x}</li>)}</ul>
            <p>You don't need to know everything. A willingness to learn and the ability to take responsibility matter.</p>
          </div>
          <div>
            <h3>Why collaborate with KodeAxis?</h3>
            <ul className="plain-list">{["Work on practical digital projects.", "Develop professional skills.", "Build a portfolio through real work.", "Exchange ideas and knowledge.", "Collaborate with a growing technology initiative."].map(x => <li key={x}>{x}</li>)}</ul>
          </div>
          <div>
            <h3>Internship & learning opportunities</h3>
            <p>We aim to create opportunities for beginners and students interested in technology, design, and digital business. Future opportunities may include:</p>
            <ul className="plain-list">{["Web development internships.", "UI/UX design internships.", "Digital marketing internships.", "Content creation opportunities.", "Project-based collaboration."].map(x => <li key={x}>{x}</li>)}</ul>
            <p>Availability will depend on our current projects and capacity.</p>
          </div>
          <div>
            <h3>Join our network</h3>
            <p>Interested in working with KodeAxis? Send us your introduction, skills, experience, and portfolio.</p>
            <p>Email: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p>
            <a className="primary-button" href="/contact">Apply / Get in Touch <ArrowUpRight size={17} /></a>
          </div>
        </div>
      </div>
    </section>
  </>;
}

const partnerAreas = [
  ["Business Partnerships", "Work with KodeAxis to explore digital solutions, improve business operations, and create new opportunities."],
  ["Technology Partnerships", "Collaborate on websites, web applications, software development, AI solutions, and digital products."],
  ["Education Partnerships", "Connect with educators, institutions, trainers, and learning communities to make practical technology education more accessible."],
  ["Startup Collaborations", "Work together on startup ideas, digital platforms, product development, and business innovation."],
  ["Creative & Marketing Partnerships", "Collaborate on branding, graphic design, content creation, digital campaigns, and creative projects."]
];

const API_URL = "/api/contact";
const newId = () => (typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : "id" + Date.now().toString(16) + Math.random().toString(16).slice(2) + "0000000000");
const GENERIC_ERROR = "We couldn't send your message right now. Please try again in a moment, or contact us on WhatsApp or at " + CONTACT_EMAIL + ".";

// Sends a form to the secure backend (functions/api/contact.js). No email app is ever opened.
function useEnquiry(formType, successText) {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const startedAt = useRef(Date.now());
  const submissionId = useRef(newId());
  const busy = useRef(false);
  async function submit(e) {
    e.preventDefault();
    if (busy.current || status === "sent") return;
    busy.current = true;
    const form = e.target;
    const data = Object.fromEntries(new FormData(form).entries());
    data.formType = formType;
    data.elapsed = Date.now() - startedAt.current;
    data.submissionId = submissionId.current;
    setStatus("sending"); setErrors({}); setMessage("");
    try {
      const res = await fetch(API_URL, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(data) });
      let body = {};
      try { body = await res.json(); } catch {}
      if (res.ok && body.ok) {
        setStatus("sent"); setMessage(successText(data));
        form.reset(); submissionId.current = newId(); startedAt.current = Date.now();
      } else {
        setStatus("error"); setErrors(body.errors || {});
        setMessage(res.status === 400 || res.status === 429 ? (body.message || "Please check the form and try again.") : (body.message || GENERIC_ERROR));
      }
    } catch {
      setStatus("error"); setMessage("We couldn't reach the server. Please check your internet connection and try again, or contact us on WhatsApp or at " + CONTACT_EMAIL + ".");
    } finally { busy.current = false; }
  }
  const edited = () => { if (status === "sent" || status === "error") { setStatus("idle"); setMessage(""); setErrors({}); } };
  return { status, errors, message, submit, edited };
}

const FieldError = ({ text }) => text ? <small className="field-error" role="alert">{text}</small> : null;
const FormMessage = ({ status, message }) => message ? <p className={`form-msg ${status === "sent" ? "ok" : "err"}`} role={status === "sent" ? "status" : "alert"}>{message}</p> : null;
const Honeypot = () => <input name="_hp" tabIndex="-1" autoComplete="off" aria-hidden="true" className="hp" />;


function PartnershipForm() {
  const { status, errors, message, submit, edited } = useEnquiry("partnership", d => `Thank you, ${d.name}. Your partnership enquiry has been sent to KodeAxis. We'll reply to ${d.email} soon.`);
  return (
    <form className="enquiry" onSubmit={submit} onChange={edited} noValidate aria-busy={status === "sending"}>
      <h3>Discuss a partnership</h3>
      <Honeypot />
      <div className="two">
        <label>Organization or company name<input name="organization" required maxLength={120} /><FieldError text={errors.organization} /></label>
        <label>Contact person's name<input name="name" required maxLength={100} /><FieldError text={errors.name} /></label>
      </div>
      <div className="two">
        <label>Email address<input name="email" type="email" required maxLength={254} /><FieldError text={errors.email} /></label>
        <label>Partnership category<select name="category" required defaultValue=""><option value="" disabled>Select a category</option>{partnerAreas.map(([t]) => <option key={t}>{t}</option>)}</select><FieldError text={errors.category} /></label>
      </div>
      <label>Website or portfolio URL (optional)<input name="website" type="url" placeholder="https://" maxLength={200} /><FieldError text={errors.website} /></label>
      <label>Proposed collaboration details<textarea name="details" required minLength={10} maxLength={3000} /><FieldError text={errors.details} /></label>
      <button className="primary-button" type="submit" disabled={status === "sending" || status === "sent"}>{status === "sending" ? "Sending..." : status === "sent" ? "Message Sent" : "Discuss a Partnership"} <ArrowUpRight size={17} /></button>
      <FormMessage status={status} message={message} />
    </form>
  );
}

function PartnershipsPage() {
  return <>
    <PageHead kicker="PARTNERSHIPS" title="Partnerships & Collaborations" intro="Let's build something together. We believe meaningful progress happens when people, businesses, and ideas come together. KodeAxis welcomes opportunities to collaborate with individuals, startups, businesses, educational institutions, technology professionals, and organizations that share an interest in innovation, learning, and growth." />
    <section className="values section-pad">
      <div className="container">
        <p className="overline">Our collaboration areas</p>
        <h2>Ways we can <em>work together.</em></h2>
        <div className="grid3">{partnerAreas.map(([t, d]) => <article className="value-card" key={t}><h3>{t}</h3><p>{d}</p></article>)}</div>
      </div>
    </section>
    <section className="mission section-pad">
      <div className="container">
        <div className="goal-grid" style={{ marginTop: 0 }}>
          <div>
            <h3>Who can partner with us?</h3>
            <p>We welcome conversations with:</p>
            <ul className="plain-list">{["Small and medium-sized businesses.", "Startups and entrepreneurs.", "Educational institutions.", "Developers and designers.", "Technology companies.", "Content creators and educators.", "Organizations and communities."].map(x => <li key={x}>{x}</li>)}</ul>
          </div>
          <div>
            <h3>What we believe in</h3>
            <ul className="plain-list">{["Shared goals and clear communication.", "Mutual value and professional respect.", "Practical ideas and measurable outcomes.", "Long-term relationships.", "Continuous improvement."].map(x => <li key={x}>{x}</li>)}</ul>
            <h3 style={{ marginTop: 28 }}>Start a partnership</h3>
            <p>Have an idea, project, or opportunity worth exploring? Tell us about it. Let's discuss how we can work together.</p>
            <p>Email: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p>
          </div>
        </div>
        <div style={{ marginTop: 40, maxWidth: 720 }}><PartnershipForm /></div>
      </div>
    </section>
  </>;
}

function Newsletter({ compact = false }) {
  const { status, errors, message, submit, edited } = useEnquiry("newsletter", () => "Thank you for subscribing.");
  return (
    <section className="values section-pad" id="subscribe" style={compact ? { paddingTop: 0 } : undefined}>
      <div className="container">
        {compact && <><p className="overline">Stay connected</p><h2>Ideas, insights & opportunities <em>in your inbox.</em></h2></>}
        <form className="enquiry" style={{ maxWidth: 640, marginTop: compact ? 28 : 0 }} onSubmit={submit} onChange={edited} noValidate aria-busy={status === "sending"}>
          <h3>Subscribe to our newsletter</h3>
          <p className="form-note">Get useful information without unnecessary noise.</p>
          <Honeypot />
          <label>Email address<input name="email" type="email" placeholder="Enter your email" required maxLength={254} /><FieldError text={errors.email} /></label>
          <button className="primary-button" type="submit" disabled={status === "sending" || status === "sent"}>{status === "sending" ? "Subscribing..." : status === "sent" ? "Subscribed" : "Subscribe Now"} <ArrowUpRight size={17} /></button>
          <FormMessage status={status} message={message} />
          <p className="form-note">By subscribing, you agree to receive email updates from KodeAxis. You can unsubscribe at any time. See our <a href="/privacy">Privacy Policy</a>.</p>
        </form>
      </div>
    </section>
  );
}

const newsletterGets = [
  ["Technology Updates", "Discover useful tools, software developments, AI updates, and technology trends."],
  ["Learning Resources", "Get programming guides, tutorials, learning roadmaps, and educational materials."],
  ["Business Insights", "Explore practical ideas about entrepreneurship, digital transformation, productivity, and business growth."],
  ["Company Updates", "Stay informed about new KodeAxis projects, services, resources, and announcements."]
];

function NewsletterPage() {
  return <>
    <PageHead kicker="NEWSLETTER" title="Stay Connected With KodeAxis" intro="Ideas, insights and opportunities in your inbox. Get practical knowledge, technology updates, learning resources, and business insights delivered directly to you. Subscribe to stay connected with what's happening in technology, education, and digital business." />
    <section className="mission section-pad" style={{ paddingTop: 0 }}>
      <div className="container">
        <p className="overline">What you'll receive</p>
        <div className="why-grid" style={{ marginTop: 20 }}>{newsletterGets.map(([t, d]) => <article className="value-card" key={t}><h3>{t}</h3><p>{d}</p></article>)}</div>
      </div>
    </section>
    <Newsletter />
    <section className="mission section-pad" style={{ paddingTop: 0 }}>
      <div className="container">
        <h3>Our promise</h3>
        <ul className="plain-list">{["Useful and relevant information.", "No unnecessary promotional emails.", "Respect for your privacy.", "Easy unsubscribe options."].map(x => <li key={x}>{x}</li>)}</ul>
      </div>
    </section>
  </>;
}

function TestimonialsPage() {
  return <>
    <PageHead kicker="TESTIMONIALS" title="What People Say About Working With Us" intro="Every project is an opportunity to learn, improve, and create something valuable. We believe client feedback helps us understand what we're doing well and where we can improve. As KodeAxis grows, this page will feature genuine feedback from clients, partners, and collaborators." />
    <section className="values section-pad">
      <div className="container">
        <p className="overline">Client experiences</p>
        <h2>Built on <em>real work.</em></h2>
        <p className="heading-note">We are building relationships through practical solutions, clear communication, and collaborative work.</p>
        <div className="note-box">Verified client testimonials will be published here with permission.</div>
      </div>
    </section>
    <section className="mission section-pad">
      <div className="container">
        <p className="overline">Your feedback matters</p>
        <h2>Have you worked <em>with KodeAxis?</em></h2>
        <p className="heading-note">We would appreciate hearing about your experience. Your feedback helps us improve our services and serve future clients better. We will only publish it with your permission.</p>
        <p style={{ marginTop: 24 }}><a className="primary-button" href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Feedback about KodeAxis")}&body=${encodeURIComponent("Name:\nOrganization (optional):\nProject or service:\nYour feedback:\n\nMay we publish this feedback with your name? (yes/no):")}`}>Share Your Feedback <ArrowUpRight size={17} /></a></p>
      </div>
    </section>
    <CtaBand text="Looking for a technology partner for your next project?" />
  </>;
}

const resourceGroups = [
  ["Technology Resources", "Practical materials for people learning and working with technology.", ["Web Development Beginner's Guide", "HTML & CSS Quick Reference", "JavaScript Learning Roadmap", "Python Beginner's Guide", "Git & GitHub Guide"]],
  ["Business Resources", "Useful materials for entrepreneurs and businesses of all sizes.", ["Business Website Planning Checklist", "Digital Business Starter Guide", "Business Digitalization Checklist", "Startup Planning Template", "Business Productivity Guide"]],
  ["Digital Marketing Resources", "Resources for improving online marketing activities.", ["Social Media Content Calendar", "Digital Marketing Checklist", "Facebook Page Optimization Guide", "SEO Beginner's Checklist", "Content Planning Template"]],
  ["Education & Career Resources", "Materials for students and people developing professional skills.", ["Web Developer Learning Roadmap", "Programming Practice Resources", "Portfolio Planning Guide", "Resume Preparation Guide", "Technology Career Guide"]]
];

function ResourcesPage() {
  return <>
    <PageHead kicker="RESOURCES" title="Practical Resources for Learning and Growth" intro="Explore useful guides, templates, checklists, and learning materials created to help individuals and businesses make better use of technology. At KodeAxis, we believe knowledge becomes more valuable when people can apply it in real situations.">
      <p><a className="primary-button" href="#resources">Explore Resources <ArrowUpRight size={17} /></a></p>
    </PageHead>
    <section className="values section-pad" id="resources">
      <div className="container">
        <p className="overline">Explore our resources</p>
        <h2>Free learning materials, <em>on the way.</em></h2>
        <p className="heading-note">We aim to make practical knowledge more accessible through free educational resources and downloadable materials. The resources below are being prepared, and new resources will be added as they become available. We will list file format and size on each download.</p>
        <div className="goal-grid">
          {resourceGroups.map(([t, d, items]) => (
            <article className="value-card" key={t}>
              <span className="status-tag" style={{ justifySelf: "start" }}>COMING SOON</span>
              <h3>{t}</h3><p>{d}</p>
              <ul>{items.map(x => <li key={x}>{x}</li>)}</ul>
            </article>
          ))}
        </div>
      </div>
    </section>
    <section className="mission section-pad">
      <div className="container"><div className="cta-row">
        <p><b>Need something more specific?</b> If you're looking for a particular guide, template, or learning resource, contact our team. Email: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p>
        <a className="primary-button" href="/contact">Contact KodeAxis <ArrowUpRight size={17} /></a>
      </div></div>
    </section>
    <Newsletter compact />
  </>;
}

const hiddenPaths = routes.filter(r => r.hidden).map(r => r.path);

function Router({ path }) {
  if (hiddenPaths.includes(path)) return <NotFound />;
  if (path === "/") return <><Hero /><LaunchOffer /><Proof /><BehindBand /><WhyChoose /><Divisions /><CtaBand /></>;
  if (path === "/about") return <><PageHead kicker="ABOUT" title="About KodeAxis" intro="KodeAxis was founded in Nepal by Anish Basnet — a technology and digital innovation company combining development, AI, creative production, and marketing." /><Intro /><TechnologyStack /><MissionVision /><Values /><Team /><Journey /></>;
  if (path === "/services") return <><PageHead kicker="SERVICES" title="Our Services" intro="From websites and mobile applications to AI automation, creative production, and digital marketing, KodeAxis brings connected capabilities together for businesses across Nepal.">
    <div className="social-row">{Object.entries(svcPages).map(([k, v]) => <a key={k} href={`/services/${k}`}>{v[0].toUpperCase()}</a>)}<a href="/hotels">HOTEL WEBSITE &amp; DIRECT BOOKING</a><a href="/social-media-handling">SOCIAL MEDIA HANDLING</a><a href="/clinics">CLINIC &amp; DENTAL WEBSITE</a><a href="/salons">SALON &amp; BEAUTY WEBSITE</a><a href="/google-maps-reviews">GOOGLE PROFILE &amp; REVIEWS</a><a href="/pricing">VIEW PRICING</a></div></PageHead>
    <LaunchOffer /><Services /><Division d={byId("technology")} /><Division d={byId("marketing")} /><Division d={byId("business")} /><Division d={byId("process")} /><CtaBand text="Ready to start your website project?" /></>;
  if (path.startsWith("/services/") && svcPages[path.slice(10)]) return <ServicePage slug={path.slice(10)} />;
  if (path === "/academy") return <><PageHead kicker="ACADEMY" title="KodeAxis Academy" intro="Practical, project-based technology education for students, beginners and aspiring professionals. Launching soon." /><Division d={byId("academy")} /><CtaBand text="Interested in learning with us?" /></>;
  if (path === "/projects") return <><PageHead kicker="PROJECTS" title="Our Projects" /><Work /></>;
  if (path === "/pricing") return <PricingPage />;
  if (path === "/hotels") return <HotelPage />;
  if (path === "/social-media-handling") return <SocialPage />;
  if (path === "/clinics") return <ClinicPage />;
  if (path === "/salons") return <SalonPage />;
  if (path === "/google-maps-reviews") return <GooglePage />;
  if (path === "/testimonials") return <TestimonialsPage />;
  if (path === "/resources") return <ResourcesPage />;
  if (path === "/newsletter") return <NewsletterPage />;
  if (path === "/faq") return <FAQPage />;
  if (path === "/behind-the-business") return <BehindBusinessPage />;
  if (path === "/blog") return <BlogPage />;
  if (path.startsWith("/blog/")) return <ArticlePage slug={path.slice(6)} />;
  if (path === "/careers") return <CareersPage />;
  if (path === "/partnerships") return <PartnershipsPage />;
  if (path === "/contact") return <><PageHead kicker="CONTACT" title="Contact KodeAxis" intro="Tell us about your project, idea or question." /><Contact /></>;
  const legalKey = { "/privacy": "privacy", "/terms": "terms", "/cookies": "cookies" }[path];
  if (legalKey) { const doc = legalDocs[legalKey]; return <><PageHead kicker="LEGAL" title={doc.title} /><LegalBody doc={doc} /></>; }
  return <NotFound />;
}

const CONSENT_KEY = "kodeaxis_cookie_consent";
function readConsent() { try { const v = JSON.parse(localStorage.getItem(CONSENT_KEY)); return v && v.v === 1 ? v : null; } catch { return null; } }
function clearAnalyticsCookies() {
  // Withdrawing analytics consent must also remove cookies GA already set,
  // not just stop future hits. GA cookies live on the registrable domain
  // (e.g. .kodeaxisnp.com) with path=/, so expire every domain variant.
  if (GA_ID) window[`ga-disable-${GA_ID}`] = true;
  if (typeof window.gtag === "function") {
    window.gtag("consent", "update", { analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
  }
  const names = document.cookie.split(";").map(c => c.split("=")[0].trim())
    .filter(n => /^(_ga(_.*)?|_gid|_gat(_.*)?|_gac_.*|__utm.*)$/.test(n));
  const host = window.location.hostname;
  const domains = [null, host, `.${host}`];
  const parts = host.split(".");
  for (let i = 1; i < parts.length - 1; i++) {
    const parent = parts.slice(i).join(".");
    domains.push(parent, `.${parent}`);
  }
  for (const name of names) {
    for (const domain of domains) {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; max-age=0; path=/${domain ? `; domain=${domain}` : ""}`;
    }
  }
}
function loadAnalytics() {
  if (!GA_ID || window.__gaLoaded) return;
  window[`ga-disable-${GA_ID}`] = false;
  window.__gaLoaded = true;
  const sc = document.createElement("script");
  sc.async = true; sc.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(sc);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag("js", new Date()); window.gtag("config", GA_ID);
}

function CookieBanner() {
  // Render only after mount: consent lives in localStorage, so prerendered HTML
  // must not guess it (that would mismatch during hydration for returning visitors).
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);
  const [consent, setConsent] = useState(readConsent);
  const [open, setOpen] = useState(!readConsent());
  const [custom, setCustom] = useState(false);
  const [draft, setDraft] = useState({ functional: false, analytics: false, marketing: false });
  useEffect(() => {
    const h = () => { setDraft({ functional: false, analytics: false, marketing: false, ...(consent || {}) }); setCustom(true); setOpen(true); };
    window.addEventListener("kodeaxis:cookie-settings", h);
    return () => window.removeEventListener("kodeaxis:cookie-settings", h);
  }, [consent]);
  useEffect(() => {
    if (!consent) return;
    if (consent.analytics) loadAnalytics();
    else clearAnalyticsCookies();
  }, [consent]);
  function choose(c) {
    const v = { essential: true, functional: !!c.functional, analytics: !!c.analytics, marketing: !!c.marketing, v: 1 };
    try { localStorage.setItem(CONSENT_KEY, JSON.stringify(v)); } catch {}
    if (!v.analytics) clearAnalyticsCookies();
    setConsent(v); setOpen(false); setCustom(false);
  }
  if (!mounted || !open) return null;
  const opts = [
    ["functional", "Functional", "Remember your preferences and settings."],
    ["analytics", "Analytics", GA_ID ? "Help us understand how visitors use the site." : "Not used on this website yet."],
    ["marketing", "Marketing", "Not used on this website yet."]
  ];
  return (
    <div className="cookie-banner" role="dialog" aria-label="Cookie preferences">
      <h3>Your cookie preferences</h3>
      <p>We use essential storage to run this website and remember your choice. Other categories are used only with your consent. See our <a href="/cookies">Cookie Policy</a> and <a href="/privacy">Privacy Policy</a>.</p>
      {custom && <div style={{ display: "grid", gap: 10 }}>
        <label className="cookie-opt"><input type="checkbox" checked disabled /><span><b>Essential</b><small>Always on. Needed for security, navigation and saving your choice.</small></span></label>
        {opts.map(([k, name, desc]) => (
          <label className="cookie-opt" key={k}><input type="checkbox" checked={!!draft[k]} onChange={e => setDraft({ ...draft, [k]: e.target.checked })} /><span><b>{name}</b><small>{desc}</small></span></label>
        ))}
      </div>}
      <div className="cookie-actions">
        <button className="solid" onClick={() => choose({ functional: true, analytics: true, marketing: true })}>Accept All</button>
        <button onClick={() => choose({})}>Reject Non-Essential</button>
        {custom ? <button onClick={() => choose(draft)}>Save Preferences</button> : <button onClick={() => { setDraft({ functional: false, analytics: false, marketing: false }); setCustom(true); }}>Customize Preferences</button>}
      </div>
    </div>
  );
}

export function App({ path: pathProp } = {}) {
  // pathProp is passed by the build-time prerenderer (src/entry-server.jsx);
  // in the browser the path comes from the URL.
  const path = pathProp ?? (window.location.pathname.replace(/\/+$/, "") || "/");
  useEffect(() => {
    const r = routes.find(x => x.path === path);
    if (r) document.title = r.title;
    if (window.location.hash) setTimeout(() => document.getElementById(window.location.hash.slice(1))?.scrollIntoView(), 50);
  }, [path]);
  return <><Header /><main><Router path={path} /></main><Footer /><CookieBanner /></>;
}

if (typeof document !== "undefined") {
  const rootEl = document.getElementById("root");
  const app = <React.StrictMode><App /></React.StrictMode>;
  // Prerendered pages ship real HTML inside #root: hydrate it instead of
  // throwing it away and re-rendering from scratch.
  if (rootEl.hasChildNodes()) hydrateRoot(rootEl, app);
  else createRoot(rootEl).render(app);
}

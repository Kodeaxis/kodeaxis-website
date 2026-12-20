import React, { useState, useEffect } from "react";
import { routes, GA_ID } from "./seo.js";
import { legalDocs, LegalBody } from "./legal.jsx";
import { faqGroups } from "./faq.js";
import { createRoot } from "react-dom/client";
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, Menu, X, Code2, PanelsTopLeft,
  Megaphone, GraduationCap, Briefcase, Compass, Cpu, Palette, RefreshCw, MessageSquare, Hourglass, Network, Lightbulb, ShieldCheck, Target, BookOpen, Award, Users, TrendingUp, Mail, MessageCircle, Github,
  Linkedin, Instagram, Check, MoveUpRight
} from "lucide-react";
import "./styles.css";

const CONTACT_EMAIL = "kodeaxis.official@gmail.com";
const WHATSAPP_URL = "https://wa.me/9779701854221";
const WHATSAPP_DISPLAY = "+977 9701854221";
// Contact form: paste a form-service URL here (e.g. Formspree or Web3Forms). Left empty, the form opens the visitor's email app instead.
const FORM_ENDPOINT = "";
// Newsletter: a form-service URL that accepts a JSON POST. Left empty, subscribing opens an email request to KodeAxis instead.
// (To connect Brevo, MailerLite or Resend properly, use their embedded form or a small serverless function.)
const NEWSLETTER_ENDPOINT = "";
// Add your real profile URLs. Only links that are filled in are shown.
const SOCIALS = { Facebook: "", Instagram: "", TikTok: "", LinkedIn: "", GitHub: "", YouTube: "" };
// Add your photo as public/team/anish.jpg and set this to "/team/anish.jpg".
const FOUNDER_PHOTO = "";

const projects = [
  {
    number: "01", category: "Food technology | Online food ordering", name: "Your Tiffin", visual: "tiffin", image: "/projects/your-tiffin.jpg",
    description: ["Your Tiffin is a digital food ordering platform designed to make ordering fresh, quality meals easier and more convenient.", "The platform aims to connect customers with meal services through a simple digital experience, making food discovery, ordering, and order management more organized."],
    label: "Key features", tags: ["Online food ordering", "Digital menu and meal browsing", "Order management", "Customer accounts", "Order status updates", "Customer feedback and reviews"],
    focus: "Building a convenient digital ordering experience for customers and an organized management system for food operations."
  },
  {
    number: "02", category: "Education technology | Online learning", name: "Nepal Education Hub", visual: "education",
    description: ["Nepal Education Hub is an educational initiative focused on making quality learning resources more accessible to students across Nepal.", "Its goal is to support students through structured educational content, exam preparation resources, and interactive learning experiences."],
    label: "Key features", tags: ["SEE examination preparation", "Grade 11 and 12 NEB resources", "Model questions and practice materials", "Interactive quizzes", "Educational lessons and resources", "Student-focused learning experience"],
    focus: "Developing digital educational resources that make learning, practicing, and preparing for examinations easier for students."
  }
];

const services = [
  { icon: Code2, number: "01", href: "/services#technology", title: "Technology services", description: "Websites, web applications and UI/UX design that turn ideas into useful digital experiences.", items: ["Website development", "Web application development", "UI/UX design"] },
  { icon: Megaphone, number: "02", href: "/services#marketing", title: "Digital marketing & creative", description: "Social media, advertising and design that help businesses reach more people and grow their brand.", items: ["Social media management", "Digital advertising", "Graphic design & brand identity"] },
  { icon: GraduationCap, number: "03", href: "/academy", title: "Education & technology training", description: "Practical, beginner-friendly learning for students, beginners and aspiring professionals.", items: ["Web development training", "Project-based learning", "Digital skills & careers"] },
  { icon: Briefcase, number: "04", href: "/services#business", title: "Business solutions", description: "Digital transformation, startup support and practical automation for growing organizations.", items: ["Business digitalization", "Startup & product support", "AI & business automation"] }
];

const divisions = [
  { id: "technology", kicker: "TECHNOLOGY", label: "Technology services", title: ["Practical solutions,", "built for the web."],
    intro: "We build practical digital solutions that help businesses, organizations and individuals establish a stronger digital presence and work more efficiently.",
    approach: "We focus on understanding your goals, identifying the right solution, and building digital products that are practical, reliable, and easy to use.",
    groups: [
      ["Website development", "We design and develop modern, responsive websites that help businesses present their services, reach customers, and grow online.", [
        "Business Websites: Professional websites that introduce your company, services, and brand.",
        "Portfolio Websites: Personal and professional portfolios to showcase skills, projects, and achievements.",
        "Landing Pages: Focused pages designed to promote products, services, or campaigns.",
        "Educational Websites: Online platforms for schools, colleges, courses, and educational resources.",
        "E-commerce Websites: Online stores that allow businesses to display products and receive orders."]],
      ["Web application development", "We develop custom web applications that simplify business operations, improve workflows, and make everyday tasks easier to manage.", [
        "Business Management Systems: Digital systems to manage business operations and daily activities.",
        "Booking and Ordering Systems: Online solutions for appointments, reservations, and customer orders.",
        "Admin Dashboards: Centralized dashboards to manage data, users, content, and business activities.",
        "Customer Portals: Secure online spaces where customers can access services, information, and account details."]],
      ["UI/UX design", "We create clean, intuitive, and user-friendly interfaces focused on usability, accessibility, and a better user experience.", [
        "Website Design: Modern layouts and visual designs for websites.",
        "Mobile App Interface Design: User-friendly interface designs for mobile applications.",
        "Wireframes and Prototypes: Visual structures and interactive prototypes to plan and test products before development.",
        "User Experience Improvements: Improving navigation, usability, and overall interaction with digital products."]]] },
  { id: "marketing", alt: true, kicker: "MARKETING & CREATIVE", label: "Digital marketing & creative", title: ["Be seen.", "Be remembered."],
    intro: "We help businesses build a strong digital presence, connect with their target audience, and communicate their value through effective marketing and creative solutions.",
    approach: "We combine creative design, strategic planning, and performance-focused marketing to help businesses strengthen their online presence and communicate with the right audience.",
    groups: [
      ["Social media management", "We help businesses maintain a consistent and professional presence across social media platforms.", [
        "Social Media Strategy: Planning content and activities based on business goals and target audiences.",
        "Content Planning: Creating monthly content calendars and campaign plans.",
        "Social Media Posts: Designing engaging posts, stories, and promotional content.",
        "Page Management: Managing business profiles, publishing content, and maintaining page activity.",
        "Audience Engagement: Monitoring comments, messages, and customer interactions."]],
      ["Digital advertising", "We help businesses reach potential customers through targeted online advertising campaigns.", [
        "Meta Ads Management: Creating and managing campaigns on Facebook and Instagram.",
        "Campaign Strategy: Planning campaigns based on business objectives and target audiences.",
        "Ad Creative Design: Creating visual content and advertising materials for campaigns.",
        "Audience Targeting: Reaching relevant audiences based on location, interests, and other criteria.",
        "Performance Monitoring: Tracking campaign results and identifying opportunities for improvement."]],
      ["Graphic design & brand identity", "We create professional visual materials that help businesses communicate clearly and keep a consistent brand identity.", [
        "Logo Design: Creating distinctive logos that represent a business or organization.",
        "Brand Identity Design: Consistent colors, typography, and brand guidelines.",
        "Social Media Graphics: Promotional posts, banners, covers, and advertisements.",
        "Marketing Materials: Brochures, flyers, posters, and business cards.",
        "Promotional Design: Visual content for campaigns, product launches, and special offers."]]] },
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
  { id: "business", alt: true, kicker: "BUSINESS", label: "Business solutions & digital transformation", title: ["From ideas to", "practical solutions."],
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
      ["AI & business automation", "We explore practical ways to use AI and automation to reduce repetitive work and improve workflows.", [
        "AI Tool Integration: Introducing suitable AI tools into business workflows.",
        "Workflow Automation: Automating repetitive tasks where practical.",
        "AI Chatbot Solutions: Chatbot experiences for customer support and information.",
        "Business Process Automation: Connecting digital tools to make routine operations more efficient."]]] },
  { id: "process", kicker: "HOW WE WORK", label: "Our process", title: ["Understand first.", "Then build."],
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
      <img src={light ? "/brand/logo-light.png" : "/brand/logo-dark.png"} alt="KodeAxis" />
    </a>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const links = [["About", "/about"], ["Services", "/services"], ["Packages", "/#packages"], ["Projects", "/projects"], ["Contact", "/contact"]];
  return (
    <header className="header">
      <div className="container nav-wrap">
        <Logo />
        <nav className={open ? "nav nav-open" : "nav"}>
          {links.map(([label, href]) => (
            <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
          <a className="nav-cta" href={WHATSAPP_URL} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>WhatsApp us <ArrowUpRight size={15} /></a>
        </nav>
        <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-grid" />
      <div className="container hero-content">
        <div className="eyebrow"><span className="status-dot" /> WEBSITES FOR SMALL BUSINESSES · KATHMANDU, NEPAL <span className="eyebrow-line" /></div>
        <h1 className="offer">Websites for small<br />businesses in Nepal —<br /><span>fast, affordable,</span><br />built for enquiries.</h1>
        <div className="hero-bottom">
          <div>
            <p className="hero-copy">KodeAxis builds mobile-first websites for shops, restaurants, clinics, schools and service businesses. Your customers message you on WhatsApp, call you, and find you on Google — without you chasing anyone.</p>
            <p className="hero-actions"><a className="primary-button" href="/#packages">See packages — from NPR 14,999 <ArrowUpRight size={16} /></a><a className="secondary-button" href={WHATSAPP_URL} target="_blank" rel="noreferrer">Message on WhatsApp <ArrowUpRight size={16} /></a></p>
            <p className="hero-note">Based in Kathmandu, Nepal · Websites in 1–3 weeks · 50% advance, 50% on launch</p>
          </div>
          <a className="round-link" href="/about" aria-label="Explore KodeAxis"><ArrowDownRight size={25} /></a>
        </div>
        <div className="hero-meta">
          <span>PACKAGES FROM <b>NPR 14,999</b></span>
          <span>KATHMANDU, NEPAL <span className="nepal-mark">◢</span></span>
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
          <h2>Building Technology. <em>Empowering People. Growing Businesses.</em></h2>
          <div className="about-text">
            <p>KodeAxis is a Nepal-based technology company focused on building digital solutions, providing creative services, and creating opportunities through technology and education.</p>
            <p>We help businesses establish their digital presence, develop useful web applications, improve their brand communication, and adopt modern digital tools.</p>
            <p>Beyond technology services, we believe in sharing knowledge and making practical digital skills accessible to people who want to learn, grow, and build their own opportunities.</p>
            <p>We approach every project with curiosity, practical thinking, and a commitment to creating solutions that serve real needs. We are building KodeAxis step by step, through real projects, continuous learning, and meaningful collaboration.</p>
          </div>
          <div className="about-areas"><span>TECHNOLOGY</span><span>EDUCATION</span><span>BUSINESS</span></div>
          <div className="about-actions">
            <a className="primary-button" href="/services">Explore Our Services <ArrowUpRight size={17} /></a>
            <a className="text-link" href="/contact">Contact Us <ArrowUpRight size={16} /></a>
          </div>
        </div>
        <div className="intro-side">
          <div className="side-number">K<span>/</span>A</div>
          <p>BUILD USEFUL TECHNOLOGY.<br />SHARE KNOWLEDGE.<br />CREATE OPPORTUNITIES<br />FOR GROWTH.</p>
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
  { art: "tech", icon: Code2, name: "KodeAxis Technology", tag: "Building Digital Solutions.", href: "/services#technology",
    text: "Developing digital products and providing technology services that help businesses and individuals solve real-world problems.",
    areas: ["Website Development", "Web Application Development", "UI/UX Design", "Software Solutions", "AI & Business Automation"],
    goal: "Build practical, reliable, and user-friendly digital solutions that make everyday work easier and create new opportunities." },
  { art: "academy", icon: GraduationCap, name: "KodeAxis Academy", tag: "Learning Skills. Building Futures.", href: "/academy",
    text: "Practical education and digital skill development, helping students, beginners, and aspiring professionals prepare for opportunities in the technology industry.",
    areas: ["Web Development Training", "Programming Education", "UI/UX Design Learning", "Digital Skills Development", "Project-Based Learning", "Online Educational Resources"],
    goal: "Make technology education accessible and help learners develop practical skills through structured learning and real-world projects." },
  { art: "biz", icon: Briefcase, name: "KodeAxis Business", tag: "Supporting Businesses. Creating Opportunities.", href: "/services#business",
    text: "Helping entrepreneurs, startups, and organizations develop their ideas, improve their operations, and explore digital business opportunities.",
    areas: ["Digital Business Solutions", "Business Digitalization", "Startup & Product Development", "Digital Marketing Strategy", "AI & Workflow Automation", "Business Growth Support"],
    goal: "Help businesses identify opportunities, adopt useful technologies, and build sustainable digital operations." }
];

const packages = [
  { name: "Starter", price: "NPR 14,999", time: "1–2 weeks", tagline: "For a new business that needs to look real online.",
    items: ["Up to 5 pages", "Mobile-first design", "WhatsApp + call buttons", "Contact form", "Google Maps", "Basic SEO", "30 days support"] },
  { name: "Business", price: "NPR 24,999", time: "2–3 weeks", popular: true, tagline: "For a growing business that wants enquiries, not just a website.",
    items: ["Up to 10 pages", "Editable CMS/blog", "Enquiry form that emails you", "Google Business Profile setup help", "SEO basics", "45 days support"] },
  { name: "Growth / Custom", price: "NPR 44,999", time: "3–5 weeks", tagline: "For online selling, booking, or custom features.",
    items: ["E-commerce or custom features", "Booking or eSewa/Khalti payments", "Dashboards", "Quoted after a short call"] }
];
const howItWorks = [
  ["Message us", "Tell us about your business on WhatsApp. Free, no obligation."],
  ["We plan and quote", "Fixed price before we start. No surprise costs."],
  ["We build", "You see progress and give feedback."],
  ["Launch + support", "Your site goes live, and we stay around for support."]
];

function Packages() {
  return (
    <section className="values section-pad" id="packages">
      <div className="container">
        <div className="section-kicker"><span>WEBSITE PACKAGES</span><i /></div>
        <p className="overline">Clear prices, no surprises</p>
        <h2>Website packages <em>from NPR 14,999.</em></h2>
        <p className="heading-note">Found on Google with basic SEO and Maps setup, enquiries on WhatsApp with one-tap buttons, fast on any phone, and easy for you to update with the Business package.</p>
        <div className="grid3">
          {packages.map(pkg => (
            <article className="value-card package-card" key={pkg.name}>
              {pkg.popular && <span className="status-tag">MOST POPULAR</span>}
              <h3>{pkg.name}</h3>
              <p className="package-price">starting {pkg.price}</p>
              <p><b>{pkg.time}</b> · {pkg.tagline}</p>
              <ul>{pkg.items.map(item => <li key={item}>{item}</li>)}</ul>
              <a className="primary-button" href={WHATSAPP_URL} target="_blank" rel="noreferrer">Message on WhatsApp <ArrowUpRight size={15} /></a>
            </article>
          ))}
        </div>
        <p className="heading-note" style={{ marginTop: 28 }}>Payment: 50% advance to start, 50% on launch. Domain and hosting charged separately at cost — no markup, accounts in your name.</p>
        <p className="overline" style={{ marginTop: 48 }}>How it works</p>
        <div className="why-grid" style={{ marginTop: 20 }}>
          {howItWorks.map(([title, text], i) => (
            <article className="value-card" key={title}><span className="step-number">{String(i + 1).padStart(2, "0")}</span><h3>{title}</h3><p>{text}</p></article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Divisions() {
  return (
    <section className="mission section-pad" id="divisions">
      <div className="container">
        <div className="section-kicker"><span>OUR DIVISIONS</span><i /></div>
        <p className="overline">One connected ecosystem</p>
        <h2>Our three <em>divisions.</em></h2>
        <p className="heading-note">KodeAxis brings together technology, education, and business under one connected ecosystem. Each division has a distinct purpose, but all three share one goal: creating opportunities through technology, knowledge, and innovation. Website services are available now; Academy and Business are planned divisions that we are preparing to launch.</p>
        <div className="dv-grid">
          {divCards.map(({ art, icon: Icon, name, tag, href, text, areas, goal }) => (
            <article className="dv-card" key={name}>
              <div className={`dv-art ${art}`}><Icon size={44} strokeWidth={1.3} /></div>
              <div className="dv-body">
                {name !== "KodeAxis Technology" && <span className="status-tag">COMING SOON · IN PLANNING</span>}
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
          <p>Technology creates solutions. Education develops skills. Business turns ideas into opportunities.</p>
          <p style={{ fontWeight: 500, fontSize: 14, marginTop: 10 }}>Together, these three divisions represent the long-term direction of KodeAxis.</p>
        </div>
      </div>
    </section>
  );
}

const why = [
  [Compass, "Solutions Focused on Your Needs", "Every business and project has different requirements. We take time to understand your goals and challenges before recommending a solution."],
  [Cpu, "Technology with a Purpose", "We use technology to solve practical problems, simplify processes, and create useful digital experiences rather than adding unnecessary complexity."],
  [Palette, "Creative & Modern Approach", "We combine modern design principles, thoughtful development, and creative thinking to build professional digital products."],
  [RefreshCw, "Learning and Continuous Improvement", "We believe improvement never stops. We continuously explore new technologies, develop our skills, and improve the way we work."],
  [MessageSquare, "Clear Communication", "We value transparency, honest discussions, and regular project updates so clients understand the process and progress."],
  [Hourglass, "Long-Term Thinking", "We don't focus only on completing a project. We consider usability, future improvements, and how a solution can continue supporting your goals."],
  [Network, "One Connected Digital Partner", "From website development and digital marketing to education and business technology, our connected service areas allow us to support different stages of digital growth."]
];

function WhyChoose() {
  return (
    <section className="values section-pad" id="why">
      <div className="container">
        <div className="section-kicker"><span>WHY KODEAXIS</span><i /></div>
        <p className="overline">Practical thinking. Meaningful solutions. Better experiences.</p>
        <h2>Why choose <em>KodeAxis?</em></h2>
        <p className="heading-note">Choosing the right technology partner can make a difference in how your ideas develop and how your business grows. We focus on understanding your needs, providing practical solutions, and building digital experiences that create real value.</p>
        <div className="why-grid">
          {why.map(([Icon, title, text]) => (
            <article className="value-card" key={title}><Icon size={24} strokeWidth={1.5} /><h3>{title}</h3><p>{text}</p></article>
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

function Team() {
  return (
    <section className="mission section-pad" id="team">
      <div className="container">
        <div className="section-kicker"><span>TEAM & LEADERSHIP</span><i /></div>
        <p className="overline">Driven by ideas. United by innovation.</p>
        <h2>Our team & <em>leadership.</em></h2>
        <p className="heading-note">KodeAxis is built by people who believe in technology, creativity, continuous learning, and the power of practical ideas. We bring together different skills and perspectives to develop digital solutions, explore new opportunities, and create meaningful work.</p>
        <div className="team-grid">
          <div>
            <div className="founder-photo">{FOUNDER_PHOTO ? <img src={FOUNDER_PHOTO} alt="Anish Basnet, Founder and CEO of KodeAxis" /> : "AB"}</div>
            <p className="founder-role">FOUNDER & CEO</p>
            <p className="founder-name">Anish Basnet</p>
          </div>
          <div className="team-text">
            <p>The founder of KodeAxis, focused on building a technology-driven company that connects digital solutions, education, and business opportunities.</p>
            <p>His direction is centered on innovation, practical problem-solving, continuous learning, and creating technology that delivers real value.</p>
            <h3>Our working philosophy</h3>
            <p>We believe a strong company is built through responsibility, collaboration, and a shared commitment to quality. Our approach focuses on:</p>
            <ul>
              <li>Taking ownership of responsibilities.</li>
              <li>Learning and improving continuously.</li>
              <li>Working collaboratively.</li>
              <li>Solving problems through practical thinking.</li>
              <li>Maintaining transparency and accountability.</li>
            </ul>
            <h3>Growing together</h3>
            <p>KodeAxis is growing step by step. We aim to bring together talented developers, designers, creative professionals, educators, and business-minded individuals who share our vision.</p>
            <p><b>Good ideas start conversations. Great teams turn them into reality.</b></p>
            <a className="primary-button" href="/contact">Work With Us <ArrowUpRight size={17} /></a>
          </div>
        </div>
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
          <p className="heading-note">Website packages start at NPR 14,999. Message us on WhatsApp at {WHATSAPP_DISPLAY} for a fixed quote.</p>
        </div>
        <div className="service-grid">
          {services.map(({ icon: Icon, number, href, title, description, items }) => (
            <a className="service-card" href={href} key={number}>
              <div className="service-top"><span>{number}</span><Icon size={22} strokeWidth={1.5} /></div>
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
                  {project.image && <img src={project.image} alt={`${project.name} website preview`} loading="lazy" />}
                  {!project.image && project.visual === "education" && <div className="edu-art"><span>LEARN<br />WITHOUT<br /><b>LIMITS.</b></span><div className="art-block" /></div>}
                  {!project.image && project.visual === "tiffin" && <div className="tiffin-art"><div className="plate"><span /><span /><span /></div><b>YOUR<br />TIFFIN</b></div>}
                  {!project.image && project.visual === "business" && <div className="business-art"><div className="water-drop">J</div><span>PURE WATER.<br /><b>BETTER LIVING.</b></span></div>}
                </div>
                <span className="art-index">{project.number} / 02</span>
              </div>
              <div className="project-info">
                <div className="project-category">{project.category}</div>
                <h3>{project.name}</h3>
                {project.description.map(t => <p className="project-desc" key={t}>{t}</p>)}
                <p className="project-focus"><b>{project.label.toUpperCase()}</b></p>
                <div className="tag-list">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
                <p className="project-focus"><b>PROJECT FOCUS</b>{project.focus}</p>
              </div>
            </article>
          ))}
        </div>
        <p className="work-disclaimer">Building ideas into digital solutions. From food technology to digital education, our projects reflect our interest in using technology to solve practical problems. Have an idea or project in mind? <a className="text-link" href="/contact">Let's build it together <ArrowUpRight size={14} /></a></p>
      </div>
    </section>
  );
}

function Division({ d }) {
  return (
    <section className={`approach section-pad ${d.alt ? "alt" : ""}`} id={d.id}>
      <div className="container approach-grid">
        <div>
          <div className="section-kicker"><span>{d.kicker}</span><i /></div>
          {["academy", "business", "marketing"].includes(d.id) && <span className="status-tag">COMING SOON · IN PLANNING</span>}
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

const helpWith = ["Website & Application Development", "UI/UX Design", "Digital Marketing", "Graphic & Brand Design", "Technology Training", "Business Solutions", "Partnerships & Collaboration", "General Enquiries"];

function Contact() {
  const [status, setStatus] = useState("idle");
  async function submit(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target).entries());
    if (!FORM_ENDPOINT) {
      const body = Object.entries(data).filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join("\n");
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("KodeAxis enquiry: " + data.service)}&body=${encodeURIComponent(body)}`;
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch(FORM_ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(data) });
      if (!res.ok) throw new Error();
      setStatus("sent"); e.target.reset();
    } catch { setStatus("error"); }
  }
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
            <div className="info-card"><b>WHATSAPP</b><a href={WHATSAPP_URL} target="_blank" rel="noreferrer">{WHATSAPP_DISPLAY}</a></div>
            <div className="info-card"><b>EMAIL</b><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></div>
            <div className="info-card"><b>LOCATION</b><span>Kathmandu, Nepal</span></div>
            <div className="info-card"><b>WORKING HOURS</b><span>Sunday – Friday<br />9:00 AM – 5:00 PM (Nepal Time)</span></div>
            <p className="overline" style={{ marginTop: 26 }}>What can we help you with?</p>
            <ul className="help-list">{helpWith.map(h => <li key={h}>{h}</li>)}</ul>
            {socials.length > 0 && <>
              <p className="overline" style={{ marginTop: 26 }}>Connect with KodeAxis</p>
              <div className="social-row">{socials.map(([n, url]) => <a key={n} href={url} target="_blank" rel="noreferrer">{n.toUpperCase()}</a>)}</div>
            </>}
          </div>
          <form className="enquiry" onSubmit={submit}>
            <h3>Send us a message</h3>
            <p className="form-note">Use the form to tell us about your project.</p>
            <div className="two">
              <label>Full name<input name="name" required /></label>
              <label>Email address<input name="email" type="email" required /></label>
            </div>
            <div className="two">
              <label>Phone number (optional)<input name="phone" type="tel" /></label>
              <label>Company or organization (optional)<input name="company" /></label>
            </div>
            <div className="two">
              <label>Service required<select name="service" required defaultValue="">
                <option value="" disabled>Select a service</option>
                {helpWith.map(h => <option key={h}>{h}</option>)}
              </select></label>
              <label>Project budget (optional)<input name="budget" /></label>
            </div>
            <label>Project details<textarea name="details" required /></label>
            <button className="primary-button" type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending..." : "Send Message"} <ArrowUpRight size={17} /></button>
            {status === "sent" && <p className="form-note">Thank you. Your message has been sent and we'll reply soon.</p>}
            {status === "error" && <p className="form-note">Something went wrong. Please email us at {CONTACT_EMAIL}.</p>}
            {!FORM_ENDPOINT && <p className="form-note">Sending opens your email app with the message ready to send.</p>}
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
  const quick = [["Home", "/"], ["About Us", "/about"], ["Our Services", "/services"], ["Packages", "/#packages"], ["Our Projects", "/projects"], ["FAQ", "/faq"], ["Contact Us", "/contact"]];
  const svc = [["Website Development", "/services/website-development"], ["Web Application Development", "/services/web-application-development"], ["UI/UX Design", "/services/ui-ux-design"], ["Digital Marketing", "/services/digital-marketing"], ["Graphic & Brand Design", "/services#marketing"], ["Education & Training", "/academy"], ["Business Solutions", "/services#business"]];
  return (
    <footer className="ft">
      <div className="container">
        <div className="ft-grid">
          <div className="ft-brand">
            <Logo light />
            <p className="ft-tag">Build. Learn. Grow.</p>
            <p>Building digital solutions, empowering people through education, and helping businesses grow through technology and innovation.</p>
          </div>
          <div>
            <h4>QUICK LINKS</h4>
            <ul>{quick.map(([l, h]) => <li key={l}><a href={h}>{l}</a></li>)}</ul>
          </div>
          <div>
            <h4>OUR SERVICES</h4>
            <ul>{svc.map(([l, h]) => <li key={l}><a href={h}>{l}</a></li>)}</ul>
            <h4 className="sub">OUR PROJECTS</h4>
            <ul>{["Your Tiffin", "Nepal Education Hub"].map(l => <li key={l}><a href="/projects">{l}</a></li>)}</ul>
          </div>
          <div className="ft-contact">
            <h4>CONTACT INFORMATION</h4>
            <p><b>WhatsApp:</b><br /><a href={WHATSAPP_URL} target="_blank" rel="noreferrer">{WHATSAPP_DISPLAY}</a></p>
            <p><b>Email:</b><br /><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p>
            <p><b>Location:</b><br />Kathmandu, Nepal</p>
            <h4 className="sub">FOLLOW US</h4>
            {socials.length ? <div className="ft-social">{socials.map(([n, u]) => <a key={n} href={u} target="_blank" rel="noreferrer">{n.toUpperCase()}</a>)}</div> : <p><a href={WHATSAPP_URL} target="_blank" rel="noreferrer">Message us on WhatsApp</a></p>}
          </div>
        </div>
        <div className="ft-bottom">
          <span>© {new Date().getFullYear()} KodeAxis. All Rights Reserved.</span>
          <span className="ft-tag">Build. Learn. Grow.</span>
          <nav><a href="/privacy">Privacy Policy</a><a href="/terms">Terms &amp; Conditions</a><a href="/cookies">Cookie Policy</a><button className="linklike" onClick={() => window.dispatchEvent(new Event("kodeaxis:cookie-settings"))}>Cookie Preferences</button></nav>
        </div>
      </div>
    </footer>
  );
}

const svcPages = {
  "website-development": ["Website Development", "technology", [0]],
  "web-application-development": ["Web Application Development", "technology", [1]],
  "ui-ux-design": ["UI/UX Design", "technology", [2]],
  "digital-marketing": ["Digital Marketing & Creative Services", "marketing", [0, 1, 2]]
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
        <p><b>{text || "Ready to get your business online?"}</b> Message KodeAxis on WhatsApp and tell us what you sell. We'll reply with a fixed quote.</p>
        <a className="primary-button" href={WHATSAPP_URL} target="_blank" rel="noreferrer">Message on WhatsApp <ArrowUpRight size={17} /></a>
      </div></div>
    </section>
  );
}

function ServicePage({ slug }) {
  const [name, did, idx] = svcPages[slug];
  const d = divisions.find(x => x.id === did);
  const groups = idx.map(i => d.groups[i]);
  const dd = { ...d, id: slug, alt: false, kicker: "SERVICE DETAILS", label: name, title: [name, "with KodeAxis."], intro: groups[0][1], approach: d.approach };
  return <>
    <PageHead kicker="SERVICES" title={name} intro={groups[0][1]}>
      <div className="social-row">{Object.entries(svcPages).filter(([k]) => k !== slug).map(([k, v]) => <a key={k} href={`/services/${k}`}>{v[0].toUpperCase()}</a>)}</div>
    </PageHead>
    <Division d={dd} />
    <CtaBand />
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

const blogCats = [
  ["Technology", "Explore web development, software, artificial intelligence, and emerging technologies.", ["Latest Technology Trends", "Artificial Intelligence", "Software Development", "Web Applications", "Digital Tools"]],
  ["Web Development", "Learn how websites and web applications are designed, developed, and maintained.", ["HTML, CSS & JavaScript", "React & Next.js", "Website Development", "Frontend & Backend", "Programming Tutorials"]],
  ["Digital Marketing", "Understand how businesses can reach customers and grow online.", ["Social Media Marketing", "Meta Advertising", "SEO", "Content Creation", "Digital Branding"]],
  ["Business & Entrepreneurship", "Practical ideas for starting, managing, and growing businesses.", ["Starting a Business in Nepal", "Startup Development", "Business Automation", "Productivity", "Digital Transformation"]],
  ["Education & Career", "Resources for students, learners, and people building careers in technology.", ["Programming for Beginners", "Technology Career Guides", "Learning Resources", "Digital Skills", "Career Development"]]
];
const plannedArticles = ["How to Start a Website for Your Business in Nepal", "Website vs Facebook Page: What Does Your Business Need?", "How AI Is Changing Small Businesses in Nepal", "A Beginner's Guide to Learning Web Development", "How Small Businesses Can Use Digital Marketing", "What Is UI/UX Design and Why Does It Matter?", "How to Start Learning Python from Zero", "Essential Digital Tools for Nepali Entrepreneurs"];

function BlogPage() {
  return <>
    <PageHead kicker="BLOG & INSIGHTS" title="Ideas, Knowledge & Digital Growth" intro="Explore practical insights about technology, web development, digital marketing, business, and education. We believe knowledge should lead to action, so our articles will help individuals, entrepreneurs, students, and businesses understand technology and use it effectively.">
      <p style={{ display: "flex", gap: 22, flexWrap: "wrap", alignItems: "center" }}><a className="primary-button" href="#articles">Explore Articles <ArrowUpRight size={17} /></a><a className="text-link" href="/contact">Contact Us <ArrowUpRight size={16} /></a></p>
    </PageHead>
    <section className="values section-pad">
      <div className="container">
        <p className="overline">Categories</p>
        <h2>What we <em>will write about.</em></h2>
        <div className="grid3">
          {blogCats.map(([t, d, topics]) => (
            <article className="value-card" key={t}><h3>{t}</h3><p>{d}</p><ul>{topics.map(x => <li key={x}>{x}</li>)}</ul></article>
          ))}
        </div>
      </div>
    </section>
    <section className="mission section-pad" id="articles">
      <div className="container">
        <p className="overline">Featured articles</p>
        <h2>Planned <em>articles.</em></h2>
        <p className="heading-note">We are preparing our first articles. We publish practical content based on real experience, so each piece will be written and checked before it goes live. Follow KodeAxis for practical technology insights, tutorials, educational resources, and company updates.</p>
        <ul className="planned-list">{plannedArticles.map(a => <li key={a}><span>{a}</span><span className="status-tag">COMING SOON</span></li>)}</ul>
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
            <a className="primary-button" href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Collaboration with KodeAxis")}`}>Apply / Get in Touch <ArrowUpRight size={17} /></a>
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

async function deliver(e, subject, setStatus, endpoint = FORM_ENDPOINT) {
  e.preventDefault();
  const form = e.target;
  const data = Object.fromEntries(new FormData(form).entries());
  if (data._hp) return;
  delete data._hp;
  if (!endpoint) {
    const body = Object.entries(data).filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join("\n");
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject(data))}&body=${encodeURIComponent(body)}`;
    return;
  }
  setStatus("sending");
  try {
    const res = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(data) });
    if (!res.ok) throw new Error();
    setStatus("sent"); form.reset();
  } catch { setStatus("error"); }
}

function PartnershipForm() {
  const [status, setStatus] = useState("idle");
  return (
    <form className="enquiry" onSubmit={e => deliver(e, d => "KodeAxis partnership enquiry: " + d.category, setStatus)}>
      <h3>Discuss a partnership</h3>
      <div className="two">
        <label>Organization or company name<input name="organization" required /></label>
        <label>Contact person's name<input name="name" required /></label>
      </div>
      <div className="two">
        <label>Email address<input name="email" type="email" required /></label>
        <label>Partnership category<select name="category" required defaultValue=""><option value="" disabled>Select a category</option>{partnerAreas.map(([t]) => <option key={t}>{t}</option>)}</select></label>
      </div>
      <label>Website or portfolio URL (optional)<input name="website" type="url" placeholder="https://" /></label>
      <label>Proposed collaboration details<textarea name="details" required /></label>
      <button className="primary-button" type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending..." : "Discuss a Partnership"} <ArrowUpRight size={17} /></button>
      {status === "sent" && <p className="form-note">Thank you. Your message has been sent and we'll reply soon.</p>}
      {status === "error" && <p className="form-note">Something went wrong. Please email us at {CONTACT_EMAIL}.</p>}
      {!FORM_ENDPOINT && <p className="form-note">Sending opens your email app with the message ready to send.</p>}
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
  const [status, setStatus] = useState("idle");
  return (
    <section className="values section-pad" id="subscribe" style={compact ? { paddingTop: 0 } : undefined}>
      <div className="container">
        {compact && <><p className="overline">Stay connected</p><h2>Ideas, insights & opportunities <em>in your inbox.</em></h2></>}
        <form className="enquiry" style={{ maxWidth: 640, marginTop: compact ? 28 : 0 }} onSubmit={e => deliver(e, () => "Newsletter subscription request", setStatus, NEWSLETTER_ENDPOINT)}>
          <h3>Subscribe to our newsletter</h3>
          <p className="form-note">Get useful information without unnecessary noise.</p>
          <input name="_hp" tabIndex="-1" autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: "-9999px" }} />
          <label>Email address<input name="email" type="email" placeholder="Enter your email" required /></label>
          <button className="primary-button" type="submit" disabled={status === "sending"}>{status === "sending" ? "Subscribing..." : "Subscribe Now"} <ArrowUpRight size={17} /></button>
          {status === "sent" && <p className="form-note">Thank you for subscribing.</p>}
          {status === "error" && <p className="form-note">Something went wrong. Please email us at {CONTACT_EMAIL}.</p>}
          <p className="form-note">By subscribing, you agree to receive email updates from KodeAxis. You can unsubscribe at any time. See our <a href="/privacy">Privacy Policy</a>.</p>
          {!NEWSLETTER_ENDPOINT && <p className="form-note">Subscribing opens your email app with a subscription request ready to send.</p>}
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
  ["Business Resources", "Useful materials for entrepreneurs and small businesses.", ["Business Website Planning Checklist", "Digital Business Starter Guide", "Small Business Digitalization Checklist", "Startup Planning Template", "Business Productivity Guide"]],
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

function Router({ path }) {
  if (path === "/") return <><Hero /><Packages /><Divisions /><Services /><WhyChoose /><CtaBand /></>;
  if (path === "/about") return <><PageHead kicker="ABOUT" title="About KodeAxis" intro="A Nepal-based technology company connecting technology, education and business." /><Intro /><MissionVision /><Values /><Team /><Journey /></>;
  if (path === "/services") return <><PageHead kicker="SERVICES" title="Our Services" intro="Websites for small businesses in Nepal, from NPR 14,999 — plus web applications, UI/UX design, digital marketing and business technology solutions.">
    <div className="social-row">{Object.entries(svcPages).map(([k, v]) => <a key={k} href={`/services/${k}`}>{v[0].toUpperCase()}</a>)}</div></PageHead>
    <Services /><Packages /><Division d={byId("technology")} /><Division d={byId("marketing")} /><Division d={byId("business")} /><Division d={byId("process")} /></>;
  if (path.startsWith("/services/") && svcPages[path.slice(10)]) return <ServicePage slug={path.slice(10)} />;
  if (path === "/academy") return <><PageHead kicker="ACADEMY" title="KodeAxis Academy" intro="Practical, project-based technology education for students, beginners and aspiring professionals. Launching soon." /><Division d={byId("academy")} /><CtaBand text="Interested in learning with us?" /></>;
  if (path === "/projects") return <><PageHead kicker="PROJECTS" title="Our Projects" /><Work /></>;
  if (path === "/testimonials") return <TestimonialsPage />;
  if (path === "/resources") return <ResourcesPage />;
  if (path === "/newsletter") return <NewsletterPage />;
  if (path === "/faq") return <FAQPage />;
  if (path === "/blog") return <BlogPage />;
  if (path === "/careers") return <CareersPage />;
  if (path === "/partnerships") return <PartnershipsPage />;
  if (path === "/contact") return <><PageHead kicker="CONTACT" title="Contact KodeAxis" intro="Tell us about your project, idea or question." /><Contact /></>;
  const legalKey = { "/privacy": "privacy", "/terms": "terms", "/cookies": "cookies" }[path];
  if (legalKey) { const doc = legalDocs[legalKey]; return <><PageHead kicker="LEGAL" title={doc.title} /><LegalBody doc={doc} /></>; }
  return <NotFound />;
}

const CONSENT_KEY = "kodeaxis_cookie_consent";
function readConsent() { try { const v = JSON.parse(localStorage.getItem(CONSENT_KEY)); return v && v.v === 1 ? v : null; } catch { return null; } }
function loadAnalytics() {
  if (!GA_ID || window.__gaLoaded) return;
  window.__gaLoaded = true;
  const sc = document.createElement("script");
  sc.async = true; sc.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(sc);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag("js", new Date()); window.gtag("config", GA_ID);
}

function CookieBanner() {
  const [consent, setConsent] = useState(readConsent);
  const [open, setOpen] = useState(!readConsent());
  const [custom, setCustom] = useState(false);
  const [draft, setDraft] = useState({ functional: false, analytics: false, marketing: false });
  useEffect(() => {
    const h = () => { setDraft({ functional: false, analytics: false, marketing: false, ...(consent || {}) }); setCustom(true); setOpen(true); };
    window.addEventListener("kodeaxis:cookie-settings", h);
    return () => window.removeEventListener("kodeaxis:cookie-settings", h);
  }, [consent]);
  useEffect(() => { if (consent && consent.analytics) loadAnalytics(); }, [consent]);
  function choose(c) {
    const v = { essential: true, functional: !!c.functional, analytics: !!c.analytics, marketing: !!c.marketing, v: 1 };
    try { localStorage.setItem(CONSENT_KEY, JSON.stringify(v)); } catch {}
    if (GA_ID && !v.analytics) window[`ga-disable-${GA_ID}`] = true;
    setConsent(v); setOpen(false); setCustom(false);
  }
  if (!open) return null;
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

function App() {
  const path = (window.location.pathname.replace(/\/+$/, "") || "/");
  useEffect(() => {
    const r = routes.find(x => x.path === path);
    if (r) document.title = r.title;
    if (window.location.hash) setTimeout(() => document.getElementById(window.location.hash.slice(1))?.scrollIntoView(), 50);
  }, [path]);
  return <><Header /><main><Router path={path} /></main><Footer /><CookieBanner /></>;
}

createRoot(document.getElementById("root")).render(<React.StrictMode><App /></React.StrictMode>);

"use client";

import React, { useEffect, useSyncExternalStore } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import {
  ArrowRight, ArrowUpRight, Menu, X, Sun, Moon,
  Code2, Globe2, Smartphone, Layers3, BrainCircuit,
  Workflow, Cloud, ShieldCheck,
  GitBranch, MessageCircle, Mail,
  ChevronDown
} from "lucide-react";

const whatsapp = "https://wa.me/918248941687?text=Hello%20Mambatti%20Technologies%2C%20I%20would%20like%20to%20discuss%20a%20software%20development%20project.";

const services = [
  { icon: Globe2, number: "01", title: "Web Development", text: "High-performance websites and digital experiences designed around your business goals.", tags: ["Next.js", "React", "TypeScript"] },
  { icon: Code2, number: "02", title: "Custom Software", text: "Purpose-built software that simplifies complex workflows and supports business growth.", tags: ["Java", "Spring Boot", "Node.js"] },
  { icon: Smartphone, number: "03", title: "Mobile Applications", text: "Intuitive mobile experiences that connect your customers, teams and services.", tags: ["Cross-platform", "API", "UX"] },
  { icon: Layers3, number: "04", title: "SaaS Development", text: "Scalable subscription-based products built for reliability and long-term evolution.", tags: ["Multi-tenant", "Cloud", "Security"] },
  { icon: BrainCircuit, number: "05", title: "AI-powered Software", text: "Practical intelligent features that help businesses make better use of their data.", tags: ["AI integration", "Python", "Automation"] },
  { icon: Workflow, number: "06", title: "Business Automation", text: "Connected systems and streamlined processes that reduce repetitive work.", tags: ["Integrations", "APIs", "Workflows"] }
];

const capabilities = [
  { icon: Code2, title: "Product engineering", text: "Thoughtful architecture and maintainable application development." },
  { icon: GitBranch, title: "System integration", text: "Reliable connections between platforms, services and business systems." },
  { icon: Cloud, title: "Cloud deployment", text: "Deployment foundations designed for performance and scalability." },
  { icon: ShieldCheck, title: "Quality & security", text: "Testing, secure development practices and dependable delivery." }
];

const technologies = ["React", "Next.js", "TypeScript", "Java", "Spring Boot", "Node.js", "Python", "PostgreSQL", "MongoDB", "REST APIs", "AWS", "Docker"];

const products = [
  { number: "01", title: "Business Operations", type: "SaaS concept", text: "A unified workspace concept for organising everyday business operations and workflows." },
  { number: "02", title: "Customer Relationships", type: "SaaS concept", text: "A connected customer management concept focused on communication and visibility." },
  { number: "03", title: "Intelligent Analytics", type: "Innovation concept", text: "An exploration of practical AI-assisted insights for business decision-making." }
];

const process = [
  { number: "01", title: "Discover", text: "Understand your business, users, challenges and desired outcomes." },
  { number: "02", title: "Define", text: "Shape the requirements, solution architecture and delivery roadmap." },
  { number: "03", title: "Develop", text: "Build, integrate and test the solution through focused engineering." },
  { number: "04", title: "Deliver", text: "Launch, monitor and continuously improve your digital product." }
];

const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: "easeOut" as const } }
};

function getThemeSnapshot() {
  const saved = localStorage.getItem("mambatti-theme");
  return saved === "light" || saved === "dark" ? saved : "dark";
}

function getServerThemeSnapshot() {
  return "dark";
}

function subscribeToTheme(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("mambatti-theme-change", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("mambatti-theme-change", callback);
  };
}

export default function Home() {
  const theme = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getServerThemeSnapshot
  );
  const [menuOpen, setMenuOpen] = React.useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    localStorage.setItem("mambatti-theme", next);
    document.documentElement.dataset.theme = next;
    window.dispatchEvent(new Event("mambatti-theme-change"));
  }

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <header className="site-header">
        <div className="nav-shell">
          <a href="#home" className="brand" onClick={closeMenu}>
            <span className="brand-mark">
              <Image src="/images/mambatti-logo.png" alt="" width={42} height={42} onError={(e) => { e.currentTarget.style.display = "none"; }} />
              <span className="brand-fallback">M</span>
            </span>
            <span className="brand-copy">
              <strong>MAMBATTI</strong>
              <small>TECHNOLOGIES</small>
            </span>
          </a>

          <nav className={menuOpen ? "nav-links open" : "nav-links"}>
            <a href="#about" onClick={closeMenu}>About</a>
            <a href="#services" onClick={closeMenu}>Services</a>
            <a href="#products" onClick={closeMenu}>Products</a>
            <a href="#technology" onClick={closeMenu}>Technology</a>
            <a href="#contact" onClick={closeMenu}>Contact</a>
            <button className="theme-toggle mobile-theme" onClick={toggleTheme} aria-label="Switch colour theme">
              {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
              <span>{theme === "dark" ? "Light mode" : "Dark mode"}</span>
            </button>
          </nav>

          <div className="nav-actions">
            <button className="theme-toggle desktop-theme" onClick={toggleTheme} aria-label="Switch colour theme" title="Switch theme">
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <a href="#contact" className="nav-cta">Let&apos;s Talk <ArrowUpRight size={16} /></a>
            <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"}>
              {menuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>

      <section className="hero" id="home">
        <div className="hero-image" />
        <div className="hero-grid" />
        <div className="hero-content">
          <motion.div initial="hidden" animate="visible" variants={reveal}>
            <div className="eyebrow"><span className="status-dot" /> INDEPENDENT SOFTWARE & TECHNOLOGY COMPANY</div>
            <h1>Turning Business Challenges Into <span>Technology Opportunities.</span></h1>
            <p className="hero-description">We discover real business problems, develop intelligent software solutions and deliver scalable digital products that help businesses grow.</p>
            <div className="hero-actions">
              <a href="#contact" className="button-primary">Discuss Your Project <ArrowUpRight size={18} /></a>
              <a href="#services" className="button-ghost">Explore Our Services <ArrowRight size={17} /></a>
            </div>
            <div className="hero-footnote"><span /> DISCOVER. DEVELOP. DELIVER.</div>
          </motion.div>
        </div>
        <a href="#about" className="scroll-indicator"><span /> SCROLL TO EXPLORE <ChevronDown size={15} /></a>
        <div className="hero-index">01 / 10</div>
      </section>

      <section className="intro-section section-pad" id="about">
        <motion.div className="section-grid" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={reveal}>
          <div>
            <div className="eyebrow section-eyebrow">01 — WHO WE ARE</div>
            <h2>Beyond code.<br /><span>We build digital capabilities.</span></h2>
          </div>
          <div className="intro-copy">
            <p className="lead">A technology company built around clarity, engineering and digital innovation.</p>
            <p>Mambatti Technologies partners with businesses to turn ideas and operational challenges into practical software solutions. We believe great technology begins with understanding the people and problems behind it.</p>
            <p>Our approach brings together thoughtful design, reliable engineering and a commitment to building digital products that can evolve with your business.</p>
            <a href="#contact" className="text-link">Get to know our approach <ArrowUpRight size={17} /></a>
          </div>
        </motion.div>
        <div className="intro-bottom">
          <span>CLARITY IN THINKING</span><i /><span>PRECISION IN ENGINEERING</span><i /><span>CONFIDENCE IN DELIVERY</span>
        </div>
      </section>

      <section className="services-section section-pad" id="services">
        <div className="section-heading">
          <div><div className="eyebrow section-eyebrow">02 — WHAT WE DO</div><h2>Software engineering<br /><span>for real business needs.</span></h2></div>
          <p>From an initial idea to a production-ready platform, we create software that solves meaningful problems.</p>
        </div>
        <div className="service-grid">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.article className="service-card" key={service.number} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15 }} variants={reveal} transition={{ delay: i * 0.06 }}>
                <div className="card-top"><span>{service.number}</span><Icon size={23} strokeWidth={1.5} /></div>
                <h3>{service.title}</h3><p>{service.text}</p>
                <div className="tag-list">{service.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
                <a href="#contact" aria-label={`Enquire about ${service.title}`} className="card-arrow"><ArrowUpRight size={19} /></a>
              </motion.article>
            );
          })}
        </div>
      </section>

      <section className="products-section section-pad" id="products">
        <div className="section-heading">
          <div><div className="eyebrow section-eyebrow">03 — PRODUCT INNOVATION</div><h2>Ideas shaped into<br /><span>scalable products.</span></h2></div>
          <p>We explore software product opportunities around recurring business challenges. These are concepts under exploration, not launched products.</p>
        </div>
        <div className="product-grid">
          {products.map((product, i) => (
            <motion.article className="product-card" key={product.number} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal} transition={{ delay: i * 0.08 }}>
              <div className="product-art"><span className="product-orbit orbit-one" /><span className="product-orbit orbit-two" /><span className="product-number">{product.number}</span><Layers3 size={38} strokeWidth={1} /></div>
              <div className="product-type">{product.type}</div><h3>{product.title}</h3><p>{product.text}</p>
              <span className="concept-label">CONCEPT / EXPLORATION</span>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="capabilities-section section-pad">
        <div className="section-heading">
          <div><div className="eyebrow section-eyebrow">04 — ENGINEERING CAPABILITIES</div><h2>From first conversation<br /><span>to production.</span></h2></div>
          <p>Good software is more than code. It requires strong foundations, reliable integrations and thoughtful delivery.</p>
        </div>
        <div className="capability-grid">
          {capabilities.map((item, i) => {
            const Icon = item.icon;
            return <motion.div className="capability-item" key={item.title} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal} transition={{ delay: i * 0.08 }}>
              <div className="capability-icon"><Icon size={22} /></div><div><h3>{item.title}</h3><p>{item.text}</p></div><ArrowUpRight className="capability-arrow" size={18} />
            </motion.div>;
          })}
        </div>
      </section>

      <section className="technology-section section-pad" id="technology">
        <div className="technology-layout">
          <div><div className="eyebrow section-eyebrow">05 — TECHNOLOGY ECOSYSTEM</div><h2>Modern technologies.<br /><span>Practical engineering.</span></h2><p>We select tools based on the problem, product requirements and long-term maintainability — not trends alone.</p></div>
          <div className="technology-cloud">{technologies.map((tech, i) => <motion.span key={tech} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.035 }}>{tech}</motion.span>)}</div>
        </div>
      </section>

      <section className="process-section section-pad">
        <div className="section-heading">
          <div><div className="eyebrow section-eyebrow">06 — HOW WE WORK</div><h2>A clear path from<br /><span>idea to impact.</span></h2></div>
          <p>A collaborative process keeps every stage focused, transparent and connected to the business outcome.</p>
        </div>
        <div className="process-grid">
          {process.map((item, i) => <motion.article className="process-item" key={item.number} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={reveal} transition={{ delay: i * 0.1 }}>
            <span className="process-number">{item.number}</span><div className="process-line" /><h3>{item.title}</h3><p>{item.text}</p>
          </motion.article>)}
        </div>
      </section>

      <section className="contact-section section-pad" id="contact">
        <div className="contact-panel">
          <div className="contact-glow" />
          <div className="eyebrow">07 — START A CONVERSATION</div>
          <h2>Have a business challenge?<br /><span>Let&apos;s discuss it.</span></h2>
          <p>Tell us about your business, software idea or digital project. Let&apos;s explore what we can build together.</p>
          <div className="contact-actions">
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="button-primary"><MessageCircle size={18} /> Chat on WhatsApp <ArrowUpRight size={17} /></a>
            <a href="mailto:mambatti.info@gmail.com" className="button-ghost"><Mail size={18} /> Send an Email</a>
          </div>
          <div className="contact-details"><span><Mail size={15} /> mambatti.info@gmail.com</span><span><MessageCircle size={15} /> +91 82489 41687</span></div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-main">
          <a href="#home" className="brand footer-brand"><span className="brand-mark"><Image src="/images/mambatti-logo.png" alt="" width={42} height={42} onError={(e) => { e.currentTarget.style.display = "none"; }} /><span className="brand-fallback">M</span></span><span className="brand-copy"><strong>MAMBATTI</strong><small>TECHNOLOGIES</small></span></a>
          <p>Discover. Develop. Deliver.<br />Building technology with purpose.</p>
          <div className="footer-links"><a href="#about">About</a><a href="#services">Services</a><a href="#products">Products</a><a href="#technology">Technology</a><a href="#contact">Contact</a></div>
        </div>
        <div className="footer-bottom"><span>© 2026 Mambatti Technologies. All rights reserved.</span><span>DISCOVER. DEVELOP. DELIVER.</span><a href={whatsapp} target="_blank" rel="noopener noreferrer">Connect with us <ArrowUpRight size={14} /></a></div>
      </footer>

      <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="whatsapp-float" aria-label="Chat with Mambatti Technologies on WhatsApp"><MessageCircle size={23} /><span>Let&apos;s talk</span></a>
    </main>
  );
}



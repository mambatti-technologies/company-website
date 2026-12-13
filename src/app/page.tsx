"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useInView,
} from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Menu,
  X,
  Code2,
  Globe,
  Smartphone,
  BrainCircuit,
  Workflow,
  Layers3,
  Cloud,
  Database,
  ShieldCheck,
  Sparkles,
  Rocket,
  ChevronDown,
  CheckCircle2,
  Monitor,
  Lightbulb,
  Send,
} from "lucide-react";
import { useRef } from "react";

const services = [
  {
    number: "01",
    icon: Globe,
    title: "Website Development",
    description:
      "High-performance, responsive websites that establish your brand, communicate your value and convert visitors into customers.",
    tags: ["Corporate Websites", "Landing Pages", "E-commerce"],
  },
  {
    number: "02",
    icon: Code2,
    title: "Custom Software",
    description:
      "Purpose-built software designed around your business workflows, operational challenges and long-term goals.",
    tags: ["Business Software", "Enterprise Systems", "Portals"],
  },
  {
    number: "03",
    icon: Layers3,
    title: "Web Applications",
    description:
      "Scalable and intuitive web applications that simplify complex processes and deliver exceptional user experiences.",
    tags: ["SaaS Platforms", "Dashboards", "Management Systems"],
  },
  {
    number: "04",
    icon: Smartphone,
    title: "Mobile Applications",
    description:
      "Modern mobile experiences that connect your customers and teams with your services from anywhere.",
    tags: ["Android", "iOS", "Cross-platform"],
  },
  {
    number: "05",
    icon: BrainCircuit,
    title: "AI-Powered Solutions",
    description:
      "Intelligent software features that help automate repetitive tasks, process information and support better decisions.",
    tags: ["AI Integration", "Document Intelligence", "Automation"],
  },
  {
    number: "06",
    icon: Workflow,
    title: "Business Automation",
    description:
      "Connect systems, streamline workflows and reduce manual effort through practical software automation.",
    tags: ["Workflow Automation", "API Integration", "System Integration"],
  },
];

const products = [
  {
    number: "01",
    category: "Business Management",
    title: "Intelligent Business Platforms",
    description:
      "Connected software platforms designed to help businesses manage operations, people, information and workflows.",
    status: "Product exploration",
  },
  {
    number: "02",
    category: "Industry SaaS",
    title: "Industry-Specific SaaS",
    description:
      "Focused subscription software built around real operational problems in specific industries.",
    status: "Concept development",
  },
  {
    number: "03",
    category: "AI Software",
    title: "AI Business Applications",
    description:
      "Practical AI-powered applications that make everyday business processes smarter and more efficient.",
    status: "Product exploration",
  },
];

const capabilities = [
  { icon: Monitor, title: "Frontend Engineering", detail: "React · Next.js · TypeScript" },
  { icon: Database, title: "Backend Engineering", detail: "Java · Spring Boot · Node.js" },
  { icon: Cloud, title: "Cloud & Infrastructure", detail: "Cloud deployment · DevOps" },
  { icon: ShieldCheck, title: "Security & Reliability", detail: "Secure architecture · Testing" },
];

const process = [
  ["01", "Discover", "Understand your business, identify the actual problem and define the right opportunity."],
  ["02", "Define", "Plan the solution, features, architecture, timeline and delivery milestones."],
  ["03", "Develop", "Design, engineer and test the software with continuous feedback."],
  ["04", "Deliver", "Launch, monitor and improve your solution as your business grows."],
];

function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef(null);
  const visible = useInView(ref, { once: true, amount: 0.15 });

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 45 }}
      animate={visible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const heroRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "28%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.15]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main className="overflow-hidden bg-[#07111f] text-[#f5f8fc]">

      {/* NAVIGATION */}
      <header className="fixed top-0 z-50 w-full border-b border-white/[0.08] bg-[#07111f]/75 backdrop-blur-2xl">
        <div className="mx-auto flex h-[82px] max-w-[1440px] items-center justify-between px-6 lg:px-12">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/images/mambatti-logo.png"
              alt="Mambatti Technologies"
              width={52}
              height={52}
              className="h-12 w-12 object-contain"
              priority
            />
            <div>
              <p className="text-lg font-bold tracking-[0.18em]">MAMBATTI</p>
              <p className="text-[9px] tracking-[0.38em] text-blue-300">TECHNOLOGIES</p>
            </div>
          </Link>

          <nav className="hidden items-center gap-9 text-[13px] text-slate-300 lg:flex">
            {[
              ["About", "#about"],
              ["Services", "#services"],
              ["Products", "#products"],
              ["Projects", "#projects"],
              ["Technology", "#technology"],
            ].map(([label, href]) => (
              <a key={label} href={href} className="transition hover:text-blue-400">
                {label}
              </a>
            ))}
          </nav>

          <a
            href="#contact"
            className="hidden items-center gap-2 rounded-full border border-blue-400/50 bg-blue-500/10 px-5 py-3 text-xs font-semibold transition hover:bg-blue-500 hover:shadow-[0_0_30px_#168bff55] lg:flex"
          >
            Start a Project <ArrowUpRight size={15} />
          </a>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-white lg:hidden"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {menuOpen && (
          <div className="border-t border-white/10 bg-[#07111f] px-6 py-6 lg:hidden">
            {[
              ["About", "#about"],
              ["Services", "#services"],
              ["Products", "#products"],
              ["Projects", "#projects"],
              ["Technology", "#technology"],
              ["Contact", "#contact"],
            ].map(([label, href]) => (
              <a
                key={label}
                href={href}
                onClick={closeMenu}
                className="block border-b border-white/10 py-4 text-sm text-slate-200"
              >
                {label}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* HERO */}
      <section ref={heroRef} className="hero-section relative flex min-h-[850px] items-center overflow-hidden">
        <motion.div style={{ y: heroY }} className="absolute inset-0">
          <div
            className="absolute inset-0 scale-110 bg-cover bg-center"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=2400&q=90')",
            }}
          />
        </motion.div>

        <div className="absolute inset-0 bg-gradient-to-r from-[#07111f] via-[#07111f]/85 to-[#07111f]/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#07111f] via-transparent to-[#07111f]/40" />
        <div className="absolute inset-0 opacity-30" style={{ background: "radial-gradient(circle at 75% 45%, #168bff55, transparent 35%)" }} />

        <motion.div style={{ opacity: heroOpacity }} className="relative z-10 mx-auto w-full max-w-[1440px] px-6 pb-20 pt-40 lg:px-16">
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9 }}
              className="mb-8 inline-flex items-center gap-3 rounded-full border border-blue-300/30 bg-blue-400/10 px-5 py-2.5 backdrop-blur-xl"
            >
              <Sparkles size={15} className="text-blue-300" />
              <span className="text-[10px] font-semibold tracking-[0.25em] text-blue-200">
                SOFTWARE · DIGITAL INNOVATION · TECHNOLOGY
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 45 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.15 }}
              className="text-5xl font-semibold leading-[1.12] tracking-tight sm:text-6xl lg:text-[88px]"
            >
              Turning Business
              <br />
              Challenges Into
              <br />
              <span className="bg-gradient-to-r from-[#f5f8fc] via-[#8bc9ff] to-[#168bff] bg-clip-text text-transparent">
                Technology Opportunities.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.35 }}
              className="mt-8 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg"
            >
              We discover business challenges, develop intelligent software
              solutions and deliver digital experiences that help businesses
              operate better, innovate faster and grow confidently.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="mt-11 flex flex-wrap gap-4"
            >
              <a
                href="#contact"
                className="group flex items-center gap-3 rounded-full bg-blue-500 px-8 py-4 text-sm font-semibold shadow-[0_0_35px_#168bff55] transition hover:-translate-y-1 hover:bg-blue-400"
              >
                Discuss Your Project
                <ArrowRight size={17} className="transition group-hover:translate-x-1" />
              </a>
              <a
                href="#services"
                className="flex items-center gap-3 rounded-full border border-white/25 bg-white/[0.07] px-8 py-4 text-sm backdrop-blur-xl transition hover:-translate-y-1 hover:border-blue-400/70"
              >
                Explore Our Services
                <ArrowUpRight size={17} />
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.1 }}
              className="mt-20 flex items-center gap-3 text-[10px] tracking-[0.3em] text-slate-400"
            >
              <span className="h-px w-12 bg-blue-400" />
              DISCOVER. DEVELOP. DELIVER.
            </motion.div>
          </div>
        </motion.div>

        <div className="absolute bottom-10 right-10 hidden items-center gap-3 text-xs text-slate-400 lg:flex">
          <span>SCROLL TO EXPLORE</span>
          <ChevronDown className="text-blue-400" size={17} />
        </div>
      </section>

      {/* INTRODUCTION */}
      <section id="about" className="relative scroll-mt-24 px-6 py-28 lg:px-16 lg:py-36">
        <div className="mx-auto grid max-w-[1280px] gap-16 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <p className="mb-5 text-xs font-semibold tracking-[0.3em] text-blue-400">01 / WHO WE ARE</p>
            <h2 className="text-4xl font-semibold leading-tight sm:text-5xl">
              Technology should solve
              <span className="text-blue-400"> real problems.</span>
            </h2>
            <p className="mt-7 text-base leading-8 text-slate-400">
              Mambatti Technologies is a software development and digital
              innovation company focused on building useful technology for
              modern businesses.
            </p>
            <p className="mt-5 text-base leading-8 text-slate-400">
              From professional websites and custom applications to scalable
              SaaS platforms and AI-powered solutions, we turn ideas and
              business requirements into practical digital products.
            </p>
            <a href="#contact" className="mt-9 inline-flex items-center gap-3 text-sm font-semibold text-blue-400 transition hover:gap-5">
              Let&apos;s build something meaningful <ArrowRight size={17} />
            </a>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="relative rounded-[30px] border border-white/10 bg-gradient-to-br from-[#142c49] to-[#0a1729] p-8 shadow-2xl sm:p-12">
              <div className="absolute right-0 top-0 h-48 w-48 rounded-full bg-blue-500/20 blur-[90px]" />
              <div className="relative grid grid-cols-2 gap-4">
                {([
                  [Code2, "Software", "Purpose-built digital solutions"],
                  [Globe, "Websites", "Digital brand experiences"],
                  [BrainCircuit, "AI Solutions", "Intelligent applications"],
                  [Rocket, "Products", "Scalable SaaS platforms"],
                ] as [typeof Code2, string, string][]).map(([Icon, title, detail]) => (
                  <div key={title} className="rounded-2xl border border-white/10 bg-white/[0.045] p-6 transition duration-500 hover:-translate-y-2 hover:border-blue-400/50 hover:bg-blue-400/10">
                    <Icon size={26} className="mb-6 text-blue-400" />
                    <h3 className="text-lg font-semibold">{title}</h3>
                    <p className="mt-2 text-xs leading-6 text-slate-400">{detail}</p>
                  </div>
                ))}
              </div>
              <p className="relative mt-8 text-center text-xs tracking-[0.22em] text-slate-400">
                IDEAS INTO DIGITAL EXPERIENCES
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="scroll-mt-24 bg-[#0a1728] px-6 py-28 lg:px-16 lg:py-36">
        <div className="mx-auto max-w-[1280px]">
          <Reveal>
            <p className="mb-5 text-xs font-semibold tracking-[0.3em] text-blue-400">02 / WHAT WE DO</p>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <h2 className="max-w-2xl text-4xl font-semibold leading-tight sm:text-5xl">
                Software solutions
                <span className="text-blue-400"> built around you.</span>
              </h2>
              <p className="max-w-md text-sm leading-7 text-slate-400">
                From the first concept to the final product, we create digital
                solutions designed to meet real business requirements.
              </p>
            </div>
          </Reveal>

          <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => {
              const Icon = service.icon;
              return (
                <Reveal key={service.number} delay={i * 0.07}>
                  <div className="group h-full rounded-3xl border border-white/[0.09] bg-white/[0.025] p-8 transition-all duration-500 hover:-translate-y-2 hover:border-blue-400/40 hover:bg-blue-400/[0.07] hover:shadow-[0_20px_60px_#00000044]">
                    <div className="flex items-center justify-between">
                      <div className="rounded-xl border border-blue-400/20 bg-blue-400/10 p-3 text-blue-400 transition group-hover:bg-blue-500 group-hover:text-white">
                        <Icon size={25} />
                      </div>
                      <span className="text-sm text-slate-600">{service.number}</span>
                    </div>
                    <h3 className="mt-9 text-xl font-semibold">{service.title}</h3>
                    <p className="mt-4 min-h-[100px] text-sm leading-7 text-slate-400">{service.description}</p>
                    <div className="mt-7 flex flex-wrap gap-2">
                      {service.tags.map((tag) => (
                        <span key={tag} className="rounded-full border border-white/10 px-3 py-1.5 text-[10px] text-slate-400">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5 text-xs text-blue-400">
                      <span>Explore service</span>
                      <ArrowUpRight size={17} className="transition group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section id="products" className="scroll-mt-24 px-6 py-28 lg:px-16 lg:py-36">
        <div className="mx-auto max-w-[1280px]">
          <Reveal>
            <p className="mb-5 text-xs font-semibold tracking-[0.3em] text-blue-400">03 / OUR PRODUCTS</p>
            <h2 className="max-w-3xl text-4xl font-semibold leading-tight sm:text-5xl">
              Building products for
              <span className="text-blue-400"> tomorrow&apos;s businesses.</span>
            </h2>
            <p className="mt-6 max-w-2xl text-sm leading-8 text-slate-400">
              We are exploring focused software products and subscription
              platforms that address specific business challenges and create
              long-term value.
            </p>
          </Reveal>

          <div className="mt-16 grid gap-6 lg:grid-cols-3">
            {products.map((product, i) => (
              <Reveal key={product.number} delay={i * 0.12}>
                <div className="group relative h-full overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#142c49] to-[#0b1728] p-8 transition duration-500 hover:-translate-y-2 hover:border-blue-400/50">
                  <div className="absolute -right-16 -top-16 h-52 w-52 rounded-full bg-blue-500/10 blur-[60px] transition group-hover:bg-blue-500/25" />
                  <div className="relative">
                    <div className="flex items-center justify-between">
                      <span className="text-xs tracking-widest text-blue-400">{product.number} / PRODUCT IDEAS</span>
                      <Rocket size={21} className="text-blue-400" />
                    </div>
                    <p className="mt-12 text-[10px] uppercase tracking-[0.25em] text-slate-400">{product.category}</p>
                    <h3 className="mt-4 text-2xl font-semibold">{product.title}</h3>
                    <p className="mt-5 min-h-[105px] text-sm leading-7 text-slate-400">{product.description}</p>
                    <div className="mt-9 border-t border-white/10 pt-6">
                      <span className="inline-flex rounded-full border border-blue-400/30 bg-blue-400/10 px-4 py-2 text-[10px] text-blue-300">
                        {product.status}
                      </span>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-6 text-xs text-slate-500">
            Product concepts shown for direction; availability and launch details will be announced when confirmed.
          </p>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="scroll-mt-24 bg-[#0a1728] px-6 py-28 lg:px-16 lg:py-36">
        <div className="mx-auto max-w-[1280px]">
          <Reveal>
            <p className="mb-5 text-xs font-semibold tracking-[0.3em] text-blue-400">04 / PROJECT CAPABILITIES</p>
            <h2 className="max-w-3xl text-4xl font-semibold leading-tight sm:text-5xl">
              From ideas to
              <span className="text-blue-400"> real-world software.</span>
            </h2>
            <p className="mt-6 max-w-2xl text-sm leading-8 text-slate-400">
              Every business is different. We work with clients to understand
              their requirements and build the right digital solution.
            </p>
          </Reveal>

          <div className="mt-16 grid gap-6 md:grid-cols-2">
            {[
              {
                icon: Monitor,
                title: "Corporate Digital Experiences",
                description: "Professional websites, company portals, customer-facing platforms and digital brand experiences.",
                tags: "Websites · CMS · Responsive UI",
              },
              {
                icon: Layers3,
                title: "Business Management Systems",
                description: "Custom platforms for managing operations, users, workflows, records and business information.",
                tags: "ERP · CRM · Management Software",
              },
              {
                icon: BrainCircuit,
                title: "Intelligent Applications",
                description: "Software applications that integrate AI capabilities into practical business workflows.",
                tags: "AI · Automation · Intelligence",
              },
              {
                icon: Cloud,
                title: "Scalable Digital Platforms",
                description: "Modern cloud-ready applications designed for reliability, integration and future growth.",
                tags: "SaaS · APIs · Cloud Applications",
              },
            ].map((project, i) => {
              const Icon = project.icon;
              return (
                <Reveal key={project.title} delay={i * 0.1}>
                  <div className="group flex h-full flex-col justify-between rounded-3xl border border-white/10 bg-[#0d1d32] p-8 transition duration-500 hover:border-blue-400/50 hover:bg-[#102540] sm:p-10">
                    <div>
                      <div className="flex items-center justify-between">
                        <Icon size={30} className="text-blue-400" />
                        <ArrowUpRight size={20} className="text-slate-500 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-blue-400" />
                      </div>
                      <h3 className="mt-10 text-2xl font-semibold">{project.title}</h3>
                      <p className="mt-4 max-w-lg text-sm leading-7 text-slate-400">{project.description}</p>
                    </div>
                    <p className="mt-9 border-t border-white/10 pt-6 text-xs tracking-wide text-blue-300">{project.tags}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
          <p className="mt-6 text-xs text-slate-500">
            These are project capabilities, not claims of completed client engagements.
          </p>
        </div>
      </section>

      {/* TECHNOLOGY */}
      <section id="technology" className="scroll-mt-24 px-6 py-28 lg:px-16 lg:py-36">
        <div className="mx-auto max-w-[1280px]">
          <div className="grid gap-14 lg:grid-cols-2 lg:items-center">
            <Reveal>
              <p className="mb-5 text-xs font-semibold tracking-[0.3em] text-blue-400">05 / OUR TECHNOLOGY</p>
              <h2 className="text-4xl font-semibold leading-tight sm:text-5xl">
                Built with modern
                <span className="text-blue-400"> technology.</span>
              </h2>
              <p className="mt-7 text-sm leading-8 text-slate-400">
                We select technologies based on the needs of each project,
                prioritising performance, maintainability, security and
                scalability rather than following trends blindly.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                {["Modern Architecture", "Clean Code", "Responsive Design", "Secure Development"].map((item) => (
                  <span key={item} className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-3 text-xs text-slate-300">
                    <CheckCircle2 size={14} className="text-blue-400" /> {item}
                  </span>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="space-y-4">
                {capabilities.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.title} className="flex items-center gap-5 rounded-2xl border border-white/10 bg-white/[0.035] p-6 transition hover:border-blue-400/40 hover:bg-blue-400/[0.06]">
                      <div className="rounded-xl bg-blue-500/10 p-4 text-blue-400"><Icon size={24} /></div>
                      <div>
                        <h3 className="text-sm font-semibold">{item.title}</h3>
                        <p className="mt-2 text-xs text-slate-400">{item.detail}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="bg-[#0a1728] px-6 py-28 lg:px-16 lg:py-36">
        <div className="mx-auto max-w-[1280px]">
          <Reveal>
            <p className="mb-5 text-xs font-semibold tracking-[0.3em] text-blue-400">06 / HOW WE WORK</p>
            <h2 className="text-4xl font-semibold sm:text-5xl">A clear path from idea to delivery.</h2>
          </Reveal>
          <div className="mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            {process.map(([number, title, description], i) => (
              <Reveal key={number} delay={i * 0.12}>
                <div className="relative border-t border-blue-400/40 pt-8">
                  <span className="text-5xl font-light text-blue-400/50">{number}</span>
                  <h3 className="mt-7 text-xl font-semibold">{title}</h3>
                  <p className="mt-4 text-sm leading-7 text-slate-400">{description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="contact" className="relative scroll-mt-24 overflow-hidden px-6 py-32 lg:px-16 lg:py-40">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_#168bff30,_transparent_65%)]" />
        <Reveal className="relative mx-auto max-w-4xl text-center">
          <div className="mx-auto mb-8 flex h-16 w-16 items-center justify-center rounded-2xl border border-blue-400/30 bg-blue-400/10 text-blue-400">
            <Lightbulb size={30} />
          </div>
          <p className="text-xs font-semibold tracking-[0.3em] text-blue-400">LET&apos;S CREATE SOMETHING GREAT</p>
          <h2 className="mt-7 text-4xl font-semibold leading-tight sm:text-6xl">
            Have an idea?
            <br />
            <span className="text-blue-400">Let&apos;s make it happen.</span>
          </h2>
          <p className="mx-auto mt-7 max-w-xl text-sm leading-8 text-slate-400">
            Tell us about your business challenge, website or software idea.
            Let&apos;s explore how technology can help you move forward.
          </p>
          <a
            href="mailto:mambatti.info@gmail.com?subject=Project%20Enquiry%20-%20Mambatti%20Technologies"
            className="group mt-10 inline-flex items-center gap-3 rounded-full bg-blue-500 px-9 py-5 text-sm font-semibold shadow-[0_0_40px_#168bff55] transition hover:-translate-y-1 hover:bg-blue-400"
          >
            <Send size={17} /> Start a Conversation <ArrowRight size={17} className="transition group-hover:translate-x-1" />
          </a>
          <p className="mt-7 text-sm text-slate-400">mambatti.info@gmail.com</p>
        </Reveal>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 bg-[#050c16] px-6 py-12 lg:px-16">
        <div className="mx-auto flex max-w-[1280px] flex-col justify-between gap-10 md:flex-row md:items-center">
          <div className="flex items-center gap-3">
            <Image src="/images/mambatti-logo.png" alt="Mambatti Technologies" width={48} height={48} className="h-11 w-11 object-contain" />
            <div>
              <p className="text-base font-bold tracking-[0.18em]">MAMBATTI</p>
              <p className="text-[9px] tracking-[0.34em] text-blue-300">TECHNOLOGIES</p>
            </div>
          </div>
          <p className="text-xs tracking-widest text-slate-400">DISCOVER. DEVELOP. DELIVER.</p>
          <div className="text-xs text-slate-500">
            © 2026 Mambatti Technologies. All rights reserved.
          </div>
        </div>
      </footer>
    </main>
  );
}







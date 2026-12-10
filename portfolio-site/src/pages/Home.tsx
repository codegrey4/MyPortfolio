import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Code2,
  Gamepad2,
  Trophy,
  Mail,
  Activity,
  Braces,
  Database,
  Globe,
  Crosshair,
  Zap,
  Target,
  Linkedin,
  Github,
  ExternalLink,
  Play,
  ArrowUpRight,
  ArrowDown,
} from "lucide-react";
import { projects, type Project } from "../data/projects";

// ── Editable content ──────────────────────────────────────────────
const TYPING_SPEED = "48 WPM";

const navItems = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Work", href: "#projects" },
  { name: "Play", href: "#sports" },
  { name: "Contact", href: "#contact" },
];

const SPORTS_IMAGES = [
  "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=600&q=80",
  "https://images.unsplash.com/photo-1571008887538-b36bb32f4571?w=600&q=80",
  "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600&q=80",
];

const skills = [
  { name: "Python", icon: <Code2 />, desc: "Logic & automation" },
  { name: "SQL", icon: <Database />, desc: "Data management" },
  { name: "HTML & CSS", icon: <Globe />, desc: "Structure & style" },
  { name: "JavaScript", icon: <Braces />, desc: "Currently learning", learning: true },
];

const facts = [
  { k: "Age", v: "18" },
  { k: "Role", v: "Software Developer" },
  { k: "Studying", v: "BSc IT" },
  { k: "Languages", v: "Python · SQL · HTML/CSS" },
  { k: "Typing", v: TYPING_SPEED },
  { k: "Based in", v: "UAE" },
];

const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
  e.preventDefault();
  document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
};

function SectionLabel({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-4 mb-10">
      <span className="font-mono text-xs tracking-widest text-muted-foreground">{n}</span>
      <span className="h-px flex-1 bg-foreground/25"></span>
      <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{children}</span>
    </div>
  );
}

export default function Home() {
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      let current = "";
      document.querySelectorAll<HTMLElement>("section[id]").forEach((section) => {
        if (window.scrollY >= section.offsetTop - 150) current = section.id;
      });
      // At the very bottom, highlight the last section (Contact) even if it is too short to reach the top.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = "contact";
      setActiveSection(current);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen w-full bg-background text-foreground overflow-x-hidden font-sans selection:bg-foreground selection:text-background">
      {/* Paper grain */}
      <div
        className="fixed inset-0 pointer-events-none z-[-1] opacity-[0.07] mix-blend-multiply"
        style={{
          backgroundImage:
            'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22n%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23n)%22/%3E%3C/svg%3E")',
        }}
      ></div>

      {/* ── NAV ── */}
      <header className="fixed top-0 w-full z-50 border-b border-foreground/15 bg-background/85 backdrop-blur-md">
        <nav className="w-full px-5 md:px-10 h-16 flex items-center justify-between gap-4">
          <a
            href="#home"
            onClick={(e) => scrollTo(e, "#home")}
            className="flex items-center gap-3 shrink-0"
            aria-label="Khadija Shiraz, back to top"
          >
            <span className="w-9 h-9 rounded-full bg-foreground text-background flex items-center justify-center font-serif font-bold text-sm">
              KS
            </span>
            <span className="hidden sm:block font-serif text-lg font-semibold tracking-tight">Khadija Shiraz</span>
          </a>

          <div className="flex items-center gap-3 sm:gap-7 overflow-x-auto scrollbar-none">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={(e) => scrollTo(e, item.href)}
                className={`whitespace-nowrap text-xs sm:text-sm uppercase tracking-[0.14em] py-1 border-b-2 transition-colors duration-200 ${
                  activeSection === item.href.slice(1)
                    ? "border-foreground text-foreground font-semibold"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                {item.name}
              </a>
            ))}
          </div>
        </nav>
      </header>

      <main className="w-full px-5 md:px-10 pt-16">
        {/* ── HERO ── */}
        <section id="home" className="min-h-[92vh] flex flex-col justify-center relative pt-14 pb-20 lg:py-0">
          <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_1fr] gap-14 items-center w-full max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground mb-8">
                Portfolio 2026 &nbsp;/&nbsp; Based in the UAE
              </p>

              <h1 className="font-serif font-bold leading-[0.92] tracking-tight mb-8" style={{ fontSize: "clamp(3.6rem, 10vw, 9rem)" }}>
                Khadija
                <br />
                <span className="italic font-medium text-primary">Shiraz.</span>
              </h1>

              <p className="font-serif text-xl md:text-3xl leading-snug max-w-2xl mb-6">
                A software developer in the making, turning random ideas into working projects.
              </p>
              <p className="text-base md:text-lg text-muted-foreground max-w-xl mb-10 leading-relaxed">
                I build with Python, SQL and HTML &amp; CSS, study BSc IT, and play basketball when I'm
                away from the keyboard.
              </p>

              <div className="flex flex-wrap gap-4">
                <a
                  href="#projects"
                  onClick={(e) => scrollTo(e, "#projects")}
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-foreground text-background font-semibold rounded-full hover:bg-primary transition-colors"
                >
                  See my work <ArrowDown className="w-4 h-4" />
                </a>
                <a
                  href="#contact"
                  onClick={(e) => scrollTo(e, "#contact")}
                  className="inline-flex items-center gap-2 px-7 py-3.5 border-2 border-foreground font-semibold rounded-full hover:bg-foreground hover:text-background transition-colors"
                >
                  Say hello <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, delay: 0.3, ease: "easeOut" }}
              className="flex flex-col gap-6"
            >
              <div className="bg-foreground text-background rounded-lg p-7 shadow-[8px_8px_0_0_var(--color-primary)]">
                <div className="flex items-center justify-between mb-5">
                  <span className="font-serif text-2xl font-semibold">Quick facts</span>
                  <span className="font-mono text-[10px] uppercase tracking-widest opacity-60">ID / KS</span>
                </div>
                <dl>
                  {facts.map((f) => (
                    <div key={f.k} className="flex justify-between gap-6 py-3 border-t border-background/20 text-sm">
                      <dt className="uppercase tracking-widest text-xs opacity-60 pt-0.5">{f.k}</dt>
                      <dd className="text-right font-medium">{f.v}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <figure className="hidden lg:block rounded-lg overflow-hidden border-2 border-foreground bg-card">
                <img src="/revzone-car.jpeg" alt="RevZone sports car" className="w-full h-36 object-cover sepia-[.4]" />
                <figcaption className="px-4 py-2.5 font-mono text-xs uppercase tracking-widest flex justify-between">
                  <span>Featured project</span>
                  <span className="text-[#b5532f]">RevZone</span>
                </figcaption>
              </figure>
            </motion.div>
          </div>
        </section>

        {/* ── ABOUT ── */}
        <section id="about" className="py-24 max-w-6xl mx-auto">
          <SectionLabel n="01">About</SectionLabel>
          <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr] gap-14">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-serif text-4xl md:text-6xl font-bold leading-[1.05] mb-8">
                Curious, competitive and always building.
              </h2>
              <p className="text-lg text-muted-foreground mb-5 leading-relaxed">
                I'm Khadija, a BSc-IT student with a relentless drive for technology and competition.
                Whether I'm debugging logic, designing interactive experiences, or running plays on the
                basketball court, I play to win.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Still leveling up as a dev: building things, picking up new languages, and having a ton
                of fun turning random ideas into working projects. I believe the best code is like a
                perfect fast-break: efficient, precise, and beautiful to watch.
              </p>
            </motion.div>

            <div className="grid grid-cols-2 gap-4 content-start">
              {[
                { label: "Typing speed", value: TYPING_SPEED, icon: <Activity /> },
                { label: "Accuracy", value: "97%", icon: <Target /> },
                { label: "Current level", value: "Lvl 18", icon: <Zap /> },
                { label: "Class", value: "Dev/Athlete", icon: <Crosshair /> },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="bg-card border-2 border-foreground p-5 rounded-lg shadow-[4px_4px_0_0_var(--color-foreground)]"
                >
                  <div className="text-primary mb-4 w-5 h-5">{stat.icon}</div>
                  <div className="font-serif text-2xl sm:text-3xl font-bold mb-1">{stat.value}</div>
                  <div className="text-[11px] uppercase tracking-widest text-muted-foreground">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── SKILLS ── */}
        <section id="skills" className="py-24 max-w-6xl mx-auto">
          <SectionLabel n="02">Skills</SectionLabel>
          <h2 className="font-serif text-4xl md:text-6xl font-bold leading-[1.05] mb-12">What I work with.</h2>

          <div className="border-y-2 border-foreground divide-y divide-foreground/20">
            {skills.map((skill, i) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.45 }}
                className="grid grid-cols-[2.5rem_1fr_auto] sm:grid-cols-[4rem_1.2fr_1fr_auto] items-center gap-4 py-6 px-2 hover:bg-card transition-colors"
              >
                <span className="font-mono text-sm text-muted-foreground">0{i + 1}</span>
                <h3 className="font-serif text-2xl sm:text-4xl font-semibold">{skill.name}</h3>
                <p className="hidden sm:block text-muted-foreground">{skill.desc}</p>
                {skill.learning ? (
                  <span className="text-[11px] uppercase tracking-widest px-3 py-1 border-2 border-dashed border-foreground rounded-full">
                    Learning
                  </span>
                ) : (
                  <span className="text-primary [&>svg]:w-6 [&>svg]:h-6">{skill.icon}</span>
                )}
              </motion.div>
            ))}
          </div>
        </section>

        {/* ── PROJECTS ── (cards come from src/data/projects.tsx) */}
        <section id="projects" className="py-24 max-w-6xl mx-auto">
          <SectionLabel n="03">Selected work</SectionLabel>
          <h2 className="font-serif text-4xl md:text-6xl font-bold leading-[1.05] mb-12">Things I've built.</h2>
          <div className="flex flex-col gap-10">
            {projects.map((p, i) => (
              <ProjectCard key={p.id} project={p} index={i} />
            ))}
          </div>
        </section>

        {/* ── SPORTS ── */}
        <section id="sports" className="py-24 max-w-6xl mx-auto">
          <SectionLabel n="04">Off the clock</SectionLabel>
          <h2 className="font-serif text-4xl md:text-6xl font-bold leading-[1.05] mb-12">When I'm away from the keyboard.</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Basketball",
                icon: <Trophy className="w-5 h-5" />,
                desc: "Court vision translates to code vision. Always playing to win.",
                img: SPORTS_IMAGES[0],
              },
              {
                title: "Running",
                icon: <Zap className="w-5 h-5" />,
                desc: "Endurance training for the long debugging sessions.",
                img: SPORTS_IMAGES[1],
              },
              {
                title: "Gaming",
                icon: <Gamepad2 className="w-5 h-5" />,
                desc: "Analysing mechanics while enjoying the narrative.",
                img: SPORTS_IMAGES[2],
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group rounded-lg overflow-hidden border-2 border-foreground bg-card shadow-[6px_6px_0_0_var(--color-foreground)] transition-[translate,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[9px_9px_0_0_var(--color-foreground)]"
              >
                <div className="h-44 overflow-hidden bg-foreground border-b-2 border-foreground">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-full object-cover sepia-[.45] group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-primary">{item.icon}</span>
                    <h3 className="font-serif text-2xl font-semibold">{item.title}</h3>
                  </div>
                  <p className="text-muted-foreground">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ── CONTACT ── */}
        <section id="contact" className="py-24 pb-32 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-foreground text-background rounded-lg px-6 sm:px-14 py-16 text-center shadow-[8px_8px_0_0_var(--color-primary)]"
          >
            <p className="font-mono text-xs uppercase tracking-[0.25em] opacity-60 mb-6">05 &nbsp;/&nbsp; Contact</p>
            <h2 className="font-serif text-4xl md:text-6xl font-bold leading-[1.05] mb-6">Got an idea? Let's talk.</h2>
            <p className="opacity-75 mb-10 max-w-lg mx-auto">
              Ready to collaborate on the next big project? My inbox is open.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 flex-wrap">
              {[
                { label: "Gmail", href: "mailto:khadijashiraz454@gmail.com", icon: <Mail className="w-5 h-5" /> },
                {
                  label: "LinkedIn",
                  href: "https://www.linkedin.com/in/khadija-s-620689362",
                  icon: <Linkedin className="w-5 h-5" />,
                },
                { label: "GitHub", href: "https://github.com/codegrey4", icon: <Github className="w-5 h-5" /> },
              ].map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="inline-flex items-center gap-3 px-8 py-4 border-2 border-background/50 font-semibold rounded-full hover:bg-background hover:text-foreground transition-colors"
                >
                  {c.icon}
                  {c.label}
                </a>
              ))}
            </div>
          </motion.div>
        </section>
      </main>

      {/* ── FOOTER ── */}
      <footer className="border-t border-foreground/20 py-8 text-center">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">
          Khadija Shiraz &nbsp;·&nbsp; © 2026
        </p>
      </footer>
    </div>
  );
}

// ── Project cards ─────────────────────────────────────────────────

const ACCENTS = {
  red: {
    bar: "bg-[#b5532f]",
    box: "bg-[#b5532f]/10 text-[#b5532f] border-[#b5532f]/40",
    text: "text-[#b5532f]",
    tag: "bg-[#b5532f]/5 border-[#b5532f]/50 text-[#b5532f]",
    solid: "bg-[#b5532f] hover:bg-[#9a4425]",
    btn: "border-[#b5532f] text-[#b5532f] hover:bg-[#b5532f] hover:text-background",
  },
  blue: {
    bar: "bg-[#2f4b8a]",
    box: "bg-[#2f4b8a]/10 text-[#2f4b8a] border-[#2f4b8a]/40",
    text: "text-[#2f4b8a]",
    tag: "bg-[#2f4b8a]/5 border-[#2f4b8a]/50 text-[#2f4b8a]",
    solid: "bg-[#2f4b8a] hover:bg-[#233a6f]",
    btn: "border-[#2f4b8a] text-[#2f4b8a] hover:bg-[#2f4b8a] hover:text-background",
  },
  green: {
    bar: "bg-[#a67c1b]",
    box: "bg-[#a67c1b]/10 text-[#8a6616] border-[#a67c1b]/45",
    text: "text-[#8a6616]",
    tag: "bg-[#a67c1b]/5 border-[#a67c1b]/55 text-[#8a6616]",
    solid: "bg-[#8a6616] hover:bg-[#6f5211]",
    btn: "border-[#8a6616] text-[#8a6616] hover:bg-[#8a6616] hover:text-background",
  },
};

function ProjectCard({ project: p, index }: { project: Project; index: number }) {
  const a = ACCENTS[p.accent];
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="relative rounded-lg border-2 border-foreground bg-card overflow-hidden shadow-[8px_8px_0_0_var(--color-foreground)] transition-[translate,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[12px_12px_0_0_var(--color-foreground)]"
    >
      <div className={`h-2.5 w-full ${a.bar}`}></div>

      <div className="p-6 sm:p-8 md:p-10">
        <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 border-2 ${a.box}`}>
                {p.icon}
              </div>
              <h3 className="font-serif text-3xl font-bold">{p.title}</h3>
            </div>
            <p className="text-muted-foreground text-sm">{p.subtitle}</p>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className={`text-xs font-mono px-3 py-1 border rounded-full ${a.box}`}>{p.date}</span>
            <span className="text-xs font-mono px-3 py-1 border border-foreground/30 rounded-full text-muted-foreground">
              {p.kind}
            </span>
          </div>
        </div>

        <p className="text-muted-foreground leading-relaxed mb-8 max-w-3xl">{p.description}</p>

        {p.features && p.features.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            {p.features.map((f, i) => (
              <motion.div
                key={f.label}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="flex items-start gap-3 p-4 bg-background rounded-md border border-foreground/20"
              >
                <div className={`${a.text} mt-0.5 shrink-0`}>{f.icon}</div>
                <div>
                  <div className="text-sm font-bold mb-0.5">{f.label}</div>
                  <div className="text-xs text-muted-foreground">{f.desc}</div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-foreground/20">
          <div className="flex flex-wrap gap-2">
            {p.tech.map((tech) => (
              <span key={tech} className={`text-xs font-mono px-3 py-1 border rounded-full ${a.tag}`}>
                {tech}
              </span>
            ))}
            {p.extraBadge && (
              <span className="text-xs font-mono px-3 py-1 border border-foreground/40 text-foreground rounded-full flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-foreground inline-block"></span>
                {p.extraBadge}
              </span>
            )}
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            {p.github && (
              <a
                href={p.github}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 text-sm font-semibold px-5 py-2.5 border-2 rounded-full transition-colors ${a.btn}`}
              >
                <Github className="w-4 h-4" />
                View on GitHub
                <ExternalLink className="w-3 h-3 opacity-60" />
              </a>
            )}
            {p.demo && (
              <a
                href={p.demo}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 text-sm font-semibold px-5 py-2.5 text-background rounded-full transition-colors ${a.solid}`}
              >
                {p.demoLabel ? <Play className="w-4 h-4" /> : <ExternalLink className="w-4 h-4" />}
                {p.demoLabel ?? "Live Demo"}
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

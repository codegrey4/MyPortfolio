import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Terminal,
  Gamepad2,
  Trophy,
  Mail,
  ChevronDown,
  Activity,
  Crosshair,
  Zap,
  Target,
  Linkedin,
  Github,
  ExternalLink,
  Play,
} from "lucide-react";
import { siPython, siMysql, siHtml5, siCss, siJavascript, type SimpleIcon } from "simple-icons";
import { projects, type Project } from "../data/projects";

// ── Editable content ──────────────────────────────────────────────
/** File name shown on the hero code card. */
const INTRO_FILENAME = "about_me.py";
const TYPING_SPEED = "48 WPM";

const navItems = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Sports", href: "#sports" },
  { name: "Contact", href: "#contact" },
];

const SPORTS_IMAGES = [
  "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=600&q=80",
  "https://images.unsplash.com/photo-1571008887538-b36bb32f4571?w=600&q=80",
  "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600&q=80",
];

const HERO_BG =
  "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=1600&q=60";

const ABOUT_IMG =
  "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&q=80";

type Logo = { icon: SimpleIcon; color?: string; wide?: boolean };

const skills: { name: string; logos: Logo[]; desc: string; learning?: boolean }[] = [
  { name: "Python", logos: [{ icon: siPython }], desc: "Logic & Automation" },
  { name: "SQL", logos: [{ icon: siMysql, wide: true }], desc: "Data Management" },
  // The official CSS purple is very dark on a dark card, so it is lightened a little.
  { name: "HTML/CSS", logos: [{ icon: siHtml5 }, { icon: siCss, color: "#9b7bd8" }], desc: "Structure & Style" },
  { name: "JavaScript", logos: [{ icon: siJavascript }], desc: "Currently Learning", learning: true },
];

/** Official brand logo (from simple-icons), drawn as an inline SVG in its brand colour. */
function BrandLogo({ icon, color, wide, size = 28 }: Logo & { size?: number }) {
  // Wordmark-style logos (like MySQL) are much wider than tall, so crop the box and draw them larger.
  return (
    <svg
      role="img"
      aria-label={icon.title}
      viewBox={wide ? "0 3.8 24 16.4" : "0 0 24 24"}
      width={wide ? size * 1.8 : size}
      height={wide ? size * 1.23 : size}
      fill={color ?? `#${icon.hex}`}
    >
      <path d={icon.path} />
    </svg>
  );
}

const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
  e.preventDefault();
  document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
};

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
    <div className="min-h-screen w-full bg-background text-foreground overflow-x-hidden font-sans selection:bg-primary/30 selection:text-primary">
      {/* Background effects */}
      <div
        className="fixed inset-0 pointer-events-none z-[-1] opacity-[0.04]"
        style={{
          backgroundImage:
            'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")',
        }}
      ></div>
      <div className="fixed inset-0 pointer-events-none z-[-2] bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-background to-background"></div>

      {/* ── STICKY NAV ── */}
      <header className="fixed top-0 w-full z-50 border-b border-white/10 bg-background/70 backdrop-blur-md">
        <nav className="w-full px-4 md:px-8 h-16 flex items-center justify-between gap-2">
          <a
            href="#home"
            onClick={(e) => scrollTo(e, "#home")}
            aria-label="KS, back to top"
            className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-serif font-bold text-lg shrink-0 hover:opacity-90 transition-opacity"
          >
            KS
          </a>

          <div className="flex items-center gap-1 sm:gap-4 overflow-x-auto scrollbar-none">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={(e) => scrollTo(e, item.href)}
                className={`whitespace-nowrap text-xs sm:text-[15px] font-mono uppercase tracking-[0.03em] sm:tracking-[0.14em] px-1.5 sm:px-2 py-1.5 rounded transition-colors duration-200 ${
                  activeSection === item.href.slice(1)
                    ? "text-primary bg-primary/10 border-b-2 border-primary"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {item.name}
              </a>
            ))}
          </div>
        </nav>
      </header>

      <main className="w-full px-4 md:px-8 pt-16">
        {/* ── HERO ── */}
        <section
          id="home"
          className="min-h-[92vh] flex flex-col justify-center relative overflow-hidden pt-10 pb-16 lg:py-0"
        >
          <div className="absolute inset-0 z-[-1]">
            <img src={HERO_BG} alt="" className="w-full h-full object-cover opacity-10" />
            <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center w-full max-w-7xl">
            {/* Left — name + tagline */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-mono rounded border border-primary/20">
                  STATUS: ONLINE
                </span>
                <span className="text-muted-foreground font-mono text-xs flex items-center gap-1">
                  <span className="text-primary">📍</span> UAE
                </span>
              </div>

              <h1 className="leading-none mb-6" style={{ fontFamily: "'Black Ops One', sans-serif" }}>
                <span
                  className="block"
                  style={{
                    fontSize: "clamp(3.5rem, 9vw, 8rem)",
                    background:
                      "linear-gradient(135deg, #d1d5db 0%, #9ca3af 40%, #e5e7eb 70%, #6b7280 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                    letterSpacing: "0.03em",
                  }}
                >
                  KHADIJA
                </span>
                <span
                  className="block"
                  style={{
                    fontSize: "clamp(3.5rem, 9vw, 8rem)",
                    background:
                      "linear-gradient(135deg, #93c5fd 0%, #60a5fa 35%, #a5b4fc 65%, #7dd3fc 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                    letterSpacing: "0.03em",
                  }}
                >
                  SHIRAZ
                </span>
              </h1>

              <div className="font-mono text-base md:text-xl text-muted-foreground mb-8 flex items-center gap-2">
                <Terminal className="w-5 h-5 text-primary shrink-0" />
                <span>Software Developer</span>
                <span className="inline-block w-3 h-6 bg-primary animate-pulse ml-1"></span>
              </div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.8 }}
                className="text-base text-muted-foreground max-w-lg"
              >
                Building worlds through code. Operating at the intersection of logical precision
                and creative ambition. Ready to compile the future.
              </motion.p>
            </motion.div>

            {/* Right — terminal card (now also shown on phones, below the name) */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, delay: 0.3, ease: "easeOut" }}
              className="flex flex-col gap-4 items-stretch sm:items-start lg:items-end"
            >
              <div className="w-full sm:max-w-sm rounded-xl border border-border bg-card/80 backdrop-blur overflow-hidden shadow-[0_0_40px_rgba(100,149,237,0.08)]">
                <div className="flex items-center gap-2 px-4 py-3 bg-background/60 border-b border-border">
                  <span className="w-3 h-3 rounded-full bg-red-500/70"></span>
                  <span className="w-3 h-3 rounded-full bg-yellow-500/70"></span>
                  <span className="w-3 h-3 rounded-full bg-green-500/70"></span>
                  <span className="font-mono text-xs text-muted-foreground ml-2">{INTRO_FILENAME}</span>
                </div>
                <div className="p-5 font-mono text-[13px] sm:text-sm leading-7">
                  <div>
                    <span className="text-blue-400">class</span>{" "}
                    <span className="text-green-400">Profile</span>
                    <span className="text-muted-foreground">:</span>
                  </div>
                  <div className="ml-4">
                    <span className="text-blue-400">def</span>{" "}
                    <span className="text-yellow-300">__init__</span>
                    <span className="text-muted-foreground">(self):</span>
                  </div>
                  <CodeLine name="age" value={<span className="text-green-300">18</span>} />
                  <CodeLine name="role" value={<Str>"Dev + Athlete"</Str>} />
                  <CodeLine
                    name="langs"
                    value={
                      <>
                        <span className="text-muted-foreground">[</span>
                        <Str>"Python"</Str>
                        <span className="text-muted-foreground">, </span>
                        <Str>"SQL"</Str>
                        <span className="text-muted-foreground">]</span>
                      </>
                    }
                  />
                  <CodeLine name="goal" value={<Str>"Software Dev"</Str>} />
                  <div className="mt-2 flex items-center gap-1">
                    <span className="text-primary">{">"}</span>
                    <span className="text-muted-foreground">_</span>
                    <span className="inline-block w-2 h-4 bg-primary animate-pulse"></span>
                  </div>
                </div>
              </div>

              <div className="flex gap-3 flex-wrap lg:justify-end">
                {[
                  { label: "Python", color: "text-blue-400 border-blue-400/30 bg-blue-400/5" },
                  { label: TYPING_SPEED, color: "text-green-400 border-green-400/30 bg-green-400/5" },
                  { label: "Software Dev", color: "text-primary border-primary/30 bg-primary/5" },
                ].map((b) => (
                  <span key={b.label} className={`text-xs font-mono px-3 py-1.5 rounded-full border ${b.color}`}>
                    {b.label}
                  </span>
                ))}
              </div>

              <div className="hidden lg:block w-full max-w-sm rounded-xl overflow-hidden border border-border relative">
                <img src="/revzone-car.jpeg" alt="RevZone sports car" className="w-full h-36 object-cover opacity-50" />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent"></div>
                <div className="absolute bottom-3 left-4 font-mono text-xs text-red-400">
                  // RevZone — featured project
                </div>
              </div>
            </motion.div>
          </div>

          <motion.a
            href="#about"
            onClick={(e) => scrollTo(e, "#about")}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="absolute bottom-3 left-4 text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 font-mono text-xs"
          >
            <span>SCROLL_TO_INITIALIZE</span>
            <ChevronDown className="w-4 h-4 animate-bounce" />
          </motion.a>
        </section>

        {/* ── ABOUT ── */}
        <section id="about" className="py-24 max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold mb-6 font-mono border-l-4 border-primary pl-4">
                {"<About_Me />"}
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                I'm Khadija, a BSc-IT student with a relentless drive for technology and
                competition. Whether I'm debugging logic, designing interactive experiences, or
                running plays on the basketball court, I play to win.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Still leveling up as a dev: building things, picking up new languages, and having a
                ton of fun turning random ideas into working projects. I believe the best code is
                like a perfect fast-break: efficient, precise, and beautiful to watch.
              </p>

              <div className="grid grid-cols-2 gap-4 mt-8">
                {[
                  { label: "Typing Speed", value: TYPING_SPEED, icon: <Activity /> },
                  { label: "Accuracy", value: "97%", icon: <Target /> },
                  { label: "Current Level", value: "Lvl 18", icon: <Zap /> },
                  { label: "Class", value: "Dev/Athlete", icon: <Crosshair /> },
                ].map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                    className="bg-card border border-border p-5 rounded-lg hover:border-primary/50 transition-colors group relative overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <div className="text-primary mb-3 w-5 h-5">{stat.icon}</div>
                    <div className="text-xl sm:text-2xl font-bold font-mono text-foreground mb-1">{stat.value}</div>
                    <div className="text-xs font-mono text-muted-foreground uppercase">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative"
            >
              <div className="relative rounded-xl overflow-hidden border border-border aspect-[4/3]">
                <img src={ABOUT_IMG} alt="Coding workspace" className="w-full h-full object-cover opacity-80" />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent"></div>
                <div className="absolute bottom-4 left-4 font-mono text-xs text-primary bg-background/70 px-3 py-1 rounded border border-primary/20">
                  // current_status: building
                </div>
              </div>
              <div className="absolute -top-3 -right-3 w-24 h-24 bg-primary/10 rounded-full blur-2xl"></div>
              <div className="absolute -bottom-3 -left-3 w-16 h-16 bg-primary/5 rounded-full blur-xl"></div>
            </motion.div>
          </div>
        </section>

        {/* ── SKILLS ── */}
        <section id="skills" className="py-24 max-w-6xl mx-auto relative">
          <h2 className="text-3xl font-bold mb-12 font-mono text-center">{"System_Capabilities"}</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {skills.map((skill, i) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
                className={`p-6 rounded-xl border ${
                  skill.learning ? "border-dashed border-primary/50 bg-primary/5" : "border-border bg-card"
                } hover:shadow-[0_0_20px_rgba(100,149,237,0.1)] transition-all`}
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="px-3 h-16 bg-background rounded-lg border border-border flex items-center gap-2.5">
                    {skill.logos.map((l) => (
                      <BrandLogo key={l.icon.slug} icon={l.icon} color={l.color} wide={l.wide} size={28} />
                    ))}
                  </div>
                  {skill.learning && (
                    <span className="text-[10px] uppercase font-mono px-2 py-1 bg-primary/20 text-primary rounded-full animate-pulse">
                      Loading...
                    </span>
                  )}
                </div>
                <h3 className="text-xl font-bold mb-2">{skill.name}</h3>
                <p className="text-sm text-muted-foreground font-mono">{skill.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ── PROJECTS ── (cards come from src/data/projects.tsx) */}
        <section id="projects" className="py-24 max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 font-mono text-center">{"Featured_Projects"}</h2>
          <div className="flex flex-col gap-6">
            {projects.map((p, i) => (
              <ProjectCard key={p.id} project={p} index={i} />
            ))}
          </div>
        </section>

        {/* ── SPORTS ── */}
        <section id="sports" className="py-24 max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 font-mono text-center">{"AFK_Activities"}</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Basketball",
                icon: <Trophy className="w-6 h-6" />,
                desc: "Court vision translates to code vision. Always playing to win.",
                img: SPORTS_IMAGES[0],
              },
              {
                title: "Running",
                icon: <Zap className="w-6 h-6" />,
                desc: "Endurance training for the long debugging sessions.",
                img: SPORTS_IMAGES[1],
              },
              {
                title: "Gaming",
                icon: <Gamepad2 className="w-6 h-6" />,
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
                className="group relative rounded-xl overflow-hidden border border-border hover:border-primary/40 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-full h-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent to-card"></div>
                </div>
                <div className="p-6 bg-card">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-primary/10 text-primary rounded-lg flex items-center justify-center">
                      {item.icon}
                    </div>
                    <h3 className="text-xl font-bold">{item.title}</h3>
                  </div>
                  <p className="text-muted-foreground text-sm font-mono">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ── CONTACT ── */}
        <section id="contact" className="py-24 pb-32 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto text-center"
          >
            <h2 className="text-3xl font-bold mb-6 font-mono">{"Initiate_Connection"}</h2>
            <p className="text-muted-foreground mb-10">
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
                  className="inline-flex items-center gap-3 px-8 py-4 bg-card border border-primary/50 text-primary font-mono font-bold rounded hover:border-primary hover:bg-primary/10 transition-colors group"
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
      <footer className="border-t border-border/40 bg-card/30 backdrop-blur-sm py-8 text-center">
        <div className="container mx-auto px-6 font-mono text-sm text-muted-foreground">
          <p className="mb-2">KHADIJA SHIRAZ © 2026</p>
          <p className="opacity-50">{"// End of file"}</p>
        </div>
      </footer>
    </div>
  );
}

// ── Small helpers ─────────────────────────────────────────────────

function Str({ children }: { children: React.ReactNode }) {
  return <span className="text-amber-300">{children}</span>;
}

function CodeLine({ name, value }: { name: string; value: React.ReactNode }) {
  return (
    <div className="ml-8">
      <span className="text-muted-foreground">self.</span>
      <span className="text-orange-300">{name}</span> <span className="text-muted-foreground">= </span>
      {value}
    </div>
  );
}

const ACCENTS = {
  red: {
    bar: "bg-gradient-to-r from-red-500 via-red-400/60 to-primary/40",
    box: "bg-red-500/10 text-red-400 border-red-500/20",
    text: "text-red-400",
    tag: "bg-red-500/5 border-red-500/25 text-red-400",
    solid: "bg-red-400 hover:bg-red-300",
    btn: "border-red-500/40 hover:border-red-400 hover:text-red-400 hover:bg-red-500/10",
    card: "border-red-500/25 shadow-[0_0_30px_rgba(239,68,68,0.10)] hover:border-red-500/50 hover:shadow-[0_0_45px_rgba(239,68,68,0.22)]",
  },
  blue: {
    bar: "bg-gradient-to-r from-[#569cd6] via-[#569cd6]/60 to-primary/30",
    box: "bg-[#569cd6]/10 text-[#569cd6] border-[#569cd6]/25",
    text: "text-[#569cd6]",
    tag: "bg-[#569cd6]/5 border-[#569cd6]/25 text-[#569cd6]",
    solid: "bg-[#569cd6] hover:bg-[#7ab3e3]",
    btn: "border-[#569cd6]/40 hover:border-[#569cd6] hover:text-[#569cd6] hover:bg-[#569cd6]/10",
    card: "border-[#569cd6]/25 shadow-[0_0_30px_rgba(86,156,214,0.10)] hover:border-[#569cd6]/50 hover:shadow-[0_0_45px_rgba(86,156,214,0.22)]",
  },
  green: {
    bar: "bg-gradient-to-r from-[#4ec9b0] via-[#4ec9b0]/60 to-primary/30",
    box: "bg-[#4ec9b0]/10 text-[#4ec9b0] border-[#4ec9b0]/25",
    text: "text-[#4ec9b0]",
    tag: "bg-[#4ec9b0]/5 border-[#4ec9b0]/25 text-[#4ec9b0]",
    solid: "bg-[#4ec9b0] hover:bg-[#72dac5]",
    btn: "border-[#4ec9b0]/40 hover:border-[#4ec9b0] hover:text-[#4ec9b0] hover:bg-[#4ec9b0]/10",
    card: "border-[#4ec9b0]/25 shadow-[0_0_30px_rgba(78,201,176,0.10)] hover:border-[#4ec9b0]/50 hover:shadow-[0_0_45px_rgba(78,201,176,0.22)]",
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
      className={`relative rounded-2xl border bg-card overflow-hidden transition-[translate,box-shadow,border-color] duration-300 hover:-translate-y-1 ${a.card}`}
    >
      <div className={`h-1 w-full ${a.bar}`}></div>

      <div className="p-6 sm:p-8 md:p-10">
        <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 border ${a.box}`}>
                {p.icon}
              </div>
              <h3 className="text-2xl font-bold">{p.title}</h3>
            </div>
            <p className="text-muted-foreground font-mono text-sm">{p.subtitle}</p>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className={`text-xs font-mono px-3 py-1 border rounded-full ${a.box}`}>{p.date}</span>
            <span className="text-xs font-mono px-3 py-1 bg-card border border-border rounded-full text-muted-foreground">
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
                className="flex items-start gap-3 p-4 bg-background rounded-lg border border-border/60"
              >
                <div className={`${f.highlight ? a.text : "text-primary"} mt-0.5 shrink-0`}>{f.icon}</div>
                <div>
                  <div className="text-sm font-bold mb-0.5">{f.label}</div>
                  <div className="text-xs text-muted-foreground font-mono">{f.desc}</div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-border/40">
          <div className="flex flex-wrap gap-2">
            {p.tech.map((tech) => (
              <span key={tech} className={`text-xs font-mono px-3 py-1 border rounded ${a.tag}`}>
                {tech}
              </span>
            ))}
            {p.extraBadge && (
              <span className="text-xs font-mono px-3 py-1 bg-green-500/5 border border-green-500/20 text-green-400 rounded flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block"></span>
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
                className={`inline-flex items-center gap-2 text-xs font-mono px-4 py-2 border rounded text-muted-foreground transition-colors group ${a.btn}`}
              >
                <Github className="w-3.5 h-3.5" />
                View on GitHub
                <ExternalLink className="w-3 h-3 opacity-50" />
              </a>
            )}
            {p.demo && (
              <a
                href={p.demo}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 text-xs font-mono px-4 py-2 text-background rounded transition-colors font-bold ${a.solid}`}
              >
                {p.demoLabel ? <Play className="w-3.5 h-3.5" /> : <ExternalLink className="w-3.5 h-3.5" />}
                {p.demoLabel ?? "Live Demo"}
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

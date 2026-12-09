import type { ReactNode } from "react";
import {
  Car,
  Heart,
  CalendarCheck,
  Leaf,
  Database,
  Code2,
  FileText,
  PenTool,
  Layout,
  Palette,
  Swords,
  Users,
  Medal,
  BarChart3,
  Film,
  Dices,
} from "lucide-react";

export type Accent = "red" | "blue" | "green";

export type Project = {
  id: string;
  /** Title shown on the card. Can include markup, e.g. a coloured first word. */
  title: ReactNode;
  subtitle: string;
  date: string;
  kind: string;
  icon: ReactNode;
  accent: Accent;
  description: string;
  /** Optional feature tiles. Set highlight to colour the icon with the card's accent. */
  features?: { icon: ReactNode; label: string; desc: string; highlight?: boolean }[];
  tech: string[];
  /** Optional green badge after the tech tags, e.g. "From scratch". */
  extraBadge?: string;
  github?: string;
  demo?: string;
  /** Optional looping demo clip shown inside the card (file in /public), with a poster image. */
  video?: { src: string; poster?: string };
};

/*
 * Projects appear on the page in this order.
 * To add a project, copy one entry  and fill it in.
 */
export const projects: Project[] = [
  {
    id: "revzone",
    title: (
      <>
        <span className="text-red-400">Rev</span>Zone
      </>
    ),
    subtitle: "Digital Sports Car Showroom",
    date: "Jul 2025",
    kind: "Desktop App",
    icon: <Car className="w-5 h-5" />,
    accent: "red",
    description:
      "A fully interactive desktop application that lets users browse sports cars by type — Electric, Hybrid, or Petrol — view detailed specs, eco-performance data, and high-quality images. Features animated menus, a Wishlist system, and a test drive booking system with date and time options.",
    features: [
      { icon: <Car className="w-4 h-4" />, label: "Car Browser", desc: "Filter by Electric, Hybrid, Petrol", highlight: true },
      { icon: <Heart className="w-4 h-4" />, label: "Wishlist", desc: "Save your favourite cars", highlight: true },
      { icon: <CalendarCheck className="w-4 h-4" />, label: "Test Drive Booking", desc: "Schedule with date & time", highlight: true },
      { icon: <Leaf className="w-4 h-4" />, label: "Eco Metrics", desc: "CO2, fuel use & eco-score", highlight: true },
      { icon: <Database className="w-4 h-4" />, label: "MySQL Backend", desc: "Live car data from a database", highlight: true },
      { icon: <Code2 className="w-4 h-4" />, label: "UN Sustainability", desc: "Aligned with global goals", highlight: true },
    ],
    tech: ["Python", "Tkinter", "MySQL", "OOP"],
    github: "https://github.com/codegrey4/RevZone",
  },
  {
    id: "jobform",
    title: (
      <>
        <span className="text-[#569cd6]">Job</span> Application Form
      </>
    ),
    subtitle: "Hand-coded web form — HTML & CSS",
    date: "May 2026",
    kind: "Web",
    icon: <FileText className="w-5 h-5" />,
    accent: "blue",
    description:
      "A fully hand-coded job application form built from scratch using only HTML and CSS — no generators, no templates, no frameworks. Every element was written manually, demonstrating a solid grasp of web structure and styling fundamentals.",
    features: [
      { icon: <PenTool className="w-4 h-4" />, label: "Hand-coded", desc: "No generators or templates used", highlight: true },
      { icon: <Layout className="w-4 h-4" />, label: "HTML Structure", desc: "Semantic, clean markup from scratch", highlight: true },
      { icon: <Palette className="w-4 h-4" />, label: "CSS Styling", desc: "Custom styling without frameworks", highlight: true },
    ],
    tech: ["HTML", "CSS"],
    extraBadge: "From scratch",
    github: "https://github.com/codegrey4/JobApplicationForm",
    demo: "https://codegrey4.github.io/JobApplicationForm/",
  },

  {
    id: "kickboxing",
    title: (
      <>
        <span className="text-[#4ec9b0]">Kickboxing</span> Class Simulation
      </>
    ),
    subtitle: "Python simulation & data analysis",
    date: "Nov 2026",
    kind: "Simulation",
    icon: <Swords className="w-5 h-5" />,
    accent: "green",
    description:
      "A Python simulation of a kickboxing class. A Master and students of different belt ranks move around an animated gym floor through warmup, technique practice, sparring and grading. At the end it prints a results table and draws summary graphs of accuracy, sparring points and promotions by rank.",
    features: [
      { icon: <Film className="w-4 h-4" />, label: "Animated Class", desc: "Live Matplotlib gym floor", highlight: true },
      { icon: <Medal className="w-4 h-4" />, label: "Belt Ranks", desc: "White to Black, each with its own skill", highlight: true },
      { icon: <Swords className="w-4 h-4" />, label: "Sparring Rounds", desc: "Students paired by rank", highlight: true },
      { icon: <Dices className="w-4 h-4" />, label: "Random Results", desc: "Every run gives new scores", highlight: true },
      { icon: <Users className="w-4 h-4" />, label: "Three Classes", desc: "Mixed, beginners or advanced", highlight: true },
      { icon: <BarChart3 className="w-4 h-4" />, label: "Summary Graphs", desc: "Results table plus 3 charts", highlight: true },
    ],
    tech: ["Python", "OOP", "Matplotlib", "NumPy", "pandas"],
    github: "https://github.com/codegrey4/martial-arts-simulation",
    video: { src: "/kickboxing-demo.mp4", poster: "/kickboxing-poster.jpg" },
  },
];

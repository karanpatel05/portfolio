import { Icons } from "@/components/icons";
import { HomeIcon } from "lucide-react";
import { ReactLight } from "@/components/ui/svgs/reactLight";
import { Python } from "@/components/ui/svgs/python";
import { Postgresql } from "@/components/ui/svgs/postgresql";
import { Docker } from "@/components/ui/svgs/docker";
import { Java } from "@/components/ui/svgs/java";
import { Csharp } from "@/components/ui/svgs/csharp";
import type { ComponentType, SVGProps } from "react";

type Skill = {
  name: string;
  icon?: ComponentType<SVGProps<SVGSVGElement>>;
};

export const DATA = {
  name: "Karankumar Patel",
  initials: "KP",
  url: "https://karankumar-patel.vercel.app",
  location: "Houston, TX",
  locationLink: "https://www.google.com/maps/place/houston",
  description:
    "Early-career software engineer building full-stack web and native apps.",
  summary:
    "I'm a software engineer and Computer Science graduate (University of Prince Edward Island) based in Houston, TX. I build and ship full-stack web apps in Python, JavaScript/React and SQL, and build native apps in Swift. I work in version-controlled codebases, write automated tests, and [drive AI coding agents](/#projects) to implement and debug — then review and verify every change myself. Before engineering, three years in technical support sharpened my troubleshooting, root-cause analysis and clear communication.",
  avatarUrl: "/avatar.jpg",
  skills: [
    { name: "JavaScript" },
    { name: "Python", icon: Python },
    { name: "React", icon: ReactLight },
    { name: "SQL" },
    { name: "Swift" },
    { name: "Java", icon: Java },
    { name: "C#", icon: Csharp },
    { name: "C/C++" },
    { name: "FastAPI" },
    { name: "Vite" },
    { name: "REST APIs" },
    { name: "WebSockets" },
    { name: "ASP.NET / .NET" },
    { name: "HTML" },
    { name: "CSS" },
    { name: "PostgreSQL", icon: Postgresql },
    { name: "SQLite" },
    { name: "pytest" },
    { name: "Swift Testing" },
    { name: "XCUITest" },
    { name: "Git & GitHub" },
    { name: "Docker", icon: Docker },
    { name: "Linux" },
    { name: "Claude Code" },
  ] satisfies Skill[],
  navbar: [{ href: "/", icon: HomeIcon, label: "Home" }],
  contact: {
    email: "karantimba551@gmail.com",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/karanpatel05",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/karan-patel-670846190",
        icon: Icons.linkedin,
        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "mailto:karantimba551@gmail.com",
        icon: Icons.email,
        navbar: false,
      },
    },
  },

  work: [
    {
      company: "Concentrix",
      href: "https://www.concentrix.com",
      badges: [],
      location: "Dartmouth, NS",
      title: "Technical Support Analyst",
      logoUrl: "/logos/concentrix.png",
      start: "May 2022",
      end: "Jul 2025",
      description:
        "Diagnosed and resolved hardware, software and networking issues and performed root-cause analysis on unstructured problems under SLA-driven targets. Documented every case accurately, consistently met contractual KPIs, served as a go-to resource and contributed to process improvements.",
    },
    {
      company: "University of Prince Edward Island",
      href: "https://www.upei.ca",
      badges: [],
      location: "Charlottetown, PE",
      title: "Software Tester (Contract)",
      logoUrl: "/logos/upei.png",
      start: "Sep 2022",
      end: "May 2023",
      description:
        "Tested C#/Unity AR mobile applications in the team's codebase; designed and executed test cases and validated image-scan to 3D-overlay features against expected behavior. Logged defects with coverage tracking and joined test-review meetings to triage and prioritize fixes.",
    },
    {
      company: "Upwork (Client Contract)",
      href: "https://www.upwork.com",
      badges: [],
      location: "Remote",
      title: "Software Developer (Internship)",
      logoUrl: "/logos/upwork.svg",
      start: "May 2022",
      end: "Aug 2022",
      description:
        "Built front-end features and back-end functionality in a client codebase, integrating external APIs and a third-party payment gateway, and gathered requirements directly with the client. Implemented input validation and security measures for user credentials.",
    },
    {
      company: "University of Prince Edward Island",
      href: "https://www.upei.ca",
      badges: [],
      location: "Charlottetown, PE",
      title: "Student Grader",
      logoUrl: "/logos/upei.png",
      start: "2022",
      end: "2022",
      description:
        "Graded projects for Theory of Computation and Data Structures & Algorithms, giving detailed technical feedback.",
    },
  ],
  education: [
    {
      school: "University of Prince Edward Island",
      href: "https://www.upei.ca",
      degree: "B.Sc. in Computer Science",
      logoUrl: "/logos/upei.png",
      start: "2020",
      end: "2023",
    },
  ],
  projects: [
    {
      title: "Automated Trading System",
      href: "https://github.com/karanpatel05/Tradding-system",
      dates: "2024 - Present",
      active: true,
      description:
        "A multi-strategy automated **options-trading** platform. Orders route to an **Alpaca paper account** (paper-locked in code) while **Tastytrade** provides market data only. Built an async live engine with a real, idempotent **kill switch**, intraday strategies (XSP 0DTE iron fly, QQQ first-hour credit spread), a minute-bar **backtester**, and an operator dashboard with a real-time feed.",
      technologies: [
        "Python",
        "FastAPI",
        "SQLAlchemy",
        "React",
        "Vite",
        "Recharts",
        "PostgreSQL",
        "Docker",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/karanpatel05/Tradding-system",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/trading-dashboard.png",
      video: "",
    },
    {
      title: "PaperTack",
      href: "https://github.com/karanpatel05/Papertack",
      dates: "2025 - Present",
      active: true,
      description:
        "A native **document scanner, notebook and PDF workspace** for iPhone, iPad and Mac — currently in active development. Swift 6 / SwiftUI with code shared across platforms, built as modular Swift packages with no third-party runtime dependencies. Features scanning, on-device **OCR** (English, French, Spanish), notebooks with Apple Pencil, markup and fill-and-sign, and PDF editing with multiple export formats. Covered by Swift Testing unit tests and Simulator UI tests.",
      technologies: [
        "Swift 6",
        "SwiftUI",
        "iOS / iPadOS / macOS",
        "SQLite",
        "Swift Testing",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/karanpatel05/Papertack",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Website",
          href: "https://papertack-website.vercel.app",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/papertack.jpg",
      video: "",
    },
  ],
};

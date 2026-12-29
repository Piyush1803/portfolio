/**
 * Everything the site says lives in this file. Edit text here; components only
 * decide how it looks.
 *
 * - A link you don't have yet is `TODO`. The site hides it until you fill it in.
 * - `visible: false` keeps a project off the site.
 */

import { TODO, type Url } from "./links";

export type Link = { label: string; url: Url };

export type Metric = {
  /** Number the counter ends on. */
  value: number;
  prefix?: string;
  suffix: string;
  label: string;
};

export type Job = {
  company: string;
  context?: string;
  role: string;
  start: string;
  end: string;
  place: string;
  points: string[];
  metrics: Metric[];
};

export type PullRequestStatus = "Merged" | "Approved" | "In review";

export type PullRequest = {
  project: string;
  repo: string;
  number: number;
  status: PullRequestStatus;
  summary: string;
  note?: string;
};

export type Project = {
  slug: string;
  name: string;
  kind: string;
  /** One or two sentences, shown on the card. */
  summary: string;
  /** Short facts for the featured (first) card. */
  highlights?: string[];
  /** Shown in the detail drawer. */
  details: string[];
  stack: string[];
  badge?: "Building";
  /** Shown instead of a repo link. */
  repoNote?: string;
  repos: Link[];
  demo?: Url;
  visible: boolean;
};

export type SkillGroup = { name: string; items: string[] };

export type Resume = { label: string; file: string };

export type StoryScene = "tangle" | "signal" | "network" | "records" | "merges";

export type Chapter = {
  date: string;
  title: string;
  text: string;
  /** Which drawing goes with it. */
  scene: StoryScene;
};

/** Turns whole sections on or off. */
export const flags = {
  showStudio: true,
};

export const profile = {
  name: "Piyush Dhanwal",
  headline: "Software Engineer · Backend, Full Stack & GenAI",
  jobTitle: "Software Engineer",
  location: "Delhi NCR, India",
  email: "piyushdhanwal2003@gmail.com",
  linkedin: "https://www.linkedin.com/in/piyush-dhanwal-78ab67245",
  github: "https://github.com/Piyush1803",
  experience: "2 years",
  experienceShort: "2 yrs",
  summary:
    "Software engineer with 2 years building production REST APIs, real-time systems and web apps with Node.js / NestJS, Python, Java / Spring Boot and React, on PostgreSQL, MongoDB and Snowflake. I ship Generative AI features (Gemini, LLMs, RAG, MCP) and the integrations and payment flows that connect products to the outside world.",
  intro:
    "I build the quiet parts of software that have to keep working: APIs, data pipelines and AI features that hold up in production.",
} as const;

/** Section headings and the short line under each one. */
export const sections = {
  about: {
    title: "About",
    intro: "",
  },
  experience: {
    title: "Experience",
    intro: "Two years across retail data, platform engineering and secure government systems.",
  },
  skills: {
    title: "Skills",
    intro: "What I work with, grouped by where it sits in a system.",
  },
  projects: {
    title: "Projects",
    intro: "Things I designed, built and shipped end to end.",
  },
  openSource: {
    title: "Open source",
    intro: "Fixes sent upstream since December 2026.",
  },
  studio: {
    title: "Also building",
    intro: "",
  },
  beyond: {
    title: "Beyond code",
    intro: "",
  },
  contact: {
    title: "Let's build something",
    intro: "The fastest way to reach me is email.",
  },
} as const;

export const quickFacts: { label: string; value: string }[] = [
  { label: "Experience", value: "2 yrs" },
  { label: "Based in", value: "Delhi NCR" },
];

/** The scroll story under About, oldest first. */
export const story: Chapter[] = [
  {
    date: "Aug 2021",
    title: "It starts with a line",
    text: "B.Tech in Computer Science at The NorthCap University, specializing in AI/ML.",
    scene: "tangle",
  },
  {
    date: "Aug 2024",
    title: "Spotting what doesn’t belong",
    text: "At NTRO, I built models that find anomalies in network-traffic logs with 87% accuracy.",
    scene: "signal",
  },
  {
    date: "Jan 2025",
    title: "Getting systems to talk",
    text: "At Stabor India, I built a WebSocket real-time layer, integrations with partner networks and a UPI QR payment flow.",
    scene: "network",
  },
  {
    date: "Aug 2026",
    title: "Making order of millions",
    text: "At V2 Retail, I moved 10M+ SQL records to Snowflake and built the data pipelines and reporting on top.",
    scene: "records",
  },
  {
    date: "Dec 2026",
    title: "Sending fixes upstream",
    text: "Open source fixes for Kestra, Temporal, Dexraflow and The Mobility House.",
    scene: "merges",
  },
];

export const jobs: Job[] = [
  {
    company: "V2 Retail",
    role: "Software Engineer",
    start: "Aug 2026",
    end: "Present",
    place: "Gurugram (Hybrid)",
    metrics: [
      { value: 50, suffix: "%", label: "less API response time" },
      { value: 10, suffix: "M+", label: "SQL records moved to Snowflake" },
      { value: 30, suffix: "%", label: "better pipeline efficiency" },
    ],
    points: [
      "Build and maintain backend REST APIs (Node.js, Prisma, Supabase, SQL); cut API response time by 50% by optimizing Supabase Functions and SQL queries.",
      "Migrated and preprocessed 10M+ SQL records to Snowflake, building the data pipelines and automated reporting on top.",
      "Refined a Gemini vision pipeline that extracts and validates structured product attributes from catalog images, improving processing efficiency by 30%.",
    ],
  },
  {
    company: "Stabor India (TOBOR)",
    role: "Software Engineer",
    start: "Jan 2025",
    end: "Aug 2026",
    place: "Hybrid",
    metrics: [
      { value: 30, suffix: "%+", label: "faster dashboard responses" },
      { value: 30, prefix: "~", suffix: "%", label: "less manual QA" },
    ],
    points: [
      "Engineered REST APIs (NestJS + PostgreSQL) and a WebSocket real-time layer for the core operations dashboard; SQL optimization improved dashboard response time by 30%+.",
      "Built protocol integrations (OCPI 2.2.1, OCPP in C#) with external partner networks and shipped a UPI QR-based payment flow.",
      "Built a Python + Azure ML forecasting service (30-day revenue and energy usage) with anomaly alerts via REST APIs; automated API testing cut manual QA by ~30%.",
    ],
  },
  {
    company: "National Technical Research Organisation (NTRO)",
    role: "Software Development Intern",
    start: "Aug 2024",
    end: "Dec 2024",
    place: "On-site",
    metrics: [
      { value: 87, suffix: "%", label: "anomaly-detection accuracy" },
      { value: 60, suffix: "%", label: "less manual monitoring" },
    ],
    points: [
      "Built a secure web app (Java, Spring Boot, Hibernate, SQL) with RBAC, authentication and validated REST APIs.",
      "Built anomaly-detection models (Python, scikit-learn) on network-traffic logs with 87% accuracy; automated reports cut manual monitoring by 60%.",
    ],
  },
];

export const education = {
  school: "The NorthCap University, Gurugram",
  degree: "B.Tech CSE (Specialization in AI/ML)",
  dates: "Aug 2021 – Jun 2025",
  grade: "GPA 7.83 / 10",
};

export const certifications: string[] = ["AWS Certified Cloud Foundation"];

export const skillGroups: SkillGroup[] = [
  {
    name: "Languages",
    items: ["Python", "TypeScript", "JavaScript", "Java", "C#", "Go", "SQL"],
  },
  {
    name: "Backend",
    items: [
      "Node.js",
      "NestJS",
      "Spring Boot",
      "FastAPI",
      "REST APIs",
      "WebSockets",
      "Prisma",
      "TypeORM",
      "Hibernate",
      "JWT / RBAC",
    ],
  },
  {
    name: "AI / GenAI",
    items: [
      "LLM APIs (Gemini, Groq, Llama-2)",
      "RAG",
      "LangChain",
      "LangGraph",
      "FAISS",
      "MCP",
      "Structured extraction",
      "scikit-learn",
      "Azure ML",
      "spaCy",
    ],
  },
  {
    name: "Frontend",
    items: ["React", "React Native", "HTML5", "CSS3"],
  },
  {
    name: "Data",
    items: ["PostgreSQL", "MySQL", "MongoDB", "Supabase", "Snowflake"],
  },
  {
    name: "Cloud & DevOps",
    items: ["AWS", "Azure", "Docker", "GitHub Actions", "Git"],
  },
  {
    name: "Integrations",
    items: ["Stripe", "UPI QR", "OCPP / OCPI", "Webhooks"],
  },
];

export const projects: Project[] = [
  {
    slug: "india-business-mcp",
    name: "India Business MCP Server",
    kind: "MCP server",
    summary:
      "Gives AI agents 6 read-only tools over Indian SMB receivables, GSTIN / PAN / IFSC validation and Zoho / Excel import.",
    highlights: [
      "Least-privilege, read-only database role",
      "Hashed, revocable tokens with tool-level scopes",
      "Append-only audit log",
      "296 tests in CI",
    ],
    details: [
      "Receivables tools cover aging, overdue invoices and ledgers.",
      "GSTIN / PAN / IFSC validation, with IFSC checked against RBI's 183K branches.",
      "Zod-validated inputs and a least-privilege, read-only database role.",
      "SHA-256-hashed, revocable tokens with tool-level scopes.",
      "Append-only audit log and CI-pinned tool definitions.",
      "296 tests in CI.",
    ],
    stack: ["TypeScript", "MCP", "Zod", "PostgreSQL"],
    repoNote: "Private repo · demo on request",
    repos: [],
    visible: true,
  },
  {
    slug: "receivables-recovery-agent",
    name: "Receivables Recovery Agent",
    kind: "AI agent",
    summary:
      "Drafts payment reminders for human approval and tracks promises to pay, on top of the MCP server.",
    details: [
      "A FastAPI + LangGraph agent that reads receivables through the India Business MCP Server.",
      "Every payment reminder is a draft until a person approves it.",
      "Tracks promises to pay.",
      "In progress.",
    ],
    stack: ["Python", "FastAPI", "LangGraph", "PostgreSQL", "LLM APIs"],
    badge: "Building",
    repoNote: "Private repo while in progress",
    repos: [],
    visible: true,
  },
  {
    slug: "resume-analyzer",
    name: "Resume Analyzer",
    kind: "LLM screening service",
    summary:
      "Turns PDF resumes into structured JSON and ranks candidates against a job description.",
    details: [
      "An LLM pipeline that turns PDF resumes into structured JSON.",
      "Ranks candidates against a job description.",
      "Java 21 and Spring WebFlux service with a React front end, packaged with Docker.",
    ],
    stack: ["Java 21", "Spring WebFlux", "Groq LLM", "MongoDB", "React", "Docker"],
    repos: [
      { label: "API code", url: "https://github.com/Piyush1803/resume-analyzer-api" },
      {
        label: "Frontend code",
        url: "https://github.com/Piyush1803/resume-analyzer-frontend",
      },
    ],
    demo: TODO,
    visible: true,
  },
  {
    slug: "medi-assist",
    name: "Medi-Assist",
    kind: "Voice-enabled clinical RAG assistant",
    summary:
      "An offline RAG pipeline for medical QA with source-grounded answers (92% answer accuracy).",
    details: [
      "Offline RAG pipeline for medical QA, with answers grounded in their sources.",
      "92% answer accuracy.",
      "spaCy + regex extraction of voice intake data automated ~70% of manual entry.",
    ],
    stack: ["Python", "LangChain", "FAISS", "Llama-2", "spaCy"],
    repos: [{ label: "Code", url: "https://github.com/Piyush1803/Medi-Assist" }],
    demo: TODO,
    visible: true,
  },
  {
    slug: "gurukul-bakery",
    name: "Gurukul Bakery",
    kind: "E-commerce and course platform",
    summary:
      "A transactional platform serving 500+ users with Stripe payments, JWT auth and CI/CD.",
    details: [
      "E-commerce and courses in one transactional platform.",
      "Serves 500+ users.",
      "Stripe payments, JWT auth and CI/CD.",
    ],
    stack: ["React", "NestJS", "MySQL", "TypeORM", "Stripe"],
    repos: [
      { label: "Frontend code", url: "https://github.com/Piyush1803/gurukul-frontend" },
      { label: "Backend code", url: "https://github.com/Piyush1803/gurukul-backend" },
    ],
    demo: TODO,
    visible: true,
  },
  {
    // Hidden until Piyush confirms it can be shown.
    slug: "ocpp-charger-simulator",
    name: "OCPP 1.6J Charger Simulator",
    kind: "Integration testing tool",
    summary:
      "A virtual charger that runs the full OCPP 1.6J session lifecycle against any CPMS / CSMS over WebSocket.",
    details: [
      "Runs the full OCPP 1.6J session lifecycle against any CPMS / CSMS over WebSocket.",
      "Built for integration testing.",
    ],
    stack: ["Go", "WebSockets", "OCPP 1.6J"],
    repos: [{ label: "Code", url: "https://github.com/Piyush1803/charger-simulator" }],
    visible: false,
  },
];

export const pullRequests: PullRequest[] = [
  {
    project: "Kestra",
    repo: "kestra-io/libs",
    number: 87,
    status: "Merged",
    summary: "Fixed the JavaScript task logger so errors, objects and arrays log as text.",
    note: "30k+ GitHub stars. Found and reported the bug.",
  },
  {
    project: "Kestra",
    repo: "kestra-io/libs",
    number: 86,
    status: "In review",
    summary: "Python logger fix, so custom log levels are sent.",
    note: "30k+ GitHub stars. Found and reported the bug.",
  },
  {
    project: "The Mobility House OCPP",
    repo: "mobilityhouse/ocpp",
    number: 800,
    status: "Approved",
    summary: "Keeps vendor DataTransfer data intact.",
    note: "Approved by a maintainer.",
  },
  {
    project: "Dexraflow",
    repo: "dexraflow/dexraflow",
    number: 64,
    status: "Merged",
    summary: "Safe undo for HubSpot reminder tasks.",
  },
  {
    project: "Temporal TypeScript SDK",
    repo: "temporalio/sdk-typescript",
    number: 2833,
    status: "In review",
    summary: "Typing fix: accept generic child workflow options without typeInfo.",
  },
  {
    project: "Temporal TypeScript SDK",
    repo: "temporalio/sdk-typescript",
    number: 2838,
    status: "In review",
    summary: "Typing fix: keep source-map types out of the published declarations.",
  },
];

export const studio = {
  name: "Celertus.ai",
  url: "https://celertus.com" as Url,
  summary:
    "My studio. It builds websites, AI automation and custom software for clients.",
  work: [
    {
      label: "VD Legal",
      detail: "Website for a law firm",
      url: "https://vdlegal.in" as Url,
    },
  ],
};

export const beyond = {
  summary:
    "I run a YouTube travel vlog, including a Delhi → Manali → Hampta Pass trek series.",
  youtube: TODO as Url,
};

/** The first entry is the default. Files are served from /resume/<file>. */
export const resumes: Resume[] = [
  { label: "Software Engineer", file: "Piyush_Dhanwal_Software_Engineer.pdf" },
  { label: "Backend", file: "Piyush_Dhanwal_Backend.pdf" },
  { label: "AI Engineer", file: "Piyush_Dhanwal_AI_Engineer.pdf" },
  { label: "Integrations / Payments", file: "Piyush_Dhanwal_EV_Tech.pdf" },
];

export const pullRequestUrl = (pr: PullRequest) =>
  `https://github.com/${pr.repo}/pull/${pr.number}`;

export const visibleProjects = projects.filter((project) => project.visible);

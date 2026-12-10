// Single source of truth for everything the portfolio says.

export const profile = {
  name: "Bobby Devarapu",
  shortName: "Bobby",
  role: "Software Engineer",
  availability: "Open to work",
  locationLine1: "Kakinada, Andhra Pradesh",
  locationLine2: "INDIA",
  summary:
    "Building backend systems with Java, Spring Boot & AWS.",
  email: "bobbydevarapu01@gmail.com",
  linkedin: "https://linkedin.com/in/bobbydevarapu",
  github: "https://github.com/bobbydevarapu",
  resume: "https://drive.google.com/file/d/1kff3zW0pW64wRW0ywWY2VaMjszvIOZnN/view?usp=drive_link",
} as const;

export const sections = [
  { id: "home", label: "Home" },
  { id: "works", label: "Works" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "about", label: "About" },
  { id: "certifications", label: "Certifications" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
] as const;

export type SectionId = (typeof sections)[number]["id"];

export type Project = {
  id: "verilens" | "integrity" | "flags" | "expense" | "stocks" | "boxdome";
  title: string;
  category: string;
  stack: string[];
  period: string;
  repository: string;
  liveDemo?: string;
  description: string;
  highlights: string[];
  image: string;
};

export const projects: Project[] = [
  {
    id: "verilens",
    image: "/project-images/verilens.webp",
    repository: "https://github.com/bobbydevarapu/verilens-platform",
    liveDemo: "https://verilens-sx6s.onrender.com",
    title: "Verilens",
    category: "Scam Detection Platform",
    stack: ["Java", "Spring Boot", "React", "TypeScript", "Docker"],
    period: "September 2026 – December 2026",
    description:
      "Three-month Maincrafts internship project built with Java 21, Spring Boot and React to analyze suspicious messages and URLs.",
    highlights: [
      "Eight rule-based scam detection categories",
      "URL analysis, brand impersonation and homoglyph checks",
      "Low, medium and high risk classification with supporting evidence",
      "Safety recommendations and Docker deployment",
    ],
  },
  {
    id: "flags",
    image: "/project-images/feature-flag.png",
    repository: "https://github.com/bobbydevarapu/featureengine",
    title: "Feature Flag Engine",
    category: "Backend Platform",
    stack: ["Java", "Spring Boot", "MySQL", "Redis"],
    period: "January 2026 – February 2026",
    description:
      "Java and Spring Boot feature flags with deterministic percentage rollouts, Redis caching, and MySQL persistence.",
    highlights: [
      "Runtime feature toggling",
      "Percentage-based rollout",
      "Deterministic user hashing",
      "Redis caching and eviction on flag updates",
    ],
  },
  {
    id: "integrity",
    image: "/project-images/aia-integrity.png",
    repository: "https://github.com/bobbydevarapu/Analyzer-101",
    liveDemo: "https://analyzer-101.vercel.app/",
    title: "Assignment Integrity Analyzer",
    category: "Similarity Analysis",
    stack: ["Python", "FastAPI", "MongoDB"],
    period: "February 2026 – May 2026",
    description:
      "Embedding-based similarity analysis for copied and paraphrased assignments across 50+ submissions.",
    highlights: [
      "Embedding-based detection of copied and paraphrased work",
      "Similarity matrices across 50+ submissions",
      "Flagged-case classification",
      "Submission tracking",
    ],
  },
  {
    id: "expense",
    image: "/project-images/expense-processing.png",
    repository: "https://github.com/bobbydevarapu/automated_receipt_processing",
    title: "Automated Expense Processing System",
    category: "AWS · Serverless",
    stack: ["AWS S3", "Textract", "Lambda", "DynamoDB", "SES"],
    period: "October 2025 – November 2025",
    description:
      "Serverless OCR workflow that turns uploaded expense documents into tracked records.",
    highlights: [
      "Serverless OCR workflow",
      "Processed 50+ expense records",
      "Reduced manual tracking effort by approximately 80%",
    ],
  },
  {
    id: "stocks",
    image: "/project-images/stock-analytics.png",
    title: "Real-Time Stock Analytics",
    category: "AWS · Streaming",
    stack: ["Python", "Kinesis", "Lambda", "DynamoDB", "S3", "SNS"],
    period: "",
    repository: "https://github.com/bobbydevarapu/real-time-stock-analytics-aws",
    description:
      "A serverless pipeline that processes simulated stock prices and sends threshold alerts.",
    highlights: [
      "Kinesis event streaming with Lambda processing",
      "Raw records in S3 and processed data in DynamoDB",
      "Price-threshold notifications through SNS",
    ],
  },
  {
    id: "boxdome",
    image: "/project-images/boxdome.png",
    title: "BoxDome",
    category: "Movie Management",
    stack: ["JavaScript", "Node.js", "Express", "MongoDB"],
    period: "",
    repository: "https://github.com/bobbydevarapu/boxdome-app",
    liveDemo: "https://boxdome-app.onrender.com/",
    description: "A movie management app with personal watchlists and user accounts.",
    highlights: [
      "JWT sign-in and registration",
      "Personal watchlists and Watch Later lists",
      "Profile uploads and a movie dashboard",
    ],
  },
];

export type Experience = {
  id: "maincrafts" | "smartbridge" | "technicalhub";
  title: string;
  organization: string;
  role: string;
  period: string;
  points: string[];
};

export const experience: Experience[] = [
  {
    id: "maincrafts",
    title: "Maincrafts",
    organization: "Maincrafts Technology",
    role: "Java Developer Intern",
    period: "September 2026 – December 2026",
    points: [
      "Developed Spring Boot REST APIs for webhook events using Spring Data JPA and MySQL.",
      "Built Verilens as an internship project using Java 21, Spring Boot, React and rule-based scam detection.",
    ],
  },
  {
    id: "smartbridge",
    title: "SmartBridge",
    organization: "SmartBridge Educational Services",
    role: "Generative AI Intern",
    period: "May 2025 – July 2025",
    points: [
      "Built Python data pipelines processing 50K+ records on IBM Cloud.",
      "Improved baseline model performance by 18%.",
      "Reduced data-cleaning effort by approximately 30%.",
    ],
  },
  {
    id: "technicalhub",
    title: "Technical Hub",
    organization: "Technical Hub",
    role: "AWS Development Intern",
    period: "June 2024 – June 2025",
    points: [
      "Managed AWS infrastructure across five or more test applications.",
      "Reduced manual Linux configuration effort by 25% using Python and Bash.",
      "Configured CloudWatch metrics, logs and alerts.",
    ],
  },
];

export type SkillCategory = {
  id: "programming" | "backend" | "databases" | "cloud" | "tools" | "cs";
  title: string;
  skills: string[];
};

export const skillCategories: SkillCategory[] = [
  { id: "programming", title: "Programming", skills: ["Java", "C++", "Python", "JavaScript"] },
  { id: "backend", title: "Backend", skills: ["Spring Boot", "REST APIs", "FastAPI", "Redis"] },
  { id: "databases", title: "Databases", skills: ["MySQL", "MongoDB", "DynamoDB"] },
  { id: "cloud", title: "Cloud", skills: ["AWS EC2", "S3", "Lambda", "IAM", "CloudWatch"] },
  {
    id: "tools",
    title: "Tools",
    skills: ["Linux", "Git", "GitHub", "Bash", "IntelliJ IDEA", "VS Code"],
  },
  {
    id: "cs",
    title: "Computer Science",
    skills: ["DSA", "OOP", "DBMS", "Operating Systems", "Computer Networks"],
  },
];

export const about = {
  statement: "Building reliable software with purpose.",
  intro:
    "I’m a Computer Science graduate focused on backend engineering and cloud-native applications. I enjoy turning complex problems into clean, scalable solutions using Java, Python, and AWS.",
  focus: [
    {
      title: "Backend development",
      description: "Clean APIs, maintainable architecture, and dependable performance.",
    },
    {
      title: "Cloud-native systems",
      description: "Practical AWS solutions designed to scale.",
    },
    {
      title: "Continuous growth",
      description: "Solving problems, learning deeply, and improving every build.",
    },
  ],
  education: {
    school: "Aditya College of Engineering and Technology, Surampalem",
    degree: "B.Tech in Computer Science and Engineering",
    period: "October 2022 – April 2026",
    score: "CGPA: 8.0/10",
  },
} as const;

export type Certification = {
  name: string;
  issuer: string;
  icon: "cloud" | "terminal" | "java" | "network";
  url?: string;
};

export const certifications: Certification[] = [
  {
    name: "AWS Certified Developer – Associate",
    issuer: "Amazon Web Services",
    icon: "cloud",
    url: "https://cp.certmetrics.com/amazon/en/public/verify/credential/5ae70e7b4ba542efab7c8867dd438394",
  },
  {
    name: "Red Hat Certified System Administrator (RHCSA)",
    issuer: "Red Hat",
    icon: "terminal",
    url: "https://rhtapps.redhat.com/verify?certId=240-111-187",
  },
  {
    name: "IT Specialist – Java",
    issuer: "Certiport · Pearson",
    icon: "java",
    url: "https://www.credly.com/badges/e10480e1-bd61-48bd-814e-2a25e1bc974f/public_url",
  },
  {
    name: "CCNA v7 – Introduction to Networks",
    issuer: "Cisco",
    icon: "network",
    url: "https://www.credly.com/badges/4a60ee74-a6bc-44f3-a0e7-31ed6d5f9588",
  },
] as const;

export const achievements = [
  { value: 600, suffix: "+", label: "DSA problems solved" },
  { value: 1502, suffix: "", label: "Peak LeetCode contest rating" },
  { value: 5, suffix: "★", label: "HackerRank ratings in Java and C++" },
  { value: 3, suffix: "", label: "Technical internships" },
] as const;

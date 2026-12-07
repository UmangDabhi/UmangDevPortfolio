export const profile = {
  name: "Umang R. Dabhi",
  firstName: "Umang",
  role: "Full Stack Developer",
  tagline: "MERN · PERN · AI, Cloud & MCP",
  summary:
    "Full-stack developer and CodeBoss co-founder building scalable business platforms, data workflows, real-time applications, and AI-integrated products.",
  email: "umangdabhi3004@gmail.com",
  phone: "+91 70430 45865",
  phoneHref: "tel:+917043045865",
  location: "Gujarat, India",
  github: "https://github.com/UmangDabhi",
  linkedin: "https://www.linkedin.com/in/umang-dabhi-20b215246/",
  resume: "/resume.docx",
  available: true,
};

export const about = {
  paragraphs: [
    "I'm a full-stack developer and co-founder of CodeBoss, working across web applications, multi-tenant business platforms, data-processing systems, real-time products, and AI-integrated workflows.",
    "My work spans frontend, backend, databases, queues, third-party integrations, testing, and cloud deployment. I focus on turning business requirements into configurable, reusable systems and on validating AI-assisted work through engineering review and testing.",
    "I enjoy collaborating with teams, breaking down complex requirements, and helping other developers grow through practical guidance.",
  ],
  philosophy:
    "Code is poetry written in logic. Every function should tell a story, every variable should have purpose, and every solution should be elegant in its simplicity.",
  softSkills: [
    "Dynamic Solution Creator",
    "Problem Solving",
    "Team Management",
    "Project Management",
    "Technical Communication",
    "Time Management",
  ],
};

export interface Education {
  level: string;
  institute: string;
  score: string;
  period: string;
}

export const education: Education[] = [
  { level: "B.Tech IT", institute: "Marwadi University", score: "Gold Medalist, 1st Rank · CGPA 9.60/10", period: "2021 – 2025" },
  { level: "12th GSEB", institute: "Jay Somnath High School", score: "76.15%", period: "May 2021" },
  { level: "10th GSEB", institute: "Matruchhaya High School", score: "86.83% · 98.46 percentile", period: "March 2019" },
];

export interface Experience {
  role: string;
  company: string;
  location?: string;
  duration: string;
  type: "Founder" | "Full-time" | "Internship";
  achievements: string[];
}

export const experiences: Experience[] = [
  {
    role: "Co-Founder & Full-Stack Developer",
    company: "CodeBoss",
    location: "Gujarat, India",
    duration: "2026 – Present",
    type: "Founder",
    achievements: [
      "Co-founded CodeBoss with Kishan Godhaniya and lead client discovery, solution planning, and delivery coordination.",
      "Shape scopes for websites, e-commerce, AI integrations, automations, applications, and custom platforms.",
      "Bring in specialists or partner companies when a project needs additional capacity or expertise.",
    ],
  },
  {
    role: "Full-Stack Developer",
    company: "Tops Infosolution Pvt. Ltd.",
    location: "",
    duration: "Aug 2025 – Present",
    type: "Full-time",
    achievements: [],
  },
  {
    role: "MERN Stack Developer",
    company: "InitFusion Pvt. Ltd.",
    location: "Ahmedabad, India",
    duration: "Jul 2024 – Jul 2025",
    type: "Full-time",
    achievements: [
      "Developed and maintained scalable web applications using the MERN stack.",
      "Built dynamic solutions and reusable components to improve development efficiency.",
      "Collaborated with cross-functional teams to deliver high-quality, production-ready features.",
      "Led projects and teams, designed robust database schemas, and mentored junior developers.",
    ],
  },
  {
    role: "Backend Developer Intern",
    company: "FlashPackers Inc.",
    location: "Remote",
    duration: "Jan 2024 – Jul 2024",
    type: "Internship",
    achievements: [
      "Developed scalable RESTful APIs using Node.js and Express.js.",
      "Integrated third-party services, including Thermal Print.",
      "Gained foundational knowledge of React and component-based architecture.",
      "Implemented secure user authentication and role-based authorization.",
    ],
  },
  {
    role: "Game Developer Intern",
    company: "Interactive Warriors Studio",
    location: "Remote",
    duration: "Jun 2023 – Jan 2024",
    type: "Internship",
    achievements: [
      "Designed and implemented core gameplay mechanics using Unity and C#.",
      "Developed a mobile game featuring complex game logic and dynamic challenges.",
      "Built a dynamic level generation system to enhance replayability.",
      "Created interactive UI/UX components to improve player engagement and experience.",
    ],
  },
];

export const stats = [
  { label: "Years of Experience", value: "3+" },
  { label: "Work & Founder Roles", value: "5" },
  { label: "Tools & Technologies", value: "30+" },
];

export interface Project {
  title: string;
  stack: string[];
  description: string;
  isConfidential: boolean;
  demo?: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    title: "Atirek Aahar — KOVA",
    stack: ["Product Website", "Brand Story", "Responsive Design"],
    description:
      "A product-led website presenting KOVA, Atirek Aahar’s natural hydration drink, with a clear journey from product discovery to enquiry.",
    isConfidential: false,
    demo: "https://atirekaahar.com/",
    featured: true,
  },
  {
    title: "ScienceExperts — E-Learning Platform",
    stack: ["PERN", "NestJS", "React", "PostgreSQL", "S3", "EC2"],
    description:
      "A full-featured E-learning platform with secure payment integration, quiz modules, role-based access, and scalable AWS deployment.",
    isConfidential: false,
    demo: "https://shreeedu.co.in/",
    featured: true,
  },
  {
    title: "Bank Document Verification System",
    stack: ["PERN", "PostgreSQL", "NestJS", "ReactJS", "Docker"],
    description:
      "A secure system for verifying customer loan requirements, letting banks decide outcomes based on their own dynamic rules — scalable PERN stack with containerized deployment.",
    isConfidential: true,
  },
  {
    title: "AI Property Chat Bot",
    stack: ["Gemini API", "NestJS", "Custom Scraper", "Double-Tick", "Docker"],
    description:
      "An AI-powered real estate assistant with web scraping capabilities, built using Gemini API and containerized services.",
    isConfidential: true,
  },
  {
    title: "Streaming Web App",
    stack: ["React", "Redux Toolkit", "Agora-RTC", "Socket.io", "TailwindCSS"],
    description:
      "Real-time video streaming platform with chat functionality using Agora RTC and live socket communication.",
    isConfidential: true,
  },
  {
    title: "Cricket Fantasy App",
    stack: ["React", "Redux Toolkit", "Socket.io"],
    description:
      "Live cricket fantasy web app with real-time scoring and player stats using sockets and Redux state management.",
    isConfidential: true,
  },
  {
    title: "Travel Admin Website",
    stack: ["PERN", "PostgreSQL", "NestJS", "ReactJS"],
    description:
      "Admin panel for travel management, including user roles, trip tracking, and custom dashboard analytics.",
    isConfidential: true,
  },
];

export interface SkillGroup {
  category: string;
  skills: { name: string }[];
}

export const skillGroups: SkillGroup[] = [
  {
    category: "Frontend",
    skills: [
      { name: "React" },
      { name: "TypeScript" },
      { name: "JavaScript" },
      { name: "Next.js" },
      { name: "Vite" },
      { name: "HTML & CSS" },
      { name: "Tailwind CSS" },
      { name: "Bootstrap" },
      { name: "MUI" },
      { name: "Ant Design" },
      { name: "Redux Toolkit" },
      { name: "TanStack Query" },
      { name: "Apollo Client" },
    ],
  },
  {
    category: "Backend",
    skills: [
      { name: "NestJS" },
      { name: "Node.js" },
      { name: "Express.js" },
      { name: "GraphQL / Apollo" },
      { name: "REST APIs" },
      { name: "WebSockets / Socket.IO" },
    ],
  },
  {
    category: "Databases",
    skills: [
      { name: "PostgreSQL" },
      { name: "MongoDB" },
      { name: "Prisma ORM" },
      { name: "Redis" },
      { name: "BullMQ" },
    ],
  },
  {
    category: "Architecture & Access",
    skills: [
      { name: "Multi-tenant systems" },
      { name: "Schema design" },
      { name: "RBAC / ABAC" },
      { name: "OOP, SOLID, DRY" },
      { name: "Configurable workflows" },
    ],
  },
  {
    category: "Dev Tools",
    skills: [
      { name: "Git" },
      { name: "GitHub Actions" },
      { name: "Docker" },
      { name: "Postman" },
      { name: "ESLint" },
      { name: "Vitest" },
      { name: "Playwright E2E" },
    ],
  },
  {
    category: "Cloud & DevOps",
    skills: [
      { name: "AWS EC2 / S3" },
      { name: "Google Cloud Run" },
      { name: "Cloud SQL / Pub/Sub" },
      { name: "Cloud Storage / Secrets" },
      { name: "Linux" },
      { name: "Nginx" },
    ],
  },
  {
    category: "AI Engineering",
    skills: [
      { name: "Claude & Codex workflows" },
      { name: "MCP server development" },
      { name: "Reusable AI skills" },
      { name: "Agent workflows" },
      { name: "Prompt & context engineering" },
      { name: "LLM fundamentals" },
    ],
  },
];

export const additionalTechnologies = [
  "JWT",
  "Agile",
  "Scrum",
  "Python basics",
  "Single Source of Truth",
  "Cloud deployments",
];

export interface Certificate {
  title: string;
  issuer: string;
  date: string;
  description: string;
  type: string;
  path: string;
  verifyUrl?: string;
}

export const certificates: Certificate[] = [
  {
    title: "Node.js Certificate",
    issuer: "Infosys",
    date: "2024",
    description:
      "Backend development fundamentals, Express.js, and RESTful API creation.",
    type: "Technical",
    path: "/certificates/NodeJs.pdf",
  },
  {
    title: "Postman API Student Expert",
    issuer: "Postman",
    date: "2024",
    description:
      "API testing, documentation, and automation using Postman.",
    type: "Technical",
    path: "/certificates/Postman.jpg",
  },
  {
    title: "React JS Complete Guide",
    issuer: "Udemy",
    date: "2023",
    description:
      "Hooks, component architecture, state management, and API integration.",
    type: "Technical",
    path: "/certificates/ReactJs.pdf",
  },
  {
    title: "Game Development Finishing School",
    issuer: "Finishing School",
    date: "2022",
    description:
      "3-month offline course on Unity, C#, gameplay programming, and production pipeline.",
    type: "Offline",
    path: "/certificates/GameDevCertificate.jpg",
  },
  {
    title: "Claude Code in Action",
    issuer: "Claude Academy",
    date: "Dec 2026",
    description: "Course completion badge for practical Claude Code workflows.",
    type: "AI Development",
    path: "/certificates/claude-code-in-action.pdf",
    verifyUrl: "https://academy.claude.com/verify/426e453f77b25741529d45df9c7468eb",
  },
  {
    title: "Introduction to Model Context Protocol",
    issuer: "Claude Academy",
    date: "Dec 2026",
    description: "Course completion badge covering Model Context Protocol fundamentals.",
    type: "AI Development",
    path: "/certificates/introduction-to-model-context-protocol.pdf",
    verifyUrl: "https://academy.claude.com/verify/828dc3a5636db01b25ea597153b0923a",
  },
  {
    title: "Model Context Protocol: Advanced Topics",
    issuer: "Claude Academy",
    date: "Dec 2026",
    description: "Course completion badge covering advanced Model Context Protocol topics.",
    type: "AI Development",
    path: "/certificates/model-context-protocol-advanced-topics.pdf",
    verifyUrl: "https://academy.claude.com/verify/0ee675ddff50b885c96a22f0365b932d",
  },
  {
    title: "Claude Code 101",
    issuer: "Claude Academy",
    date: "Dec 2026",
    description: "Course completion badge for Claude Code fundamentals.",
    type: "AI Development",
    path: "/certificates/claude-code-101.pdf",
    verifyUrl: "https://academy.claude.com/verify/2ccad85bb080719168b8a6256114f5b5",
  },
];

export const navLinks = [
  { id: "about", label: "About" },
  { id: "freelancing", label: "Freelance" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "certificates", label: "Certificates" },
  { id: "contact", label: "Contact" },
];

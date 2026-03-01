export type SkillItem = {
  name: string;
  note?: string;
};

export type SkillCategory = {
  id: string;
  title: string;
  description: string;
  icon: string;
  skills: SkillItem[];
};

export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    title: "Languages",
    description: "Core programming languages used for platform engineering and product delivery.",
    icon: "code_blocks",
    skills: [
      { name: "TypeScript", note: "Primary language" },
      { name: "JavaScript (ESNext)" },
      { name: "Python" },
      { name: "Go" },
      { name: "Rust" },
      { name: "Solidity" },
      { name: "SQL" },
      { name: "Bash" }
    ]
  },
  {
    id: "frontend",
    title: "Frontend & Mobile",
    description: "Modern UI systems and cross-platform app development.",
    icon: "insights",
    skills: [
      { name: "React" },
      { name: "Next.js", note: "App Router" },
      { name: "React Native" },
      { name: "Tailwind CSS" },
      { name: "Redux / Zustand" },
      { name: "Framer Motion" }
    ]
  },
  {
    id: "backend",
    title: "Backend & APIs",
    description: "Service design, API architecture, and high-throughput backend systems.",
    icon: "dns",
    skills: [
      { name: "Node.js" },
      { name: "Express.js" },
      { name: "NestJS" },
      { name: "REST APIs" },
      { name: "GraphQL" },
      { name: "gRPC" },
      { name: "WebSocket / Socket.IO" }
    ]
  },
  {
    id: "data",
    title: "Databases & Messaging",
    description: "Data modeling, real-time pipelines, and event-driven workflows.",
    icon: "monitoring",
    skills: [
      { name: "PostgreSQL" },
      { name: "MongoDB" },
      { name: "Redis" },
      { name: "Kafka" },
      { name: "Event Sourcing" },
      { name: "CQRS" }
    ]
  },
  {
    id: "devops",
    title: "Cloud & DevOps",
    description: "Deployment automation, infrastructure operations, and reliability tooling.",
    icon: "cloud",
    skills: [
      { name: "Docker" },
      { name: "CI/CD Pipelines" },
      { name: "Linux VPS Deployments" },
      { name: "Nginx" },
      { name: "Cloudflare" },
      { name: "AWS" },
      { name: "Vercel" },
      { name: "Observability", note: "Logs, metrics, tracing" }
    ]
  },
  {
    id: "web3",
    title: "Web3 & Protocol Engineering",
    description: "Blockchain integrations, protocol design, and secure smart contract systems.",
    icon: "hub",
    skills: [
      { name: "EVM Networks" },
      { name: "Smart Contract Architecture" },
      { name: "Hardhat" },
      { name: "Oracle Integrations" },
      { name: "RPC Infrastructure" },
      { name: "Cross-chain Liquidity Flows" }
    ]
  },
  {
    id: "architecture",
    title: "Systems Architecture",
    description: "Production-ready architecture practices for scale and maintainability.",
    icon: "architecture",
    skills: [
      { name: "Distributed Systems Design" },
      { name: "Multi-tenant SaaS Design" },
      { name: "Performance Engineering" },
      { name: "Security-by-Design" },
      { name: "Scalability Planning" },
      { name: "Technical Decision Records" }
    ]
  },
  {
    id: "tooling",
    title: "Engineering Tooling",
    description: "Toolchain and workflow stack used for fast, maintainable shipping.",
    icon: "terminal",
    skills: [
      { name: "Git & GitHub" },
      { name: "Postman / API Testing" },
      { name: "ESLint / Prettier" },
      { name: "Jest / Integration Testing" },
      { name: "pnpm / npm Workflows" },
      { name: "Monorepo Practices" }
    ]
  }
];

export const skillsHighlights = [
  { value: "40+", label: "Technologies in Active Use" },
  { value: "8", label: "Core Capability Domains" },
  { value: "Production", label: "Build-Deploy-Operate Mindset" }
];

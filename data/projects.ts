export type ProjectStatus = "Production" | "Live" | "Scaling" | "Case Study";

export type ProjectItem = {
  slug: string;
  category: string;
  title: string;
  description: string;
  tags: string[];
  imageUrl: string;
  imageAlt: string;
  role: string;
  year: string;
  impact: string;
  status: ProjectStatus;
  featured: boolean;
  liveUrl?: string;
  githubUrl?: string;
  caseStudySlug: string;
};

function makeProjectVisual(title: string, from: string, to: string): string {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='1600' height='900' viewBox='0 0 1600 900'>
    <defs>
      <linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>
        <stop offset='0%' stop-color='${from}'/>
        <stop offset='100%' stop-color='${to}'/>
      </linearGradient>
    </defs>
    <rect width='1600' height='900' fill='#090b0f'/>
    <rect x='40' y='40' width='1520' height='820' rx='28' fill='url(#g)' fill-opacity='0.18' stroke='#3a3427'/>
    <g fill='none' stroke='#ffb200' stroke-opacity='0.28'>
      <path d='M80 740 C 320 500 520 640 820 420 S 1320 320 1520 170'/>
      <path d='M120 760 C 360 560 560 700 860 480 S 1360 380 1500 230'/>
    </g>
    <text x='96' y='180' fill='#f8fafc' font-family='Space Grotesk, sans-serif' font-size='64' font-weight='700'>${title}</text>
    <text x='96' y='240' fill='#94a3b8' font-family='Space Grotesk, sans-serif' font-size='30'>Systems Architecture Case</text>
  </svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export const projectItems: ProjectItem[] = [
  {
    slug: "cortexshield-enterprise-risk-intelligence",
    caseStudySlug: "cortexshield-enterprise-risk-intelligence",
    category: "Risk Intelligence",
    title: "CortexShield",
    description:
      "Built an AI-powered enterprise risk intelligence platform that ingests events in real time and outputs explainable decisions for fraud, compliance, insider threat, and financial anomaly detection.",
    tags: ["FastAPI", "Kafka", "PostgreSQL", "PyTorch", "Neo4j", "Kubernetes"],
    imageUrl: makeProjectVisual("CortexShield", "#0f766e", "#0f172a"),
    imageAlt: "CortexShield enterprise risk intelligence architecture visual",
    role: "AI Systems Architect",
    year: "2026",
    impact: "Unified real-time risk decisions with explainability and reporting",
    status: "Production",
    featured: true,
    liveUrl: "/projects"
  },
  {
    slug: "high-scale-distributed-engine",
    caseStudySlug: "high-scale-distributed-engine",
    category: "Fintech",
    title: "Global Settlement Engine",
    description:
      "Engineered a high-throughput payment processing system handling 50k+ transactions per second with sub-100ms latency.",
    tags: ["Rust", "gRPC", "Kubernetes"],
    imageUrl: "/Fintech.jpeg",
    imageAlt: "Fintech mobile dashboard interface",
    role: "Systems Architect",
    year: "2025",
    impact: "-85% latency, 99.999% data integrity",
    status: "Production",
    featured: true,
    liveUrl: "/projects",
    githubUrl: "https://github.com/paschal-0"
  },
  {
    slug: "prepool",
    caseStudySlug: "prepool",
    category: "Prediction Markets",
    title: "Prepool",
    description:
      "Built a prediction markets product focused on user experience, fast market resolution, and pooled-liquidity execution.",
    tags: ["Solidity", "TypeScript", "Chainlink", "Next.js"],
    imageUrl: "/Preepool.png",
    imageAlt: "Prepool prediction markets architecture",
    role: "Technical Architect",
    year: "2025",
    impact: "Improved market interaction speed and execution clarity",
    status: "Scaling",
    featured: true,
    liveUrl: "/projects",
    githubUrl: "https://github.com/paschal-0"
  },
  {
    slug: "navilynx-fleet-platform",
    caseStudySlug: "navilynx-fleet-platform",
    category: "Fleet",
    title: "Navilynx Fleet Platform",
    description:
      "Built a multi-tenant fleet SaaS that transmits real-time vehicle telemetry to operator dashboards for dispatch and control.",
    tags: ["Next.js", "Node.js", "PostgreSQL", "Mapbox"],
    imageUrl: "/Navilynx.png",
    imageAlt: "Navilynx fleet telemetry SaaS interface",
    role: "Product Engineer",
    year: "2025",
    impact: "Live vehicle-to-dashboard telemetry with tenant isolation",
    status: "Production",
    featured: true,
    liveUrl: "/projects"
  },
  {
    slug: "modulynx-procurement-system",
    caseStudySlug: "modulynx-procurement-system",
    category: "Procurement",
    title: "Modulynx Procurement System",
    description:
      "Developed a workflow platform connecting suppliers, customers, and intermediaries to manage end-to-end procurement operations.",
    tags: ["Node.js", "PostgreSQL", "RBAC", "Multi-tenant"],
    imageUrl: "/Modulynx.png",
    imageAlt: "Modulynx procurement workflow platform interface",
    role: "Systems-Focused Product Engineer",
    year: "2025",
    impact: "Standardized supplier-customer workflows across business units",
    status: "Production",
    featured: true,
    liveUrl: "/projects"
  },
  {
    slug: "petra-stream",
    caseStudySlug: "petra-stream",
    category: "Streaming",
    title: "Petra Stream",
    description:
      "Built a blockchain-oriented streaming platform delivering cinematic playback experiences with resilient real-time infrastructure.",
    tags: ["Next.js", "Node.js", "Redis", "FFmpeg"],
    imageUrl: "/Petra-Stream.png",
    imageAlt: "Petra Stream cinematic streaming architecture visual",
    role: "Infrastructure Builder",
    year: "2025",
    impact: "Cinematic streaming UX with stable low-buffer delivery",
    status: "Live",
    featured: true,
    liveUrl: "/projects"
  },
  {
    slug: "campuse-social-platform",
    caseStudySlug: "campuse-social-platform",
    category: "Social",
    title: "Campuse",
    description:
      "Built a student-first social app that connects campus communities through feeds, groups, events, and real-time interactions.",
    tags: ["React Native", "Node.js", "PostgreSQL", "Socket.IO"],
    imageUrl: makeProjectVisual("Campuse Social", "#3f2a72", "#111827"),
    imageAlt: "Campuse social platform visual",
    role: "Full-Stack Product Engineer",
    year: "2024",
    impact: "Higher student engagement through community-centric features",
    status: "Live",
    featured: true,
    liveUrl: "/projects"
  },
  {
    slug: "tucca-real-time-community",
    caseStudySlug: "tucca-real-time-community",
    category: "Real-Time Systems",
    title: "TUCCA Real-Time Community Platform",
    description:
      "Built a digital church engagement platform to propagate services, announcements, and community activity online in real time.",
    tags: ["WebSocket", "Redis", "Node.js", "React"],
    imageUrl: "/Tucca.png",
    imageAlt: "TUCCA church community platform interface",
    role: "Backend Architect",
    year: "2024",
    impact: "Expanded online participation across church activities",
    status: "Production",
    featured: false,
    liveUrl: "/projects"
  },
  {
    slug: "high-concurrency-payment-gateway",
    caseStudySlug: "high-concurrency-payment-gateway",
    category: "Fintech",
    title: "High-Concurrency Payment Gateway",
    description:
      "Designed a distributed payment gateway handling burst loads with strong consistency requirements.",
    tags: ["Go", "PostgreSQL", "Redis"],
    imageUrl: "/Payment gateway.png",
    imageAlt: "High-concurrency payment gateway dashboard visual",
    role: "Lead Backend Engineer",
    year: "2024",
    impact: "Sustained 50k+ TPS in peak windows",
    status: "Case Study",
    featured: false,
    githubUrl: "https://github.com/paschal-0"
  },
  {
    slug: "supply-chain-optimizer",
    caseStudySlug: "supply-chain-optimizer",
    category: "Logistics",
    title: "Supply Chain Optimizer",
    description:
      "Created real-time logistics tracking and routing optimization services with event-driven orchestration.",
    tags: ["Rust", "AWS Lambda", "Next.js"],
    imageUrl: "/Logistics.png",
    imageAlt: "Logistics supply chain optimization interface",
    role: "Systems Engineer",
    year: "2024",
    impact: "Reduced route inefficiency by 29%",
    status: "Production",
    featured: false
  },
  {
    slug: "liquidity-defi-protocol",
    caseStudySlug: "liquidity-defi-protocol",
    category: "Web3",
    title: "Liquidity DeFi Protocol",
    description:
      "Engineered smart contract liquidity primitives and routing for cross-chain trade execution.",
    tags: ["Solidity", "TypeScript", "Hardhat"],
    imageUrl: "/DeFi.png",
    imageAlt: "DeFi liquidity protocol architecture visual",
    role: "Blockchain Engineer",
    year: "2024",
    impact: "Lowered slippage variance across chains",
    status: "Scaling",
    featured: false
  },
  {
    slug: "edge-computing-node",
    caseStudySlug: "edge-computing-node",
    category: "Infrastructure",
    title: "Edge Computing Node",
    description:
      "Built low-latency edge infrastructure components optimized for high-frequency event processing.",
    tags: ["Rust", "Docker", "Wasm"],
    imageUrl: makeProjectVisual("Edge Computing Node", "#0f766e", "#1f2937"),
    imageAlt: "Edge computing node visual",
    role: "Infrastructure Engineer",
    year: "2023",
    impact: "Achieved <50ms API edge latency",
    status: "Production",
    featured: false
  },
  {
    slug: "custom-linux-kernel-module",
    caseStudySlug: "custom-linux-kernel-module",
    category: "Systems",
    title: "Custom Linux Kernel Module",
    description:
      "Implemented kernel-level networking optimizations for enterprise packet-processing workloads.",
    tags: ["C", "Assembly", "Linux"],
    imageUrl: "/linux.png",
    imageAlt: "Custom Linux kernel module interface and architecture visual",
    role: "Systems Engineer",
    year: "2023",
    impact: "Cut packet processing overhead by 22%",
    status: "Case Study",
    featured: false
  },
  {
    slug: "global-inventory-engine",
    caseStudySlug: "global-inventory-engine",
    category: "E-commerce",
    title: "Global Inventory Engine",
    description:
      "Designed event-sourced inventory services for distributed retail operations and reconciliation.",
    tags: ["Kafka", "Node.js", "Kubernetes"],
    imageUrl: makeProjectVisual("Global Inventory Engine", "#78350f", "#1f2937"),
    imageAlt: "Global inventory engine visual",
    role: "Backend Engineer",
    year: "2023",
    impact: "Reduced stock sync conflicts by 48%",
    status: "Production",
    featured: false
  }
];

export const projectFilters = [
  "All Projects",
  "Risk Intelligence",
  "Fintech",
  "Fleet",
  "Procurement",
  "Streaming",
  "Social",
  "Prediction Markets",
  "Real-Time Systems",
  "Web3",
  "Logistics",
  "Infrastructure",
  "Systems",
  "E-commerce"
];

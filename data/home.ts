export type FeaturedProject = {
  title: string;
  description: string;
  tags: string[];
  imageUrl: string;
  caseStudySlug: string;
  liveUrl?: string;
  githubUrl?: string;
  reverse?: boolean;
};

export type ImpactMetric = {
  value: string;
  label: string;
  body: string;
  highlighted: boolean;
};

export const homeBrands = ["FINTECH.OS", "BLOCKCHAIN_CO", "STRATOS", "CORE_SYSTEMS", "NEXUS"];

export const featuredProjects: FeaturedProject[] = [
  {
    title: "Global Settlement Engine",
    description:
      "Engineered a high-throughput payment processing system handling 50k+ transactions per second with sub-100ms latency. Implemented event-sourcing and CQRS patterns for absolute financial consistency.",
    tags: ["Rust", "gRPC", "Kubernetes"],
    imageUrl: "/Fintech.jpeg",
    caseStudySlug: "high-scale-distributed-engine",
    liveUrl: "/projects",
    githubUrl: "https://github.com/paschal-0"
  },
  {
    title: "Prepool Prediction Markets",
    description:
      "Built a prediction markets platform designed for better user experience, clearer market flows, and more reliable pooled-liquidity execution.",
    tags: ["Solidity", "TypeScript", "Chainlink"],
    imageUrl: "/Preepool.png",
    caseStudySlug: "prepool",
    liveUrl: "/projects",
    githubUrl: "https://github.com/paschal-0",
    reverse: true
  }
];

export const impactMetrics: ImpactMetric[] = [
  {
    value: "99.99%",
    label: "Uptime Guaranteed",
    body: "For mission-critical fintech infrastructure across global regions.",
    highlighted: true
  },
  {
    value: "1.5M+",
    label: "Users Scaled",
    body: "Handling concurrent growth spurts without service degradation.",
    highlighted: false
  },
  {
    value: "$2M+",
    label: "TVL Secured",
    body: "Processed through smart contract layers and proprietary settlement rails.",
    highlighted: true
  },
  {
    value: "<50ms",
    label: "Avg Latency",
    body: "Edge-optimized API responses for a seamless global user experience.",
    highlighted: false
  }
];

import { projectItems, type ProjectItem } from "@/data/projects";

export type CaseStudyMetric = {
  label: string;
  value: string;
  progress?: number;
};

export type CaseStudyDecision = {
  title: string;
  description: string;
};

export type CaseStudyChallenge = {
  title: string;
  description: string;
  critical?: boolean;
};

export type CaseStudy = {
  slug: string;
  projectTitle: string;
  category: string;
  heroTitle: string;
  heroBadge: string;
  heroImage: string;
  heroImageAlt: string;
  problemStatement: string;
  businessContext: string[];
  architectureOverview: string;
  architectureFigure: string;
  architectureDiagramImage: string;
  architectureDiagramAlt: string;
  impactMetrics: CaseStudyMetric[];
  coreStack: string[];
  keyDecisions: CaseStudyDecision[];
  challenges: CaseStudyChallenge[];
  lessons: string[];
  nextSlug: string;
};

const projectBySlug = new Map(projectItems.map((project) => [project.caseStudySlug, project]));

function buildBaseCaseStudy(project: ProjectItem): Omit<CaseStudy, "nextSlug"> {
  return {
    slug: project.caseStudySlug,
    projectTitle: project.title,
    category: project.category,
    heroTitle: `Systems Architecture: ${project.title}`,
    heroBadge: `${project.category} - ${project.role}`,
    heroImage: project.imageUrl,
    heroImageAlt: project.imageAlt,
    problemStatement: `Design and deploy a resilient architecture for ${project.title} with measurable product outcomes.`,
    businessContext: [
      `${project.title} targeted specific delivery constraints inside ${project.category.toLowerCase()} workflows.`,
      `The build required balancing speed, reliability, and maintainability while shipping continuously in ${project.year}.`
    ],
    architectureOverview:
      "The platform uses modular services, clear boundaries, and observability-driven operations to remain stable at scale.",
    architectureFigure:
      "Fig 1.0: Service-oriented architecture with telemetry, controlled scaling, and fault-tolerant components.",
    architectureDiagramImage: project.imageUrl,
    architectureDiagramAlt: `${project.title} architecture visual`,
    impactMetrics: [
      { label: "Primary Impact", value: project.impact, progress: 72 },
      { label: "Project Year", value: project.year },
      { label: "Delivery Status", value: project.status }
    ],
    coreStack: project.tags,
    keyDecisions: [
      {
        title: "01. Domain-Driven Service Boundaries",
        description:
          "Defined clear service ownership to avoid tight coupling and keep delivery predictable."
      },
      {
        title: "02. Observability from Day One",
        description:
          "Introduced metrics and traceability early so regressions were visible before scale increased."
      }
    ],
    challenges: [
      {
        title: "Reliability vs. Delivery Speed",
        description:
          "Balanced rapid iteration with hardened deployment guardrails and staged rollout controls.",
        critical: true
      },
      {
        title: "Operational Complexity",
        description:
          "Reduced operational risk through reusable deployment patterns and incident runbooks."
      }
    ],
    lessons: [
      "Architecture choices should map directly to measurable product and business outcomes.",
      "Observability and rollback design matter as much as feature velocity."
    ]
  };
}

type CaseStudyOverride = Partial<Omit<CaseStudy, "slug" | "projectTitle" | "category" | "nextSlug">>;

const caseStudyOverrides: Record<string, CaseStudyOverride> = {
  "cortexshield-enterprise-risk-intelligence": {
    heroTitle: "CortexShield Enterprise Risk Intelligence Platform",
    heroBadge: "AI Risk Intelligence - Event-Driven Detection",
    problemStatement:
      "Designing a production-grade platform that can score fraud, compliance, insider threat, and financial anomalies in real time while preserving explainability and auditability.",
    businessContext: [
      "Banks, insurers, and enterprise operators needed one intelligence layer to unify fragmented risk workflows and reduce delayed manual reviews.",
      "CortexShield had to ingest high-volume events, produce explainable decisions quickly, and maintain governance controls for regulated environments."
    ],
    architectureOverview:
      "CortexShield uses an API gateway and domain microservices for ingestion, feature scoring, orchestration, models, rules, graph analysis, alerts/cases, explainability, reporting, and dashboard BFF. The risk pipeline runs over Kafka with schema governance, outbox reliability patterns, and auditable security controls.",
    architectureFigure:
      "Fig 1.0: Event-driven enterprise risk platform with model inference, graph intelligence, explainability, and case management.",
    impactMetrics: [
      { label: "Decision Latency", value: "Real-time scoring", progress: 82 },
      { label: "Coverage Domains", value: "Fraud, compliance, insider, anomaly" },
      { label: "Explainability", value: "Built-in SHAP/LIME outputs" }
    ],
    coreStack: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Redis",
      "Kafka",
      "Schema Registry",
      "Avro Contracts",
      "Scikit-learn",
      "PyTorch",
      "SHAP/LIME",
      "Neo4j",
      "Celery",
      "Kubernetes",
      "Kustomize",
      "Alembic",
      "Prometheus",
      "OpenTelemetry"
    ],
    keyDecisions: [
      {
        title: "01. Domain-Aligned Microservice Segmentation",
        description:
          "Separated ingestion, risk scoring, orchestration, graph analytics, explainability, and reporting services to keep risk logic composable and independently deployable."
      },
      {
        title: "02. Contract-Governed Event Streaming",
        description:
          "Used Kafka with Schema Registry and Avro-style contracts to enforce schema compatibility and prevent downstream breakage in risk pipelines."
      },
      {
        title: "03. Explainability as a First-Class Output",
        description:
          "Integrated SHAP/LIME explanations into the decision path so analysts and auditors can review model rationale with each risk outcome."
      }
    ],
    challenges: [
      {
        title: "Precision vs. Latency in Live Risk Flows",
        description:
          "Model quality and inference depth had to be balanced with strict real-time response requirements for operational decisioning.",
        critical: true
      },
      {
        title: "Governance in a Multi-Domain Pipeline",
        description:
          "Different risk domains required strict schema controls, audit trails, and reproducible event histories across independently evolving services."
      },
      {
        title: "Operational Reliability Under Continuous Change",
        description:
          "Outbox patterns, structured logging, tokenized auth controls, and CI security gates were required to protect production integrity."
      }
    ],
    lessons: [
      "Event contract governance is essential for scaling ML-driven risk systems safely.",
      "Explainability must ship with decisions, not as an afterthought.",
      "Reliability patterns and security controls need to be embedded into architecture from day one."
    ]
  },
  "high-scale-distributed-engine": {
    heroTitle: "Global Settlement Engine",
    heroBadge: "Fintech Infrastructure - Distributed Core",
    problemStatement:
      "Addressing latency and consistency bottlenecks in a high-volume settlement workflow under sustained transaction pressure.",
    businessContext: [
      "Settlement windows were missing SLA during transaction spikes, forcing manual reconciliation and delayed close-outs.",
      "The redesign had to lift throughput without sacrificing ledger ordering guarantees."
    ],
    architectureOverview:
      "The engine is split into ingestion shards, an ordering sequencer, and durable ledger writers, with idempotency and replay controls on every hop.",
    architectureFigure:
      "Fig 1.0: Event-driven settlement architecture with high-throughput ingestion and deterministic replication.",
    impactMetrics: [
      { label: "Latency Reduction", value: "-85%", progress: 85 },
      { label: "Throughput Capacity", value: "2.5M RPM" },
      { label: "Data Reliability", value: "99.999%" }
    ],
    keyDecisions: [
      {
        title: "01. Runtime Shift to Rust",
        description:
          "Reduced tail-latency spikes caused by GC-heavy workloads and improved predictable execution paths."
      },
      {
        title: "02. Deterministic Replication",
        description:
          "Introduced consensus-backed replication to keep state transitions consistent during failures."
      }
    ],
    challenges: [
      {
        title: "Consistency During Failure Events",
        description:
          "Financial integrity required consistency-first behavior, even when network partitions reduced availability.",
        critical: true
      },
      {
        title: "Operational Hardening",
        description:
          "High throughput made failure scenarios more expensive, so chaos validation became part of release gates."
      }
    ],
    lessons: [
      "In fintech, correctness under pressure outranks raw speed without guardrails.",
      "Storage and messaging architecture define system behavior as much as business logic."
    ]
  },
  prepool: {
    heroTitle: "Prepool Prediction Markets",
    heroBadge: "Web3 Product - Prediction Markets",
    problemStatement:
      "Prepool was built to improve prediction-market user experience with better order flow clarity and more stable execution outcomes.",
    businessContext: [
      "Traders were dropping off because order entry felt opaque and market resolution felt hard to trust.",
      "Prepool needed to make participation feel simple while keeping transparent on-chain settlement."
    ],
    architectureOverview:
      "Prepool pairs intent-based order composition with pooled-liquidity routing and oracle-backed resolution checks to keep fills predictable.",
    architectureFigure:
      "Fig 1.0: Prediction markets architecture with pooled routing, market state engine, and settlement path.",
    impactMetrics: [
      { label: "Interaction Clarity", value: "Improved", progress: 67 },
      { label: "Execution Quality", value: "More consistent" },
      { label: "Market UX", value: "Simplified flows" }
    ],
    keyDecisions: [
      {
        title: "01. UX-First Order Journey",
        description:
          "Reworked market interactions so users understand entry, exposure, and resolution without protocol-level confusion."
      },
      {
        title: "02. Liquidity Pooling Strategy",
        description:
          "Introduced pooled routing to reduce thin-book execution friction and improve confidence in trade outcomes."
      }
    ],
    challenges: [
      {
        title: "Complex Markets, Simple UX",
        description:
          "Balancing sophisticated market mechanics with an approachable interface required tight product-engineering collaboration.",
        critical: true
      },
      {
        title: "Trust in Resolution",
        description:
          "Resolution logic had to be explicit, auditable, and understandable for non-technical users."
      }
    ],
    lessons: [
      "Prediction products scale when mechanics are understandable, not just powerful.",
      "Liquidity design and user trust are deeply connected."
    ]
  },
  "navilynx-fleet-platform": {
    heroTitle: "Navilynx Fleet Platform",
    heroBadge: "Fleet SaaS - Multi-Tenant Telemetry",
    problemStatement:
      "Navilynx was built as a multi-tenant fleet SaaS to transmit real-life vehicle data from the road to operator dashboards in real time.",
    businessContext: [
      "Dispatch teams were flying blind between calls because telematics feeds arrived late and in inconsistent formats.",
      "Navilynx had to support multiple companies on one platform while preserving strict tenant boundaries."
    ],
    architectureOverview:
      "Navilynx normalizes raw vehicle packets, streams them through tenant partitions, and drives trip-state dashboards built for live dispatch decisions.",
    architectureFigure:
      "Fig 1.0: Vehicle-to-platform telemetry pipeline with tenant isolation and dispatch intelligence views.",
    impactMetrics: [
      { label: "Dispatch Responsiveness", value: "-41%", progress: 78 },
      { label: "Data Freshness", value: "Live telemetry" },
      { label: "Tenant Model", value: "Multi-tenant SaaS" }
    ],
    keyDecisions: [
      {
        title: "01. Event-Driven Telemetry Ingestion",
        description:
          "Designed stream ingestion for continuous location and status updates from distributed vehicles."
      },
      {
        title: "02. Tenant-Aware Query Paths",
        description:
          "Separated tenant data at service and cache layers to protect isolation with responsive dashboard performance."
      }
    ],
    challenges: [
      {
        title: "Unstable Connectivity in the Field",
        description:
          "Vehicle network quality varies by route, so data ingest and sync had to tolerate intermittent connectivity.",
        critical: true
      },
      {
        title: "Real-Time at Multi-Tenant Scale",
        description:
          "Maintaining low-latency operational views across tenants required careful stream and query tuning."
      }
    ],
    lessons: [
      "Live operations tools succeed when data freshness is trustworthy.",
      "Tenant boundaries should be designed into architecture, not added later."
    ]
  },
  "modulynx-procurement-system": {
    heroTitle: "Modulynx Procurement System",
    heroBadge: "B2B Workflow Platform - Procurement Network",
    problemStatement:
      "Modulynx was built to connect suppliers and customers, including intermediary workflows, inside one business-ready procurement system.",
    businessContext: [
      "RFQs, approvals, and supplier handoffs were scattered across spreadsheets, email threads, and chat channels.",
      "The platform had to coordinate supplier-customer workflows, including intermediary steps, inside one auditable flow."
    ],
    architectureOverview:
      "Modulynx models procurement as a workflow graph from request to fulfillment, with role-driven transitions and traceable approval checkpoints.",
    architectureFigure:
      "Fig 1.0: Supplier-intermediary-customer workflow architecture with approval and audit layers.",
    impactMetrics: [
      { label: "Cycle Time", value: "-37%", progress: 73 },
      { label: "Workflow Visibility", value: "End-to-end" },
      { label: "Process Control", value: "Role-governed" }
    ],
    keyDecisions: [
      {
        title: "01. Multi-Role Workflow Modeling",
        description:
          "Mapped supplier, intermediary, and customer states into deterministic transitions with ownership rules."
      },
      {
        title: "02. Auditability by Default",
        description:
          "Embedded trace points across approvals and handoffs to support compliance and decision accountability."
      }
    ],
    challenges: [
      {
        title: "Process Diversity Across Businesses",
        description:
          "Different organizations followed different procurement rhythms, so flexibility had to coexist with control.",
        critical: true
      },
      {
        title: "Approval Bottlenecks",
        description:
          "Automated escalation and workflow routing were required to prevent stalled transactions."
      }
    ],
    lessons: [
      "Procurement systems must reflect real organizational behavior, not idealized process diagrams.",
      "Workflow clarity often delivers more value than adding more features."
    ]
  },
  "petra-stream": {
    heroTitle: "Petra Stream Platform",
    heroBadge: "Streaming Platform - Cinematic Experience",
    problemStatement:
      "Petra Stream was built to deliver a cinematic streaming experience with blockchain-aware content access and stable playback.",
    businessContext: [
      "Viewers wanted cinema-grade playback while creators demanded modern ownership and access control.",
      "Petra Stream had to protect stream smoothness even when audience size and network conditions changed quickly."
    ],
    architectureOverview:
      "Petra Stream separates the media hot path from entitlement checks, combining adaptive delivery pipelines with blockchain-aware access verification.",
    architectureFigure:
      "Fig 1.0: Streaming architecture with media pipeline, adaptive delivery, and blockchain-aware entitlement checks.",
    impactMetrics: [
      { label: "Stream Stability", value: "99.9%", progress: 88 },
      { label: "Playback Experience", value: "Cinematic quality" },
      { label: "Buffering Events", value: "Reduced" }
    ],
    keyDecisions: [
      {
        title: "01. Adaptive Media Profiles",
        description:
          "Used bitrate ladders and playback strategy tuning to improve quality while protecting startup speed."
      },
      {
        title: "02. Decoupled Access Verification",
        description:
          "Kept entitlement checks off the media hot path to preserve stream performance under concurrency."
      }
    ],
    challenges: [
      {
        title: "Quality vs. Startup Time",
        description:
          "Cinematic quality targets can increase load and startup delay without careful encoding strategy.",
        critical: true
      },
      {
        title: "Access Control at Scale",
        description:
          "Blockchain-linked access models required practical guardrails to avoid user-facing delays."
      }
    ],
    lessons: [
      "Streaming UX is decided in the first few seconds of playback.",
      "Access models should strengthen product value, not degrade playback experience."
    ]
  },
  "campuse-social-platform": {
    heroTitle: "Campuse Student Social App",
    heroBadge: "Social Product - Campus Communities",
    problemStatement:
      "Campuse was built to connect students through community feeds, events, and real-time interactions in a focused campus network.",
    businessContext: [
      "Campus conversations were fragmented across unrelated apps, making clubs, events, and student groups hard to discover.",
      "Campuse needed strong engagement loops without turning the feed into noisy content clutter."
    ],
    architectureOverview:
      "Campuse uses cohort-aware feed ranking, event channels, and real-time interaction rails tuned for student community dynamics.",
    architectureFigure:
      "Fig 1.0: Campus social architecture with community feeds, events, and real-time engagement channels.",
    impactMetrics: [
      { label: "Session Depth", value: "2.4x", progress: 70 },
      { label: "Community Activity", value: "Higher retention" },
      { label: "Interaction Speed", value: "Near real-time" }
    ],
    keyDecisions: [
      {
        title: "01. Community-Centric Feed Design",
        description:
          "Organized content around campus communities and interests to improve relevance and stickiness."
      },
      {
        title: "02. Real-Time Engagement Primitives",
        description:
          "Enabled fast updates for comments, reactions, and event interactions to sustain participation loops."
      }
    ],
    challenges: [
      {
        title: "Relevance vs. Content Volume",
        description:
          "Social growth can reduce relevance if feed ranking is not continuously tuned for user context.",
        critical: true
      },
      {
        title: "Safety and Moderation",
        description:
          "Community trust required moderation workflows as engagement expanded."
      }
    ],
    lessons: [
      "Student social apps grow on relevance and identity, not generic timelines.",
      "Community trust is a product feature, not a support afterthought."
    ]
  },
  "tucca-real-time-community": {
    heroTitle: "TUCCA Real-Time Church Platform",
    heroBadge: "Community Platform - Church Engagement",
    problemStatement:
      "TUCCA was built to propagate church activities online through real-time communication, updates, and community participation.",
    businessContext: [
      "Church announcements and ministry updates were getting lost after physical services ended.",
      "TUCCA needed to keep members connected online through structured communication, live activity, and dependable updates."
    ],
    architectureOverview:
      "TUCCA combines announcement rails, ministry channels, and live interaction streams with moderation and notification workflows.",
    architectureFigure:
      "Fig 1.0: Church engagement architecture with channels, moderation, and real-time activity propagation.",
    impactMetrics: [
      { label: "Message Latency", value: "<120ms", progress: 76 },
      { label: "Engagement Reach", value: "Expanded online participation" },
      { label: "Community Continuity", value: "Always-on" }
    ],
    keyDecisions: [
      {
        title: "01. Channel-Oriented Information Model",
        description:
          "Separated church activities by purpose to keep communication structured and discoverable."
      },
      {
        title: "02. Moderation + Notification Layer",
        description:
          "Built control flows to preserve healthy community conversations while improving update delivery."
      }
    ],
    challenges: [
      {
        title: "Inclusive UX Across Age Groups",
        description:
          "Interface and interaction flows had to remain simple for users with different digital literacy levels.",
        critical: true
      },
      {
        title: "Reliability During Live Moments",
        description:
          "Critical church events required stable real-time behavior with graceful fallback paths."
      }
    ],
    lessons: [
      "Community products succeed when communication clarity is prioritized.",
      "Reliability matters most during shared live moments."
    ]
  },
  "high-concurrency-payment-gateway": {
    heroTitle: "High-Concurrency Payment Gateway",
    heroBadge: "Payments Infrastructure - Burst-Load Processing",
    problemStatement:
      "Built to process heavy transaction bursts with deterministic consistency and low acknowledgment latency.",
    businessContext: [
      "Flash-sale peaks created queue pileups and delayed payment acknowledgments at critical business moments.",
      "The gateway had to prevent duplicates, preserve order, and recover safely from transient failures."
    ],
    architectureOverview:
      "The design uses admission control, priority queues, idempotent processors, and replay-safe state transitions for burst-load resilience.",
    impactMetrics: [
      { label: "Peak Throughput", value: "50k+ TPS", progress: 84 },
      { label: "Consistency", value: "Strong transaction guarantees" },
      { label: "Failure Recovery", value: "Replay-safe" }
    ]
  },
  "supply-chain-optimizer": {
    heroTitle: "Supply Chain Optimizer",
    heroBadge: "Logistics Intelligence - Routing and Tracking",
    problemStatement:
      "Built to reduce route inefficiency with real-time tracking inputs and optimization feedback loops.",
    businessContext: [
      "Logistics managers lacked one real-time view of route health, delay causes, and delivery risk.",
      "The optimizer had to turn movement signals into dispatch actions, not just charts."
    ],
    architectureOverview:
      "It fuses GPS telemetry, warehouse scan events, and optimization outputs into operator controls for practical rerouting decisions.",
    impactMetrics: [
      { label: "Route Inefficiency", value: "-29%", progress: 58 },
      { label: "Tracking Visibility", value: "Near real-time" },
      { label: "Dispatch Intelligence", value: "Improved" }
    ]
  },
  "liquidity-defi-protocol": {
    heroTitle: "Liquidity DeFi Protocol",
    heroBadge: "DeFi Infrastructure - Cross-Chain Execution",
    problemStatement:
      "Built to improve cross-chain liquidity execution and reduce user-facing slippage variability.",
    businessContext: [
      "Fragmented on-chain pools produced erratic fills and inconsistent slippage for traders.",
      "The protocol needed route confidence scoring without slowing execution paths."
    ],
    architectureOverview:
      "The protocol evaluates liquidity paths in real time, scores risk, and executes against guarded routes across chains.",
    impactMetrics: [
      { label: "Slippage Variance", value: "Reduced", progress: 54 },
      { label: "Execution Quality", value: "More stable" },
      { label: "Chain Reach", value: "Multi-chain support" }
    ]
  },
  "edge-computing-node": {
    heroTitle: "Edge Computing Node",
    heroBadge: "Infrastructure - Low-Latency Edge Runtime",
    problemStatement:
      "Built to handle latency-sensitive workloads closer to users while keeping centralized observability.",
    businessContext: [
      "Central region round-trips were too costly for latency-sensitive operations.",
      "The architecture had to move computation closer to users while keeping operational observability centralized."
    ],
    architectureOverview:
      "Stateless workers run at edge points of presence, with tuned runtime profiles and centralized telemetry for control-plane visibility.",
    impactMetrics: [
      { label: "API Latency", value: "<50ms", progress: 80 },
      { label: "Edge Distribution", value: "Expanded node coverage" },
      { label: "Operational Insight", value: "Unified metrics" }
    ]
  },
  "custom-linux-kernel-module": {
    heroTitle: "Custom Linux Kernel Module",
    heroBadge: "Systems Engineering - Kernel Optimization",
    problemStatement:
      "Built to reduce networking overhead for enterprise packet-processing workloads that exceeded userspace optimization limits.",
    businessContext: [
      "Context switching and generic network paths were capping throughput under sustained packet load.",
      "Kernel-space optimization was required to unlock stable gains where userspace tuning had plateaued."
    ],
    architectureOverview:
      "The custom module optimizes packet handling closer to the NIC path, reducing overhead across high-throughput network workloads.",
    impactMetrics: [
      { label: "Processing Overhead", value: "-22%", progress: 44 },
      { label: "Throughput Stability", value: "Improved under load" },
      { label: "Runtime Efficiency", value: "Optimized kernel path" }
    ]
  },
  "global-inventory-engine": {
    heroTitle: "Global Inventory Engine",
    heroBadge: "E-commerce Platform - Event-Sourced Inventory",
    problemStatement:
      "Built to keep multi-region inventory states consistent while reducing sync conflicts across distributed retail systems.",
    businessContext: [
      "Stock counts drifted across storefronts, warehouses, and marketplaces due to concurrent updates.",
      "The inventory core needed replayable event history and reliable reconciliation across regions."
    ],
    architectureOverview:
      "An append-only stock event stream, replay-safe processors, and reconciliation snapshots keep distributed inventory states aligned.",
    impactMetrics: [
      { label: "Stock Sync Conflicts", value: "-48%", progress: 63 },
      { label: "Reconciliation Quality", value: "Improved consistency" },
      { label: "Operational Control", value: "Traceable event history" }
    ]
  }
};

const baseCaseStudies = projectItems.map((project) => {
  const base = buildBaseCaseStudy(project);
  const overrides = caseStudyOverrides[project.caseStudySlug];

  return {
    ...base,
    ...overrides,
    coreStack: overrides?.coreStack ?? base.coreStack,
    impactMetrics: overrides?.impactMetrics ?? base.impactMetrics,
    keyDecisions: overrides?.keyDecisions ?? base.keyDecisions,
    challenges: overrides?.challenges ?? base.challenges,
    lessons: overrides?.lessons ?? base.lessons,
    businessContext: overrides?.businessContext ?? base.businessContext
  };
});

export const caseStudies: CaseStudy[] = baseCaseStudies.map((study, index) => {
  const next = baseCaseStudies[index + 1] ?? baseCaseStudies[0];

  return {
    ...study,
    nextSlug: next.slug
  };
});

export const primaryCaseStudySlug = caseStudies[0]?.slug ?? "high-scale-distributed-engine";

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return caseStudies.find((study) => study.slug === slug);
}

export function getProjectByCaseStudySlug(slug: string): ProjectItem | undefined {
  return projectBySlug.get(slug);
}

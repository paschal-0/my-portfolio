export type Capability = {
  icon: string;
  title: string;
  description: string;
};

export const architectureCapabilities: Capability[] = [
  {
    icon: "dns",
    title: "Distributed Systems",
    description:
      "Designing low-latency high-availability architectures using Go, Rust, and Kafka."
  },
  {
    icon: "cloud",
    title: "Cloud Infrastructure",
    description:
      "Infrastructure as Code expert with AWS, GCP, and Kubernetes orchestration."
  },
  {
    icon: "insights",
    title: "Product Strategy",
    description: "Aligning technical roadmaps with business growth and user-centric value."
  },
  {
    icon: "security",
    title: "Security Architecture",
    description:
      "Implementing zero-trust models and robust encryption protocols at scale."
  },
  {
    icon: "terminal",
    title: "Internal Tooling",
    description: "Empowering developers with CLI tools, CI/CD pipelines, and DX automation."
  },
  {
    icon: "monitoring",
    title: "Observability",
    description: "Full-stack monitoring with Prometheus, Grafana, and tracing suites."
  }
];

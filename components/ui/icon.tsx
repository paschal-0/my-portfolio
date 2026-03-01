import {
  ArrowRight,
  ArrowUpRight,
  Brain,
  BriefcaseBusiness,
  Braces,
  CalendarDays,
  ChartColumn,
  CircleCheck,
  Cloud,
  CloudCog,
  Code2,
  CreditCard,
  DraftingCompass,
  ExternalLink,
  Gauge,
  GitBranch,
  Lightbulb,
  Mail,
  Menu,
  Network,
  Rocket,
  Server,
  Share2,
  Shield,
  Terminal,
  TrendingUp,
  TriangleAlert,
  Workflow,
  X,
  type LucideIcon
} from "lucide-react";
import { cn } from "@/lib/cn";

const iconMap: Record<string, LucideIcon> = {
  arrow_forward: ArrowRight,
  north_east: ArrowUpRight,
  open_in_new: ExternalLink,
  code: Code2,
  check_circle: CircleCheck,
  hub: Network,
  security: Shield,
  speed: Gauge,
  monitoring: ChartColumn,
  rocket_launch: Rocket,
  mail: Mail,
  share: Share2,
  calendar_today: CalendarDays,
  menu: Menu,
  close: X,
  analytics: ChartColumn,
  business_center: BriefcaseBusiness,
  schema: Workflow,
  account_tree: GitBranch,
  code_blocks: Braces,
  warning: TriangleAlert,
  lightbulb: Lightbulb,
  cloud_sync: CloudCog,
  cloud: Cloud,
  dns: Server,
  insights: TrendingUp,
  terminal: Terminal,
  payments: CreditCard,
  psychology: Brain,
  architecture: DraftingCompass
};

type IconProps = {
  name: string;
  className?: string;
  strokeWidth?: number;
};

export function Icon({ name, className, strokeWidth = 2 }: IconProps) {
  const IconComponent = iconMap[name] ?? CircleCheck;

  return (
    <IconComponent
      aria-hidden="true"
      strokeWidth={strokeWidth}
      className={cn("inline-block h-[1em] w-[1em] shrink-0 align-middle", className)}
    />
  );
}

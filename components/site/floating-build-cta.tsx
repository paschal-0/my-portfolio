import Link from "next/link";
import { Icon } from "@/components/ui/icon";

export function FloatingBuildCta() {
  return (
    <Link
      href="/contact"
      className="floating-build-cta"
      aria-label="Start a project discussion"
    >
      <span className="floating-build-cta-icon">
        <Icon name="rocket_launch" />
      </span>
      <span>Let&apos;s Build</span>
    </Link>
  );
}

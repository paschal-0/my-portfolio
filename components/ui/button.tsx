import Link from "next/link";
import { cn } from "@/lib/cn";

type ButtonVariant = "primary" | "secondary";
type ButtonSize = "sm" | "md" | "lg";

const variantClass: Record<ButtonVariant, string> = {
  primary: "bg-primary text-background-dark hover:bg-primary/90",
  secondary: "border border-white/10 bg-white/5 text-slate-100 hover:bg-white/10"
};

const sizeClass: Record<ButtonSize, string> = {
  sm: "px-5 py-2 text-sm font-bold rounded-lg",
  md: "px-8 py-3 text-sm font-bold rounded-xl",
  lg: "px-8 py-4 text-lg font-bold rounded-xl"
};

type ButtonLinkProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
};

export function ButtonLink({
  href,
  children,
  className,
  variant = "primary",
  size = "md"
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={cn("cta-motion transition-all", variantClass[variant], sizeClass[size], className)}
    >
      {children}
    </Link>
  );
}

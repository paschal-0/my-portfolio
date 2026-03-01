import Link from "next/link";
import { Icon } from "@/components/ui/icon";

type SiteFooterProps = {
  showAvailability?: boolean;
};

export function SiteFooter({ showAvailability = false }: SiteFooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-case-border-dark bg-case-background-dark/50 px-6 py-10 md:px-8">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">
        <div className="flex items-center gap-3">
          <Icon name="architecture" className="text-primary/70" />
          <span className="text-sm font-medium text-slate-500">&copy; {year} Paschal Okafor</span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 text-sm md:gap-6">
          <Link className="text-slate-500 transition-colors hover:text-primary" href="/projects">
            Projects
          </Link>
          <Link className="text-slate-500 transition-colors hover:text-primary" href="/skills">
            Skills
          </Link>
          <Link
            className="text-slate-500 transition-colors hover:text-primary"
            href="/case-studies"
          >
            Case Study
          </Link>
          <a
            className="text-slate-500 transition-colors hover:text-primary"
            href="https://github.com/paschal-0"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          <a
            className="text-slate-500 transition-colors hover:text-primary"
            href="https://www.linkedin.com/in/paschal-okafor-b38a36291?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
        </div>

        {showAvailability ? (
          <div className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
            <span className="text-sm font-medium text-slate-500">Available for new projects</span>
          </div>
        ) : null}
      </div>
    </footer>
  );
}

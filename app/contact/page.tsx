import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/contact-form";
import { ParallaxAtmosphere } from "@/components/motion/parallax-atmosphere";
import { Icon } from "@/components/ui/icon";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";

export const metadata: Metadata = {
  title: "Contact & Collaboration | Paschal Okafor"
};

export default function ContactPage() {
  return (
    <div className="page-shell page-contact relative flex min-h-screen w-full flex-col overflow-x-hidden bg-case-background-dark text-slate-100">
      <ParallaxAtmosphere tone="contact" />
      <div className="layout-container flex h-full grow flex-col">
        <SiteHeader active="contact" />

        <main className="flex flex-1 flex-col items-center">
          <div className="w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-12 md:py-20">
            <div className="mb-14 flex flex-wrap gap-8 sm:mb-20 sm:gap-12 lg:flex-nowrap lg:gap-16">
              <div className="w-full flex-1" data-reveal="left">
                <h1 className="mb-6 text-4xl font-black leading-tight tracking-tighter text-slate-100 sm:text-5xl md:text-6xl">
                  Let&apos;s build the <span className="text-primary">next system.</span>
                </h1>
                <p className="mb-10 max-w-md text-base font-normal leading-relaxed text-slate-400 sm:text-lg">
                  Open for systems architecture consulting and high-impact product engineering
                  collaborations. I help founders scale from zero to one with resilient foundations.
                </p>

                <div className="space-y-4">
                  <a
                    href="mailto:paschalokafor450@gmail.com"
                    className="group flex items-center gap-4 rounded-xl border border-case-border-dark bg-neutral-dark p-5 transition-all hover:border-primary/50 hover:bg-primary/5"
                  >
                    <div className="text-primary transition-transform group-hover:scale-110">
                      <Icon name="mail" className="text-3xl" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs font-bold uppercase tracking-widest text-slate-400">Email</span>
                      <span className="break-all text-base font-medium text-slate-100 sm:text-lg sm:break-normal">paschalokafor450@gmail.com</span>
                    </div>
                  </a>

                  <a
                    href="https://www.linkedin.com/in/paschal-okafor-b38a36291?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center gap-4 rounded-xl border border-case-border-dark bg-neutral-dark p-5 transition-all hover:border-primary/50 hover:bg-primary/5"
                  >
                    <div className="text-primary transition-transform group-hover:scale-110">
                      <Icon name="share" className="text-3xl" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs font-bold uppercase tracking-widest text-slate-400">
                        LinkedIn
                      </span>
                      <span className="break-all text-base font-medium text-slate-100 sm:text-lg sm:break-normal">
                        linkedin.com/in/paschal-okafor-b38a36291
                      </span>
                    </div>
                  </a>

                  <a
                    href="https://github.com/paschal-0"
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center gap-4 rounded-xl border border-case-border-dark bg-neutral-dark p-5 transition-all hover:border-primary/50 hover:bg-primary/5"
                  >
                    <div className="text-primary transition-transform group-hover:scale-110">
                      <Icon name="code" className="text-3xl" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs font-bold uppercase tracking-widest text-slate-400">GitHub</span>
                      <span className="break-all text-base font-medium text-slate-100 sm:text-lg sm:break-normal">github.com/paschal-0</span>
                    </div>
                  </a>
                </div>
              </div>

              <div className="signature-card w-full flex-1 rounded-xl border border-case-border-dark bg-neutral-dark p-5 shadow-2xl sm:p-8" data-reveal="right">
                <h2 className="mb-6 text-2xl font-bold text-slate-100">Send a Message</h2>
                <ContactForm />
              </div>
            </div>

            <div className="border-t border-case-border-dark pt-16" data-reveal="up">
              <div className="mb-10 flex flex-col items-center text-center">
                <h2 className="mb-4 text-2xl font-bold text-slate-100 sm:text-3xl">Book a Strategy Session</h2>
                <p className="max-w-md text-slate-400">
                  Prefer a face-to-face? Select a slot for a 15-minute discovery call to discuss
                  your project requirements.
                </p>
              </div>

              <div className="signature-card relative h-[360px] w-full overflow-hidden rounded-xl border border-case-border-dark bg-neutral-dark/30 p-3 backdrop-blur-sm sm:h-[460px] sm:p-4 lg:h-[600px]">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <Icon name="calendar_today" className="mb-4 text-6xl text-primary/40" />
                    <p className="font-medium text-slate-500">Calendly Integration Interface</p>
                    <p className="text-sm text-slate-600">Scheduled available for Q3 2024</p>
                  </div>
                </div>
                <div className="flex h-full w-full items-center justify-center rounded-lg border border-dashed border-case-border-dark bg-case-background-dark/50">
                  <p className="break-all px-4 text-center font-mono text-xs uppercase tracking-widest text-primary/60 sm:text-sm">
                    Calendly.com/paschal-okafor/discovery
                  </p>
                </div>
              </div>
            </div>
          </div>
        </main>

        <SiteFooter showAvailability />
      </div>
    </div>
  );
}

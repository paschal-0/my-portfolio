"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";

type AtmosphereTone =
  | "home"
  | "projects"
  | "architecture"
  | "case-studies"
  | "contact"
  | "skills";

type ParallaxAtmosphereProps = {
  tone: AtmosphereTone;
  className?: string;
};

export function ParallaxAtmosphere({ tone, className }: ParallaxAtmosphereProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobileViewport = window.matchMedia("(max-width: 768px)").matches;
    if (prefersReduced || isMobileViewport) return;

    let mouseX = 0;
    let mouseY = 0;
    let currentX = 0;
    let currentY = 0;
    let frame = 0;

    const onPointerMove = (event: PointerEvent) => {
      mouseX = (event.clientX / window.innerWidth - 0.5) * 30;
      mouseY = (event.clientY / window.innerHeight - 0.5) * 30;
    };

    const onScroll = () => {
      const scrollShift = window.scrollY * -0.02;
      node.style.setProperty("--atmo-scroll", `${scrollShift}px`);
    };

    const animate = () => {
      currentX += (mouseX - currentX) * 0.08;
      currentY += (mouseY - currentY) * 0.08;
      node.style.setProperty("--atmo-x", `${currentX}px`);
      node.style.setProperty("--atmo-y", `${currentY}px`);
      frame = window.requestAnimationFrame(animate);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    frame = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div
      aria-hidden
      ref={ref}
      className={cn("parallax-atmosphere", `parallax-atmosphere-${tone}`, className)}
    >
      <div className="parallax-orb parallax-orb-a" />
      <div className="parallax-orb parallax-orb-b" />
      <div className="parallax-grid" />
    </div>
  );
}

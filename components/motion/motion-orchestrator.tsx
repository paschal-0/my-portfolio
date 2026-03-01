"use client";

import { useEffect, useRef } from "react";

export function MotionOrchestrator() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hasFinePointer = window.matchMedia("(pointer: fine)").matches;
    const cursorEl = cursorRef.current;

    if (!cursorEl || prefersReduced || !hasFinePointer) {
      return;
    }

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let currentX = targetX;
    let currentY = targetY;
    let isActive = false;
    let frame = 0;

    const update = () => {
      currentX += (targetX - currentX) * 0.14;
      currentY += (targetY - currentY) * 0.14;
      cursorEl.style.transform = `translate3d(${currentX - 120}px, ${currentY - 120}px, 0)`;
      cursorEl.style.opacity = isActive ? "1" : "0";
      frame = window.requestAnimationFrame(update);
    };

    const handleMove = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      isActive = true;
    };

    const handleLeave = () => {
      isActive = false;
    };

    const handleDown = () => {
      cursorEl.classList.add("cursor-glow-active");
    };

    const handleUp = () => {
      cursorEl.classList.remove("cursor-glow-active");
    };

    frame = window.requestAnimationFrame(update);
    window.addEventListener("pointermove", handleMove, { passive: true });
    window.addEventListener("pointerdown", handleDown, { passive: true });
    window.addEventListener("pointerup", handleUp, { passive: true });
    window.addEventListener("blur", handleLeave);
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerdown", handleDown);
      window.removeEventListener("pointerup", handleUp);
      window.removeEventListener("blur", handleLeave);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const observed = new WeakSet<Element>();
    const revealSelector = "[data-reveal]";

    if (prefersReduced) {
      document.querySelectorAll(revealSelector).forEach((el) => el.classList.add("reveal-in"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const element = entry.target as HTMLElement;
          if (!entry.isIntersecting) continue;

          element.classList.add("reveal-in");
          const keepObserving = element.dataset.revealOnce === "false";
          if (!keepObserving) observer.unobserve(element);
        }
      },
      { threshold: 0.16, rootMargin: "0px 0px -8% 0px" }
    );

    const observeTargets = () => {
      document.querySelectorAll(revealSelector).forEach((element) => {
        if (observed.has(element)) return;
        observed.add(element);
        observer.observe(element);
      });
    };

    observeTargets();
    const mutationObserver = new MutationObserver(observeTargets);
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      mutationObserver.disconnect();
      observer.disconnect();
    };
  }, []);

  return <div aria-hidden className="cursor-glow" ref={cursorRef} />;
}

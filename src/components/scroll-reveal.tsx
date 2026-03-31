"use client";

import type { ReactNode } from "react";
import { useEffect, useRef } from "react";

type ScrollRevealProps = {
  children: ReactNode;
  className?: string;
  selector?: string;
  stagger?: number;
  distance?: number;
};

export function ScrollReveal({
  children,
  className,
  selector = "[data-reveal]",
  stagger = 0.1,
  distance = 26,
}: ScrollRevealProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let mounted = true;
    let revert = () => {};

    void (async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");

      if (!mounted || !rootRef.current) {
        return;
      }

      gsap.registerPlugin(ScrollTrigger);

      const context = gsap.context(() => {
        const targets = gsap.utils.toArray<HTMLElement>(selector);

        if (targets.length === 0) {
          return;
        }

        gsap.from(targets, {
          y: distance,
          opacity: 0,
          duration: 0.78,
          ease: "power3.out",
          stagger,
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top 82%",
            once: true,
          },
        });
      }, rootRef);

      revert = () => context.revert();
    })();

    return () => {
      mounted = false;
      revert();
    };
  }, [distance, selector, stagger]);

  return (
    <div ref={rootRef} className={className}>
      {children}
    </div>
  );
}

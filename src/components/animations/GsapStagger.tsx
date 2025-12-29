"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type Props = {
  children: React.ReactNode;
  className?: string;
  itemSelector?: string;
  y?: number;
  duration?: number;
  stagger?: number;
  once?: boolean;
};

export function GsapStagger({
  children,
  className,
  itemSelector = "[data-gsap-item]",
  y = 18,
  duration = 0.7,
  stagger = 0.08,
  once = true,
}: Props) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!ref.current) return;

    const reduceMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion) return;

    gsap.registerPlugin(ScrollTrigger);

    const root = ref.current;

    const ctx = gsap.context(() => {
      const items = Array.from(root.querySelectorAll(itemSelector));
      if (items.length === 0) return;

      gsap.set(items, { opacity: 0, y });

      gsap.to(items, {
        opacity: 1,
        y: 0,
        duration,
        stagger,
        ease: "power2.out",
        scrollTrigger: {
          trigger: root,
          start: "top 82%",
          once,
        },
        clearProps: "transform",
      });
    }, ref);

    return () => ctx.revert();
  }, [itemSelector, y, duration, stagger, once]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type Props = {
  children: React.ReactNode;
  className?: string;
  y?: number;
  duration?: number;
  delay?: number;
  once?: boolean;
  triggerOnScroll?: boolean;
};

export function GsapReveal({
  children,
  className,
  y = 18,
  duration = 0.8,
  delay = 0,
  once = true,
  triggerOnScroll = true,
}: Props) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!ref.current) return;

    const reduceMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion) return;

    gsap.registerPlugin(ScrollTrigger);

    const el = ref.current;

    const ctx = gsap.context(() => {
      const base = {
        opacity: 0,
        y,
      };

      gsap.set(el, base);

      const tween = gsap.to(el, {
        opacity: 1,
        y: 0,
        duration,
        delay,
        ease: "power2.out",
        clearProps: "transform",
      });

      if (triggerOnScroll) {
        ScrollTrigger.create({
          trigger: el,
          start: "top 80%",
          onEnter: () => tween.play(0),
          onLeaveBack: () => {
            if (!once) tween.pause(0);
          },
          once,
        });

        tween.pause(0);
      }
    }, ref);

    return () => ctx.revert();
  }, [y, duration, delay, once, triggerOnScroll]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

"use client";
import { useEffect, useRef } from "react";
import { animate, inView } from "motion";
import { useReducedMotion } from "motion/react";
export function Reveal({ children }: { children: React.ReactNode }) {
  const el = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  useEffect(() => {
    const node = el.current;
    if (
      !node ||
      reduce ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    return inView(node, () => {
      animate(
        node,
        { transform: ["translateY(12px)", "translateY(0)"] },
        { duration: 0.38 },
      );
    });
  }, [reduce]);
  return <div ref={el}>{children}</div>;
}

"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Fade + small slide as content enters the viewport. One IntersectionObserver per
 * element, disconnected after the first reveal (no scroll listeners). Reduced-motion
 * users get the content immediately: the global prefers-reduced-motion rule in
 * globals.css collapses the transition to ~0ms.
 */
export default function Reveal({
  children,
  className = "",
  delay = 0,
  from = "up",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** Direction the content travels in from. */
  from?: "up" | "left" | "right" | "none";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      // Trigger slightly before the element is fully in view so the motion finishes
      // while the reader is looking at it, not after.
      { threshold: 0.1, rootMargin: "0px 0px -6% 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const hidden = {
    up: "translate-y-6 opacity-0",
    left: "-translate-x-6 opacity-0",
    right: "translate-x-6 opacity-0",
    none: "opacity-0",
  }[from];

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms`, transitionTimingFunction: "var(--ease-out-soft)" }}
      className={`transition-[opacity,transform] duration-700 ${
        visible ? "translate-x-0 translate-y-0 opacity-100" : hidden
      } ${className}`}
    >
      {children}
    </div>
  );
}

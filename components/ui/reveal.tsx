"use client";

import { useEffect, useRef, useState } from "react";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: 0 | 1 | 2 | 3;
};

export function Reveal({ children, className = "", delay = 0 }: RevealProps) {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const target = ref.current;
    if (target == null) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.2,
        rootMargin: "0px 0px -10% 0px"
      }
    );

    observer.observe(target);

    return () => observer.disconnect();
  }, []);

  const delayClass = delay > 0 ? "reveal-delay-" + delay : "";
  const stateClass = visible ? "in-view" : "";

  return (
    <div ref={ref} className={["reveal", delayClass, stateClass, className].join(" ").trim()}>
      {children}
    </div>
  );
}

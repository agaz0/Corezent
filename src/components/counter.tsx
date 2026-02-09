"use client";

import { useEffect, useRef, useState } from "react";

function parseValue(value: string) {
  const digits = value.replace(/[^0-9]/g, "");
  const suffix = value.replace(/[0-9]/g, "");
  return { number: Number(digits || 0), suffix };
}

export function Counter({ value }: { value: string }) {
  const [display, setDisplay] = useState("0");
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const { number, suffix } = parseValue(value);

    let animationFrame: number;
    let start: number | null = null;

    const animate = (timestamp: number) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / 900, 1);
      const current = Math.round(progress * number);
      setDisplay(`${current}${suffix}`);
      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          animationFrame = requestAnimationFrame(animate);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(animationFrame);
    };
  }, [value]);

  return (
    <div ref={ref} className="font-display text-3xl font-semibold">
      {display}
    </div>
  );
}

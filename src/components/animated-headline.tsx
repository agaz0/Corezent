"use client";

import { useEffect, useState } from "react";

export function AnimatedHeadline({ text }: { text: string }) {
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      index += 1;
      setDisplayed(text.slice(0, index));
      if (index >= text.length) {
        clearInterval(interval);
      }
    }, 18);

    return () => clearInterval(interval);
  }, [text]);

  return (
    <span>
      {displayed}
      <span className="ml-1 inline-block h-6 w-[2px] animate-pulse bg-cm-accent align-middle" />
    </span>
  );
}

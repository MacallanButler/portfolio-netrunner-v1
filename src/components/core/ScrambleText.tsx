"use client";

import React, { useState, useRef, useCallback, useEffect } from "react";
import { useReducedMotion } from "framer-motion";

const GLYPHS = "!@#$%^&*<>[]{}~/\\01";

interface ScrambleTextProps {
  text: string;
  className?: string;
  triggerOnHover?: boolean;
}

export function ScrambleText({
  text,
  className = "",
  triggerOnHover = true,
}: ScrambleTextProps) {
  const [displayText, setDisplayText] = useState(text);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const shouldReduceMotion = useReducedMotion();

  // Keep displayText in sync if text prop updates
  useEffect(() => {
    setDisplayText(text);
  }, [text]);

  const scramble = useCallback(() => {
    if (shouldReduceMotion) return;

    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    let iteration = 0;
    const maxIterations = 5;

    intervalRef.current = setInterval(() => {
      setDisplayText(() =>
        text
          .split("")
          .map((char, index) => {
            if (char === " ") return " ";
            if (index < iteration) {
              return text[index];
            }
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join("")
      );

      iteration += 1;

      if (iteration > maxIterations) {
        if (intervalRef.current) {
          clearInterval(intervalRef.current);
          intervalRef.current = null;
        }
        setDisplayText(text);
      }
    }, 28);
  }, [text, shouldReduceMotion]);

  useEffect(() => {
    return () => {
      const activeInterval = intervalRef.current;
      if (activeInterval) {
        clearInterval(activeInterval);
      }
    };
  }, []);

  return (
    <span
      className={className}
      onMouseEnter={triggerOnHover ? scramble : undefined}
    >
      {displayText}
    </span>
  );
}

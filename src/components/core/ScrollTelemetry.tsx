"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { usePathname } from "next/navigation";

export function ScrollTelemetry() {
  const pathname = usePathname();
  const [isScrollable, setIsScrollable] = useState(false);
  const pxRef = useRef<HTMLSpanElement>(null);
  const percentRef = useRef<HTMLSpanElement>(null);
  const statusRef = useRef<HTMLSpanElement>(null);

  // High-performance Framer Motion scroll tracking
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 400,
    damping: 35,
    restDelta: 0.001,
  });

  // Passive RAF-based scroll listener for zero-render DOM text updates
  useEffect(() => {
    let animationFrameId: number;

    const checkScrollable = () => {
      const scrollHeight = document.documentElement.scrollHeight;
      const clientHeight = document.documentElement.clientHeight;
      const canScroll = scrollHeight > clientHeight + 40;
      setIsScrollable(canScroll);
    };

    checkScrollable();
    window.addEventListener("resize", checkScrollable);

    const updateTelemetry = () => {
      const scrollY = window.scrollY || window.pageYOffset || 0;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const rawPercent = Math.min(100, Math.max(0, Math.round((scrollY / maxScroll) * 100)));
      const paddedPx = Math.round(scrollY).toString().padStart(4, "0");
      const paddedPercent = rawPercent.toString().padStart(2, "0");

      if (pxRef.current) {
        pxRef.current.textContent = `${paddedPx}PX`;
      }
      if (percentRef.current) {
        percentRef.current.textContent = `${paddedPercent}%`;
      }
      if (statusRef.current) {
        if (rawPercent >= 99) {
          statusRef.current.textContent = "TERMINUS";
        } else if (rawPercent > 0) {
          statusRef.current.textContent = "TRACKING";
        } else {
          statusRef.current.textContent = "ORIGIN";
        }
      }
    };

    const handleScroll = () => {
      cancelAnimationFrame(animationFrameId);
      animationFrameId = requestAnimationFrame(updateTelemetry);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    updateTelemetry();

    // Check again after a delay in case dynamic content loaded
    const timeout = setTimeout(checkScrollable, 400);

    return () => {
      window.removeEventListener("resize", checkScrollable);
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(animationFrameId);
      clearTimeout(timeout);
    };
  }, [pathname]);

  if (!isScrollable) return null;

  return (
    <>
      {/* Mobile Top Hairline Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-[2px] z-50 pointer-events-none md:hidden bg-white/5">
        <motion.div
          className="h-full bg-neon-cyan origin-left shadow-[0_0_8px_var(--neon-cyan)]"
          style={{ scaleX: smoothProgress }}
        />
      </div>

      {/* Desktop Vertical Cyber-Rail (Right Edge) */}
      <aside
        aria-hidden="true"
        className="fixed top-0 right-0 bottom-0 w-[3px] z-40 pointer-events-none hidden md:block bg-white/5"
      >
        <motion.div
          className="w-full bg-neon-cyan origin-top shadow-[0_0_10px_var(--neon-cyan)]"
          style={{ scaleY: smoothProgress, height: "100%" }}
        />
      </aside>

      {/* Desktop Telemetry HUD Badge */}
      <div
        aria-hidden="true"
        className="fixed bottom-4 right-4 z-40 pointer-events-none hidden md:flex items-center gap-3 px-3 py-1.5 rounded-sm border border-white/10 bg-surface-dark/85 backdrop-blur-md text-[10px] font-mono tracking-widest text-text-muted shadow-lg opacity-70 hover:opacity-100 transition-opacity"
      >
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan animate-pulse shadow-[0_0_6px_var(--neon-cyan)]" />
          <span className="text-white/40 uppercase">SYS_POS</span>
          <span ref={pxRef} className="text-neon-cyan font-bold">
            0000PX
          </span>
        </div>

        <span className="text-white/20">|</span>

        <div className="flex items-center gap-1.5">
          <span className="text-white/40 uppercase">SYNC</span>
          <span ref={percentRef} className="text-white font-bold">
            00%
          </span>
        </div>

        <span className="text-white/20">|</span>

        <span ref={statusRef} className="text-[9px] text-neon-cyan/70 tracking-wider">
          ORIGIN
        </span>
      </div>
    </>
  );
}

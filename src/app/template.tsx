"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

export default function Template({ children }: { children: React.ReactNode }) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.15 }}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <>
      {/* Laser Razor Sweep (Fast high-tech display refresh) */}
      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[2px] bg-neon-cyan shadow-[0_0_12px_var(--neon-cyan),0_0_24px_var(--neon-cyan)] z-[70] pointer-events-none"
        initial={{ y: "0vh", opacity: 0.9 }}
        animate={{ y: "100vh", opacity: 0 }}
        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* Optical Refocus Page Entrance */}
      <motion.div
        initial={{ opacity: 0, y: 10, filter: "blur(3px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        className="w-full flex-1 flex flex-col"
      >
        {children}
      </motion.div>

      {/* Transient HUD Sector Telemetry Badge */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, y: -6 }}
        animate={{ opacity: [0, 0.9, 0.9, 0], y: [-6, 0, 0, -4] }}
        transition={{ duration: 1.1, times: [0, 0.15, 0.75, 1] }}
        className="fixed top-16 md:top-4 right-4 md:right-8 z-[65] pointer-events-none hidden sm:flex items-center gap-2 font-mono text-[9px] tracking-widest text-neon-cyan uppercase bg-surface-dark/90 px-2.5 py-1 rounded border border-neon-cyan/40 backdrop-blur-md shadow-[0_0_10px_rgba(0,255,0,0.15)]"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan animate-pulse" />
        <span>SECTOR_SYNC // ACK</span>
      </motion.div>
    </>
  );
}

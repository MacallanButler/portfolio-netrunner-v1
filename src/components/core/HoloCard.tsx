"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface HoloCardProps {
  children: React.ReactNode;
  className?: string;
  title?: string;
  style?: React.CSSProperties;
  onClick?: () => void;
}

export function HoloCard({ children, className, title, style, onClick }: HoloCardProps) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const shouldReduceMotion = useReducedMotion();

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
      whileInView={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      style={style}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      className={cn(
        "group relative overflow-hidden rounded-sm border border-white/10 bg-surface-card p-4 sm:p-6 shadow-lg backdrop-blur-sm transition-all duration-300 hover:border-neon-cyan/50 hover:shadow-[0_0_20px_rgba(0,255,0,0.12)]",
        className
      )}
    >
      {/* Dynamic Proximity Cursor Glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0"
        style={{
          background: `radial-gradient(350px circle at ${mousePos.x}px ${mousePos.y}px, rgba(0, 255, 0, 0.07), transparent 75%)`,
        }}
      />

      {/* Scanline Overlay */}
      <div className="pointer-events-none absolute inset-0 z-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%] opacity-20" />

      {/* Corner Accents */}
      <div className="absolute top-0 left-0 h-2 w-2 border-t-2 border-l-2 border-neon-cyan opacity-50 group-hover:opacity-100 transition-opacity z-10" />
      <div className="absolute top-0 right-0 h-2 w-2 border-t-2 border-r-2 border-neon-cyan opacity-50 group-hover:opacity-100 transition-opacity z-10" />
      <div className="absolute bottom-0 left-0 h-2 w-2 border-b-2 border-l-2 border-neon-cyan opacity-50 group-hover:opacity-100 transition-opacity z-10" />
      <div className="absolute bottom-0 right-0 h-2 w-2 border-b-2 border-r-2 border-neon-cyan opacity-50 group-hover:opacity-100 transition-opacity z-10" />

      {/* Header if title provided */}
      {title && (
        <div className="mb-4 flex items-center gap-2 border-b border-white/5 pb-2 relative z-10">
          <div className="h-1.5 w-1.5 bg-neon-red animate-pulse" />
          <h2 className="text-sm font-bold tracking-widest text-text-muted uppercase">{title}</h2>
        </div>
      )}

      {/* Content */}
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}

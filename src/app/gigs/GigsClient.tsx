"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GlitchText } from "@/components/core/GlitchText";
import { SystemBadge } from "@/components/core/SystemBadge";
import { ProjectImage } from "@/components/core/ProjectImage";
import { getTechColor } from "@/lib/techColors";
import { useProjectModal, type Project } from "@/context/ProjectModalContext";
import { getCaseStudy } from "@/data/caseStudies";
import { cn } from "@/lib/utils";
import projectsData from "@/data/projects.json";

// Typed accessor for projects
type ProjectData = (typeof projectsData)[number];

// Flagship configurations for the Crowning Deployments showcase
const FLAGSHIP_CONFIGS: Record<
  string,
  {
    flagshipNum: string;
    pillar: string;
    badgeStatus: "success" | "warning" | "neutral";
    metrics: { label: string; value: string }[];
    coreFlex: string;
  }
> = {
  proj_slipspace: {
    flagshipNum: "01",
    pillar: "DEEP_TECH & TELEMETRY",
    badgeStatus: "success",
    metrics: [
      { label: "CACHE_HIT", value: "99.8%" },
      { label: "TTI", value: "< 0.4s" },
    ],
    coreFlex:
      "Continuous asymptotic exponential decay scoring engine with automated arXiv and NASA data ingestion pipeline.",
  },
  bennett_cole_law: {
    flagshipNum: "02",
    pillar: "LOCAL REVENUE ENGINE",
    badgeStatus: "success",
    metrics: [
      { label: "CONVERSION", value: "4.2x" },
      { label: "LOAD_SPEED", value: "0.3s" },
    ],
    coreFlex:
      "Multi-step confidential case triage, verified MDX settlement vault, LegalService schema, and sub-second mobile triage.",
  },
  ghost_mountain: {
    flagshipNum: "03",
    pillar: "INTERACTIVE CRAFT",
    badgeStatus: "neutral",
    metrics: [
      { label: "AVG_DWELL", value: "6.8m" },
      { label: "FRAME_BUDGET", value: "60 FPS" },
    ],
    coreFlex:
      "Branching conservation narrative decision tree, custom audio cues, interactive geo-cartography, and educational games.",
  },
};

// Filter tab specifications
type FilterId = "all" | "commercial" | "platforms" | "experimental";

interface FilterTab {
  id: FilterId;
  label: string;
  count: number;
  description: string;
}

const FILTER_TABS: FilterTab[] = [
  {
    id: "all",
    label: "ALL ARCHIVES",
    count: 10,
    description: "Complete tactical index organized in alternating cadence between commercial engines and technical platforms.",
  },
  {
    id: "commercial",
    label: "LOCAL & REVENUE ENGINES",
    count: 4,
    description: "High-conversion revenue infrastructure, 24/7 emergency dispatch, and scheduling engines for service trades and practices.",
  },
  {
    id: "platforms",
    label: "PLATFORMS & BOOKING",
    count: 3,
    description: "Specialized client platforms, interactive booking funnels, and real-time calculation engines.",
  },
  {
    id: "experimental",
    label: "EXPERIMENTAL & R&D",
    count: 3,
    description: "Scientific telemetry observatories, algorithmic decay models, and interactive storytelling.",
  },
];

// Balanced interleaved project IDs for the 'all' view to eliminate niche tunneling
const INTERLEAVED_ORDER = [
  "proj_slipspace",   // Flagship 1: Telemetry / Deep Tech
  "bennett_cole_law", // Flagship 2: Commercial Legal Engine
  "ghost_mountain",   // Flagship 3: Interactive Storytelling
  "fox_valley_hvac",  // Commercial: HVAC & Home Services
  "apex_drop",        // Platform: Adventure Tourism Booking
  "ironclad_roofing", // Commercial: Roofing & Insurance Claims
  "blue_horizon",     // Platform: Ocean Intelligence & Diving
  "maple_creek_vet",  // Commercial: Clinical Healthcare & Intake
  "proj_mom",         // Platform: KB Travel Editorial Hospitality
  "cafe_du_monde",    // Concept: Speculative Redesign & A/B Prototype
];

const COMMERCIAL_IDS = ["fox_valley_hvac", "bennett_cole_law", "ironclad_roofing", "maple_creek_vet"];
const PLATFORM_IDS = ["apex_drop", "blue_horizon", "proj_mom"];
const EXPERIMENTAL_IDS = ["proj_slipspace", "ghost_mountain", "cafe_du_monde"];

/**
 * Flagship Card Item - High-impact, elevated showcase for the 3 crowning builds
 */
function FlagshipCardItem({
  project,
  onOpen,
}: {
  project: ProjectData;
  onOpen: (p: Project) => void;
}) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const config = FLAGSHIP_CONFIGS[project.id];
  const caseStudy = getCaseStudy(project.id);

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <motion.a
      href={project.liveUrl || "#"}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(e) => {
        e.preventDefault();
        onOpen(project as unknown as Project);
      }}
      onMouseMove={handleMouseMove}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-20px" }}
      whileHover={{
        y: -6,
        borderColor: "rgba(0,255,0,0.6)",
        boxShadow: "0 0 30px rgba(0,255,0,0.15)",
      }}
      transition={{
        y: { type: "spring", stiffness: 320, damping: 22 },
        opacity: { duration: 0.45 },
      }}
      className="group cursor-pointer no-underline relative overflow-hidden rounded-sm border border-neon-cyan/30 bg-surface-card shadow-xl flex flex-col h-full"
    >
      {/* Dynamic Cursor Proximity Glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0"
        style={{
          background: `radial-gradient(400px circle at ${mousePos.x}px ${mousePos.y}px, rgba(0, 255, 0, 0.12), transparent 75%)`,
        }}
      />

      {/* Cyber Corner HUD Brackets */}
      <div className="absolute top-0 left-0 h-3 w-3 border-t-2 border-l-2 border-neon-cyan z-20 opacity-80 group-hover:opacity-100 transition-opacity" />
      <div className="absolute top-0 right-0 h-3 w-3 border-t-2 border-r-2 border-neon-cyan z-20 opacity-80 group-hover:opacity-100 transition-opacity" />
      <div className="absolute bottom-0 left-0 h-3 w-3 border-b-2 border-l-2 border-neon-cyan z-20 opacity-80 group-hover:opacity-100 transition-opacity" />
      <div className="absolute bottom-0 right-0 h-3 w-3 border-b-2 border-r-2 border-neon-cyan z-20 opacity-80 group-hover:opacity-100 transition-opacity" />

      {/* Tactical Top Bar */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-white/10 bg-black/40 text-[10px] font-mono tracking-wider relative z-10">
        <div className="flex items-center gap-1.5 text-neon-cyan font-bold">
          <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan animate-pulse" />
          <span>FLAGSHIP // {config?.flagshipNum || "01"}</span>
        </div>
        <div className="text-white/60 uppercase">
          {config?.pillar || "PRIMARY"}
        </div>
      </div>

      {/* Hero Preview Image */}
      <ProjectImage
        id={project.id}
        title={project.title}
        className="aspect-video relative z-10"
      />

      {/* Card Content */}
      <div className="flex flex-col flex-1 p-5 space-y-4 bg-surface-card text-white relative z-10">
        <div className="space-y-1">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-xl font-bold text-white group-hover:text-neon-cyan transition-colors">
              {project.title}
            </h3>
            <SystemBadge label={project.category} status={config?.badgeStatus || "neutral"} />
          </div>
          <p className="text-xs font-mono text-white/50 uppercase tracking-wider">
            {caseStudy?.sector || project.client}
          </p>
        </div>

        {/* Tagline / Core Flex */}
        <p className="text-xs text-text-muted font-sans leading-relaxed line-clamp-3">
          {config?.coreFlex || project.description}
        </p>

        {/* Performance Metric Readouts */}
        {config?.metrics && (
          <div className="grid grid-cols-2 gap-2 py-2 border-y border-white/5">
            {config.metrics.map((metric, i) => (
              <div key={i} className="flex flex-col bg-white/[0.03] p-1.5 rounded border border-white/5 font-mono">
                <span className="text-[9px] text-white/40 uppercase tracking-widest">{metric.label}</span>
                <span className="text-sm font-bold text-neon-cyan">{metric.value}</span>
              </div>
            ))}
          </div>
        )}

        {/* Tech Stack Chips */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.techStack.slice(0, 4).map((tech) => {
            const colors = getTechColor(tech);
            return (
              <span
                key={tech}
                className="text-[9px] font-mono px-2 py-0.5 rounded border tracking-wider"
                style={{
                  backgroundColor: colors.bg,
                  color: colors.text,
                  borderColor: colors.border,
                }}
              >
                {tech}
              </span>
            );
          })}
        </div>

        {/* Tactical Footer CTA */}
        <div className="mt-auto pt-3 flex items-center justify-between font-mono text-[10px] text-text-muted group-hover:text-neon-cyan transition-colors border-t border-white/5">
          <span className="flex items-center gap-1.5">
            <span className="w-1 h-1 rounded-full bg-neon-cyan animate-pulse" />
            <span>INSPECT SPEC &amp; CASE STUDY</span>
          </span>
          <span className="group-hover:translate-x-1 transition-transform">→</span>
        </div>
      </div>
    </motion.a>
  );
}

/**
 * Standard Project Card Item for the Fluid Grid
 */
function ProjectCardItem({
  project,
  onOpen,
}: {
  project: ProjectData;
  onOpen: (p: Project) => void;
}) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <motion.a
      href={project.liveUrl || "#"}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(e) => {
        e.preventDefault();
        onOpen(project as unknown as Project);
      }}
      onMouseMove={handleMouseMove}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      whileHover={{
        y: -4,
        borderColor: "rgba(0,255,0,0.5)",
        boxShadow: "0 0 24px rgba(0,255,0,0.12)",
      }}
      transition={{
        y: { type: "spring", stiffness: 300, damping: 20 },
        opacity: { duration: 0.4 },
      }}
      className="group cursor-pointer no-underline relative overflow-hidden rounded-sm border border-white/10 bg-surface-card shadow-lg flex flex-col h-full"
    >
      {/* Dynamic Proximity Cursor Glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0"
        style={{
          background: `radial-gradient(350px circle at ${mousePos.x}px ${mousePos.y}px, rgba(0, 255, 0, 0.08), transparent 75%)`,
        }}
      />

      {/* Corner Accents */}
      <div className="absolute top-0 left-0 h-2 w-2 border-t-2 border-l-2 border-neon-cyan opacity-30 group-hover:opacity-100 transition-opacity z-10" />
      <div className="absolute top-0 right-0 h-2 w-2 border-t-2 border-r-2 border-neon-cyan opacity-30 group-hover:opacity-100 transition-opacity z-10" />
      <div className="absolute bottom-0 left-0 h-2 w-2 border-b-2 border-l-2 border-neon-cyan opacity-30 group-hover:opacity-100 transition-opacity z-10" />
      <div className="absolute bottom-0 right-0 h-2 w-2 border-b-2 border-r-2 border-neon-cyan opacity-30 group-hover:opacity-100 transition-opacity z-10" />

      {/* Project Image */}
      <ProjectImage id={project.id} title={project.title} className="aspect-video relative z-10" />

      {/* Card Body */}
      <div className="flex flex-col flex-1 p-6 space-y-4 bg-surface-card text-white relative z-10">
        <div className="flex justify-between items-start gap-2">
          <h3 className="text-xl font-bold text-white group-hover:text-neon-cyan transition-colors">
            {project.title}
          </h3>
          <div className="flex items-center gap-1.5 flex-wrap justify-end">
            <SystemBadge label={project.category} status="neutral" />
            {project.status === "IN DEVELOPMENT" && (
              <SystemBadge label="IN DEV" status="warning" />
            )}
          </div>
        </div>

        <div className="space-y-1 text-sm text-text-muted font-sans">
          <p>
            <span className="text-white/40 font-mono text-xs uppercase">Industry: </span>
            {project.client}
          </p>
          <p className="text-xs text-text-muted/80 line-clamp-2">
            {project.description}
          </p>
        </div>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2 pt-2">
          {project.techStack.map((tech) => {
            const colors = getTechColor(tech);
            return (
              <span
                key={tech}
                className="text-[10px] font-mono px-2 py-1 rounded border tracking-wider"
                style={{
                  backgroundColor: colors.bg,
                  color: colors.text,
                  borderColor: colors.border,
                }}
              >
                {tech}
              </span>
            );
          })}
        </div>

        {/* Open Hint */}
        <div className="mt-auto pt-2 flex items-center justify-between font-mono text-[10px] text-text-muted group-hover:text-neon-cyan/60 transition-colors">
          <div className="flex items-center gap-2">
            <span className="inline-block w-1 h-1 bg-current rounded-full animate-pulse" />
            <span>{project.status === "IN DEVELOPMENT" ? "SPEC & ROADMAP" : "CLICK TO EXPAND"}</span>
          </div>
          {project.status === "IN DEVELOPMENT" ? (
            <span className="text-[9px] uppercase tracking-wider text-yellow-500/80 font-mono">
              [ QUEUED_BUILD ]
            </span>
          ) : (
            <span className="group-hover:translate-x-0.5 transition-transform">→</span>
          )}
        </div>
      </div>
    </motion.a>
  );
}

export default function GigsClient() {
  const { openProject } = useProjectModal();
  const [activeFilter, setActiveFilter] = useState<FilterId>("all");

  // Selected crowning flagships: Slipspace, Law, and Ghost of the Mountains
  const flagshipProjects = [
    projectsData.find((p) => p.id === "proj_slipspace"),
    projectsData.find((p) => p.id === "bennett_cole_law"),
    projectsData.find((p) => p.id === "ghost_mountain"),
  ].filter(Boolean) as ProjectData[];

  // Filtered list based on activeFilter
  const filteredProjects = React.useMemo(() => {
    switch (activeFilter) {
      case "commercial":
        return COMMERCIAL_IDS.map((id) => projectsData.find((p) => p.id === id)).filter(Boolean) as ProjectData[];
      case "platforms":
        return PLATFORM_IDS.map((id) => projectsData.find((p) => p.id === id)).filter(Boolean) as ProjectData[];
      case "experimental":
        return EXPERIMENTAL_IDS.map((id) => projectsData.find((p) => p.id === id)).filter(Boolean) as ProjectData[];
      case "all":
      default:
        return INTERLEAVED_ORDER.map((id) => projectsData.find((p) => p.id === id)).filter(Boolean) as ProjectData[];
    }
  }, [activeFilter]);

  const currentTabMeta = FILTER_TABS.find((t) => t.id === activeFilter) || FILTER_TABS[0];

  return (
    <div className="space-y-12">
      {/* ── HEADER ── */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <div className="flex items-center gap-2 mb-2 font-mono text-xs text-neon-cyan/80">
            <span className="w-2 h-2 rounded-full bg-neon-cyan animate-pulse" />
            <span>OPERATIONAL_CATALOG // VERSION_2.4</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tighter mb-2">
            <GlitchText text="PROJECT_ARCHIVE" />
          </h1>
          <p className="text-text-muted font-mono text-sm max-w-xl">
            Commercial revenue infrastructure, mission-critical business platforms, and interactive digital worlds.
          </p>
        </div>
        <div className="font-mono text-xs text-left md:text-right text-text-muted/80 space-y-1">
          <div>
            TOTAL SYSTEMS: <span className="text-white font-bold">{projectsData.length} ACTIVE</span>
          </div>
          <div>
            PRIMARY FOCUS: <span className="text-neon-cyan">LOCAL REVENUE &amp; FULL-STACK APPS</span>
          </div>
        </div>
      </div>

      {/* ── ZONE 1: THE FLAGSHIP SPOTLIGHT ── */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <div className="font-mono text-[11px] text-neon-cyan/80 uppercase tracking-widest mb-1">
              {"// 01_CROWNING_OPERATIONS"}
            </div>
            <h2 className="text-2xl font-bold text-white tracking-tight">Flagship Deployments</h2>
            <p className="text-xs text-text-muted/80 font-mono max-w-2xl mt-1">
              Three divergent builds representing our engineering ceiling, commercial conversion architecture, and interactive storytelling craft.
            </p>
          </div>
          <div className="font-mono text-[10px] text-text-muted/60 uppercase">
            [ SELECT_CARD_TO_INSPECT ]
          </div>
        </div>

        {/* 3-Column Responsive Flagship Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {flagshipProjects.map((project) => (
            <FlagshipCardItem key={project.id} project={project} onOpen={openProject} />
          ))}
        </div>
      </section>

      {/* ── ZONE 2: STICKY HUD FILTER DOCK ── */}
      <section className="space-y-6 pt-4">
        <div className="sticky top-14 md:top-0 z-20 bg-surface-dark/95 backdrop-blur-md border-y border-white/10 py-3 -mx-4 px-4 sm:-mx-6 sm:px-6 md:mx-0 md:px-0">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            {/* Filter Buttons */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
              {FILTER_TABS.map((tab) => {
                const isActive = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveFilter(tab.id)}
                    className={cn(
                      "relative font-mono text-xs px-3 py-1.5 rounded-sm transition-colors whitespace-nowrap flex items-center gap-2 cursor-pointer border",
                      isActive
                        ? "text-neon-cyan font-bold border-neon-cyan/60"
                        : "text-text-muted hover:text-white hover:bg-white/5 border-transparent"
                    )}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="activeFilterHUD"
                        className="absolute inset-0 bg-neon-cyan/10 rounded-sm -z-0"
                        transition={{ type: "spring", stiffness: 400, damping: 30 }}
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                    <span
                      className={cn(
                        "relative z-10 text-[10px] px-1 rounded font-mono",
                        isActive ? "bg-neon-cyan/20 text-neon-cyan" : "bg-white/5 text-text-muted"
                      )}
                    >
                      [{tab.count.toString().padStart(2, "0")}]
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Live Filter Metric */}
            <div className="hidden lg:flex items-center gap-2 font-mono text-[11px] text-text-muted/70">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-neon-cyan animate-pulse" />
              <span>
                INDEXING {filteredProjects.length} OF {projectsData.length} TOTAL DEPLOYS
              </span>
            </div>
          </div>

          {/* Tactical Readout Status Line */}
          <div className="font-mono text-[11px] text-text-muted/65 mt-2 hidden sm:block border-t border-white/5 pt-2 truncate">
            &gt; FILTER_LOG: {currentTabMeta.description}
          </div>
        </div>

        {/* ── ZONE 3: FLUID ANIMATED RE-FLOW GRID ── */}
        <motion.div layout className="grid md:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{
                  layout: { type: "spring", stiffness: 320, damping: 28 },
                  opacity: { duration: 0.2 },
                }}
                className="h-full"
              >
                <ProjectCardItem project={project} onOpen={openProject} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>
    </div>
  );
}

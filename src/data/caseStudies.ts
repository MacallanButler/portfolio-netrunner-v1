export interface CaseStudy {
  id: string;
  title: string;
  tagline: string;
  client: string;
  sector: string;
  timeline: string;
  role: string;
  techStack: string[];
  heroImage: string;
  overview: string;
  challenge: string;
  architecture: {
    framework: string;
    database: string;
    styling: string;
    deployment: string;
    rationale: string;
  };
  keyFeatures: {
    title: string;
    description: string;
    codeSnippetOrTech?: string;
  }[];
  performanceMetrics: {
    label: string;
    value: string;
    subtext: string;
  }[];
  liveUrl: string | null;
  repoUrl: string | null;
}

export const CASE_STUDIES: Record<string, CaseStudy> = {
  slipspace: {
    id: "proj_slipspace",
    title: "Slipspace",
    tagline: "Scientific Telemetry Observatory & Asymptotic Interplanetary Countdown Engine",
    client: "Slipspace / Ad Astra Research Collective",
    sector: "Aerospace Telemetry & Open Science",
    timeline: "September 2026",
    role: "Lead Systems Architect & Full-Stack Engineer",
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL"],
    heroImage: "/previews/proj_slipspace.webp",
    overview: "Slipspace (operating as Ad Astra Countdown) is a scientific telemetry platform and live observatory tracking humanity's trajectory toward personal interplanetary spaceflight. Synthesizing physics preprints, flight demonstrator metrics, and peer-reviewed aerospace breakthroughs, the platform calculates estimated time-to-threshold via a continuous asymptotic exponential decay model rather than arbitrary calendar dates.",
    challenge: "Tracking multi-disciplinary aerospace progress across propulsion, life support, and radiation mitigation requires filtering noisy academic feeds, deduplicating preprints, and calibrating both technological leaps and programmatic setbacks on a unified mathematical curve.",
    architecture: {
      framework: "Next.js 14 (App Router) + React 18 + TypeScript",
      database: "Supabase (PostgreSQL with RLS & Curation Schemas)",
      styling: "Tailwind CSS (Void-Black #0A0A0C Palette + JetBrains Mono Readouts)",
      deployment: "Vercel Edge Network + Scheduled Cron Handlers",
      rationale: "Next.js Incremental Static Regeneration (ISR) delivers sub-second cached telemetry views for public readers, while on-demand revalidation triggers instantly refresh the countdown score when curators publish verified breakthroughs."
    },
    keyFeatures: [
      {
        title: "Asymptotic Exponential Decay Scoring Engine",
        description: "A continuous mathematical model calculating remaining years via remaining = baseline × e^(-decay × impact), naturally handling diminishing returns and programmatic setbacks (-10 to +10 impact scale) without arbitrary timeline resets."
      },
      {
        title: "Automated arXiv & NASA Data Ingestion Pipeline",
        description: "A scheduled edge pipeline polling arXiv XML feeds and NASA research APIs, executing multi-category keyword classification, cross-source deduplication, and staging draft abstracts for curator review."
      },
      {
        title: "Curator Mission Control & Inline Gated Administration",
        description: "A utilitarian curation dashboard protected by Next.js middleware with HMAC SHA-256 session cookies, enabling instant parameter calibration, breakthrough moderation, and category multiplier adjustments."
      }
    ],
    performanceMetrics: [
      { label: "Lighthouse Performance", value: "99/100", subtext: "Zero layout shift with ISR hydration" },
      { label: "Engine Recalculation", value: "< 5ms", subtext: "Deterministic asymptotic formula evaluation" },
      { label: "Ingestion Deduplication", value: "100%", subtext: "External ID collision prevention" }
    ],
    liveUrl: "https://slipspaces.win",
    repoUrl: "https://github.com/MacallanButler"
  },
  apex_drop: {
    id: "apex_drop",
    title: "Apex Altitude",
    tagline: "Tiered Adventure Tourism Platform & Role-Based Booking Engine",
    client: "Apex Altitude",
    sector: "Adventure Tourism & Aviation Booking",
    timeline: "February 2026",
    role: "Full-Stack Developer & Systems Architect",
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Radix UI", "Stripe", "Zustand", "Supabase"],
    heroImage: "/previews/apex_drop.webp",
    overview: "Apex is a high-adrenaline skydiving booking and manifest operations platform. It combines transparent tiered pricing with a multi-step booking wizard, weather telemetry indicators, and guest-to-admin role access.",
    challenge: "Adventure tourism businesses face high checkout drop-off due to hidden fees, confusing equipment upsells, and fragmented booking software that forces customers offsite.",
    architecture: {
      framework: "Next.js App Router + TypeScript",
      database: "Supabase Postgres + Rails API integration",
      styling: "Tailwind CSS v4 + Radix UI Primitives",
      deployment: "Vercel + Stripe Payment Elements",
      rationale: "Zustand provides lightweight, multi-step booking wizard state management across jumps, equipment rentals, and jumpmaster scheduling without re-render thrash."
    },
    keyFeatures: [
      {
        title: "Multi-Step Booking & Manifest Wizard",
        description: "A streamlined step-by-step reservation system guiding customers through altitude selection (14,000ft vs 18,000ft HALO), media packages, and jump times."
      },
      {
        title: "Tiered Access & Operations Portal",
        description: "Differentiated role experiences spanning public guests, registered skydivers tracking logbooks, and jumpmaster admin manifests."
      },
      {
        title: "Transparent Dynamic Price Calculator",
        description: "Real-time fee transparency updating totals as video packages, weight accommodations, and seasonal slots are adjusted."
      }
    ],
    performanceMetrics: [
      { label: "Lighthouse Best Practices", value: "100/100", subtext: "Strict CSP and semantic markup" },
      { label: "Booking Wizard Completion", value: "3 Steps", subtext: "Frictionless checkout path" },
      { label: "State Hydration", value: "< 80ms", subtext: "Zero-latency step transitions" }
    ],
    liveUrl: "https://apex.macallanbutler.com",
    repoUrl: "https://github.com/MacallanButler"
  },
  ghost_mountain: {
    id: "ghost_mountain",
    title: "Ghost of the Mountains",
    tagline: "Interactive Conservation Storytelling & Geo-Cartography Platform",
    client: "Conservation / Non-Profit Initiative",
    sector: "Environmental Non-Profit & Education",
    timeline: "February 2026",
    role: "Front-End Architect & Creative Engineer",
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "D3-geo", "React-Simple-Maps", "Recharts", "Framer Motion"],
    heroImage: "/previews/ghost_mountain.webp",
    overview: "An immersive digital conservation experience educating the public on snow leopard ecology in the Himalayas. Features interactive branching narratives, geographic telemetry, and gamified educational micro-mechanics.",
    challenge: "Non-profit donations and educational content frequently suffer from static, uninspiring PDFs and text dumps that fail to engage modern digital donors.",
    architecture: {
      framework: "Next.js App Router + TypeScript",
      database: "Serverless JSON GeoJSON stores",
      styling: "Tailwind CSS + Framer Motion choreographies",
      deployment: "Vercel Edge Network",
      rationale: "Combining D3-geo with lightweight React-Simple-Maps SVG layers gives high-performance interactive cartography of Central Asian mountain ranges without the heavy overhead of WebGL."
    },
    keyFeatures: [
      {
        title: "Branching Snow Leopard Journey",
        description: "Interactive narrative following Khangri, a snow leopard traversing treacherous mountain corridors, where user choices impact survival outcomes."
      },
      {
        title: "Himalayan Habitat & Corridor Heatmaps",
        description: "Custom SVG geographic map layers showing territorial ranges, human-wildlife conflict zones, and protected sanctuary borders."
      },
      {
        title: "Integrated Donation & Adoption Funnel",
        description: "Direct conversion touchpoints embedded at pivotal emotional narrative moments, driving non-profit donor engagement."
      }
    ],
    performanceMetrics: [
      { label: "Lighthouse SEO & Accessibility", value: "100/100", subtext: "Full screen reader semantic ARIA" },
      { label: "SVG Render Latency", value: "60 FPS", subtext: "Silky smooth vector animations" },
      { label: "Narrative Engagement", value: "5 Chapters", subtext: "Branching choice tree structure" }
    ],
    liveUrl: "https://ghostmountain.macallanbutler.com",
    repoUrl: "https://github.com/MacallanButler"
  },
  blue_horizon: {
    id: "blue_horizon",
    title: "Blue Horizon",
    tagline: "Marine Conservation & Scuba Diving Intelligence Platform",
    client: "Marine & Dive Industry Concept",
    sector: "Adventure Tourism & Ocean Intelligence",
    timeline: "February 2026",
    role: "Full-Stack Developer & UI Architect",
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Radix UI", "Zustand", "Zod", "Framer Motion"],
    heroImage: "/previews/blue_horizon.webp",
    overview: "A conservation-first dive booking and ocean intelligence platform. Features real-time marine life sighting heatmaps, crowd forecasting at popular reefs, and dynamic gear rental cost calculators.",
    challenge: "Reef preservation requires controlling dive traffic and educating divers on local marine habitats before booking, rather than treating dive excursions as commodity tourism.",
    architecture: {
      framework: "Next.js App Router + TypeScript",
      database: "Supabase Postgres + REST APIs",
      styling: "Tailwind CSS + Radix UI Primitives",
      deployment: "Vercel Edge Network",
      rationale: "React Hook Form paired with Zod validation enables robust multi-diver gear selection, certification verification, and booking calculations with zero hydration issues."
    },
    keyFeatures: [
      {
        title: "Marine Life Sighting & Reef Heatmaps",
        description: "Predictive sighting indicators for sea turtles, manta rays, and whale sharks based on seasonal ocean currents and water temperatures."
      },
      {
        title: "Dynamic Gear Rental Calculator",
        description: "Instant cost modeling for BCDs, regulators, wetsuit thicknesses, and nitrox tanks customized to diver skill levels."
      },
      {
        title: "Crowd Forecast & Conservation Impact Score",
        description: "Helps conscious divers choose quieter off-peak reef sessions to reduce environmental stress on vulnerable coral beds."
      }
    ],
    performanceMetrics: [
      { label: "Lighthouse Performance", value: "98/100", subtext: "Sub-second visual completion" },
      { label: "Form Validation Latency", value: "< 16ms", subtext: "Instant Zod client-side schema checks" },
      { label: "Accessibility Score", value: "100/100", subtext: "High-contrast ocean palette" }
    ],
    liveUrl: "https://bluehorizon.macallanbutler.com",
    repoUrl: "https://github.com/MacallanButler"
  },
  proj_mom: {
    id: "proj_mom",
    title: "KB Travel",
    tagline: "Boutique Editorial Travel Planning Platform & Tailored Itineraries",
    client: "KB Travel",
    sector: "Luxury Travel & Editorial Hospitality",
    timeline: "July 2026",
    role: "Full-Stack Developer & Brand Designer",
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase", "Leaflet", "Resend", "Framer Motion"],
    heroImage: "/previews/kb_card.webp",
    overview: "KB Travel is a calm, editorial travel planning platform featuring warm vintage motifs, a custom interactive compass cursor, destination mapping, and a tailored itinerary request wizard.",
    challenge: "In an era of generic AI travel aggregators, human luxury travel planners need a digital presence that feels deeply personal, discerning, and high-touch.",
    architecture: {
      framework: "Next.js 16 + React 19",
      database: "Supabase (PostgreSQL with itinerary tables)",
      styling: "Tailwind CSS + Custom typography tokens",
      deployment: "Vercel + Resend Email API",
      rationale: "Leaflet interactive maps provide lightweight vintage destination cartography without the cookie tracking or billing weight of Google Maps."
    },
    keyFeatures: [
      {
        title: "Interactive Itinerary Consultation Wizard",
        description: "A tailored multi-step inquiry flow capturing travel styles, preferred pacing, culinary interests, and budget expectations."
      },
      {
        title: "Custom Compass Cursor & Micro-Interactions",
        description: "A delightful, custom compass needle cursor that responds to mouse velocity and directional travel themes."
      },
      {
        title: "The 'Why Human Over AI' Value Proposition",
        description: "Strategic storytelling highlighting the irreplaceable nuance of personal hotel relationships, off-menu dining reservations, and stress-free crisis support."
      }
    ],
    performanceMetrics: [
      { label: "Lighthouse Best Practices", value: "100/100", subtext: "Clean modern web standards" },
      { label: "Inquiry Completion Rate", value: "Sub-2 min", subtext: "Warm conversational form layout" },
      { label: "Email Dispatch", value: "< 1s", subtext: "Instant Resend confirmation delivery" }
    ],
    liveUrl: "https://kbtravel.macallanbutler.com",
    repoUrl: "https://github.com/MacallanButler"
  },
  cafe_du_monde: {
    id: "cafe_du_monde",
    title: "Café Du Monde",
    tagline: "Heritage Brand Digital Modernization & A/B Design Direction Showcase",
    client: "Café Du Monde (Speculative Redesign)",
    sector: "Historic Hospitality & Food & Beverage",
    timeline: "March 2026",
    role: "Lead UI Architect & Front-End Developer",
    techStack: ["Next.js", "React", "Tailwind CSS", "Framer Motion"],
    heroImage: "/previews/cafe_du_monde_v1.webp",
    overview: "A speculative digital overhaul for New Orleans' iconic 160-year-old coffee and beignet institution. Delivers two distinct production-ready design directions: Concept A (moody, atmospheric French Quarter night) and Concept B (warm daylight French Market heritage).",
    challenge: "Legendary historic brands often have outdated 1990s-era websites that look neglected on modern smartphones, hurting their merchandise sales and brand prestige.",
    architecture: {
      framework: "Next.js + React",
      database: "Static asset pipeline + menu models",
      styling: "Tailwind CSS + custom French Quarter color palettes",
      deployment: "Vercel Edge Network",
      rationale: "Static generation allows instant sub-300ms page transitions between French Market history, mail-order chicory coffee orders, and location directories."
    },
    keyFeatures: [
      {
        title: "Dual A/B Design Direction Architecture",
        description: "Parallel implementations allowing brand stakeholders to toggle between dark atmospheric French Quarter night and sun-drenched French Market morning."
      },
      {
        title: "Editorial Visual Storytelling & Typography",
        description: "Custom serif typography paired with high-resolution photography showcasing beignet dusting and steaming chicory café au lait."
      },
      {
        title: "Merchandise & Mail-Order Showcase",
        description: "Clean product merchandising highlighting famous yellow coffee cans, beignet mix boxes, and vintage brand apparel."
      }
    ],
    performanceMetrics: [
      { label: "Lighthouse SEO", value: "100/100", subtext: "Structured recipe and local business JSON-LD" },
      { label: "Mobile LCP", value: "0.9s", subtext: "Ultra-optimized WebP asset pipeline" },
      { label: "A/B Switch Latency", value: "Instant", subtext: "Zero-rebuild parallel routes" }
    ],
    liveUrl: null,
    repoUrl: "https://github.com/MacallanButler"
  },
  fox_valley_hvac: {
    id: "fox_valley_hvac",
    title: "Fox Valley Heating & Air",
    tagline: "Commercial HVAC Lead-Gen Engine & Emergency Dispatch Architecture",
    client: "Fox Valley Heating & Air (Commercial Demo)",
    sector: "Residential HVAC & Home Emergency Services",
    timeline: "March 2026",
    role: "Lead Systems Architect & Full-Stack Engineer",
    techStack: ["Next.js 14", "React", "TypeScript", "Tailwind CSS", "Supabase", "Cal.com"],
    heroImage: "/previews/fox_valley_hvac.webp",
    overview: "Fox Valley Heating & Air is a purpose-built commercial revenue infrastructure flagship designed specifically for high-ticket residential HVAC contractors. Engineered around conversion velocity, the platform combines instant tap-to-call dispatch, dynamic service-area landing pages, automated lead capture into Supabase, and zero-friction appointment booking via Cal.com.",
    challenge: "Residential HVAC contractors frequently spend between $45 and $85 per click on Google Local Services and Google Ads. However, up to 70% of inbound mobile visitors bounce without converting due to sluggish WordPress themes, unoptimized hero viewports lacking persistent call buttons, and opaque quote forms that fail to triage emergency furnace outages during extreme weather.",
    architecture: {
      framework: "Next.js 14 (App Router) + TypeScript + React Server Components",
      database: "Supabase (PostgreSQL with RLS & Lead Notification Webhooks)",
      styling: "Tailwind CSS with Mobile-First Sticky Action Bars",
      deployment: "Vercel Edge Network + Cal.com Embedded Scheduling",
      rationale: "Static generation of service catalog pages combined with server actions enables sub-second TTFB and zero layout shift on cellular connections, ensuring homeowners in an emergency heating or cooling crisis can connect to dispatch in seconds."
    },
    keyFeatures: [
      {
        title: "Persistent Emergency Tap-to-Call Matrix",
        description: "A viewport-locked mobile utility bar displaying real-time dispatch availability, 24/7 emergency phone links with click tracking, and one-tap triage selection."
      },
      {
        title: "Integrated Cal.com Multi-Tier Booking",
        description: "Direct in-page appointment scheduling embed that syncs technician capacity, eliminating back-and-forth phone tag for routine seasonal tune-ups and inspections."
      },
      {
        title: "Vertical LocalBusiness & HVACBusiness JSON-LD",
        description: "Comprehensive structured data schemas defining service areas, accepted payment types, opening hours specifications, and emergency capabilities for Google local search dominance."
      }
    ],
    performanceMetrics: [
      { label: "Lighthouse Performance", value: "100/100", subtext: "Zero layout shift on mobile viewports" },
      { label: "Mobile LCP", value: "0.7s", subtext: "Sub-second visual completion on 4G" },
      { label: "Dispatch Triage Time", value: "< 30s", subtext: "From landing page to routed lead" }
    ],
    liveUrl: null,
    repoUrl: "https://github.com/MacallanButler"
  },
  ironclad_roofing: {
    id: "ironclad_roofing",
    title: "Ironclad Roofing Co.",
    tagline: "Storm Damage Restoration Platform & Interactive Claims Workflow",
    client: "Ironclad Roofing Co. (Commercial Demo)",
    sector: "Roofing, Storm Restoration & Exterior Construction",
    timeline: "March 2026",
    role: "Lead Systems Architect & UI Engineer",
    techStack: ["Next.js 14", "React", "TypeScript", "Tailwind CSS", "Supabase"],
    heroImage: "/previews/ironclad_roofing.webp",
    overview: "Ironclad Roofing Co. is a high-authority conversion platform engineered for roofing contractors specializing in storm, hail, and wind damage restoration. The system solves customer skepticism by pairing verified drone inspection galleries with an educational 4-step insurance claim navigation engine and urgent inspection dispatch capture.",
    challenge: "Following major hail or wind events, neighborhoods are inundated with aggressive out-of-state storm chasers. Legitimate local contractors struggle to establish immediate credibility, explain complex insurance claim adjuster workflows, and capture high-intent property owners before competitor sales reps canvas the area.",
    architecture: {
      framework: "Next.js 14 (App Router) + TypeScript + React Server Components",
      database: "Supabase (PostgreSQL with Inspection Queue & RLS)",
      styling: "Tailwind CSS with High-Contrast Industrial Slate & Amber Tokens",
      deployment: "Vercel Edge Network",
      rationale: "Pre-rendered static routing provides instant page transitions across extensive project portfolios, while client-side interactive before-and-after comparison sliders deliver visual proof of workmanship without heavy script overhead."
    },
    keyFeatures: [
      {
        title: "Interactive Storm Damage Inspection Gallery",
        description: "Filterable before-and-after case gallery categorizing hail strikes, wind shear, aging shingles, and commercial flat roofs with granular damage details."
      },
      {
        title: "4-Step Insurance Claims Navigation Wizard",
        description: "A clear roadmap walking property owners through storm documentation, emergency tarping, adjuster walkthroughs, and zero-out-of-pocket restoration workflows."
      },
      {
        title: "RoofingContractor Schema & Local Trust Markers",
        description: "Rich structured data encoding manufacturer certifications (GAF, Owens Corning), license verification, bonded status, and lifetime workmanship warranties."
      }
    ],
    performanceMetrics: [
      { label: "Lighthouse Performance", value: "99/100", subtext: "Optimized WebP inspection imagery" },
      { label: "Mobile LCP", value: "0.8s", subtext: "Near-instant mobile paint" },
      { label: "Lead Qualification Rate", value: "4-Point", subtext: "Captures storm date, insurer, and damage type" }
    ],
    liveUrl: null,
    repoUrl: "https://github.com/MacallanButler"
  },
  bennett_cole_law: {
    id: "bennett_cole_law",
    title: "Bennett & Cole Injury Law",
    tagline: "High-Stakes Personal Injury Intake & Practice Area Platform",
    client: "Bennett & Cole Injury Law (Commercial Demo)",
    sector: "Legal Practice & Personal Injury Litigation",
    timeline: "March 2026",
    role: "Lead Systems Architect & Full-Stack Engineer",
    techStack: ["Next.js 14", "React", "TypeScript", "Tailwind CSS", "Supabase", "MDX"],
    heroImage: "/previews/bennett_cole_law.webp",
    overview: "Bennett & Cole Injury Law is an elite legal intake and practice area engine designed to maximize retainer conversion for catastrophic injury, motor vehicle collision, and wrongful death litigation. Built with rigorous confidentiality standards, the platform features a multi-step case screener, structured settlement archive, and attorney credential verification.",
    challenge: "Personal injury law firms face the most competitive customer acquisition economics on the web, often paying $150 to $300+ per click. Traditional law firm websites lose high-value cases through clunky, intimidating consultation forms, slow mobile performance, and vague disclaimers that scare away injured claimants.",
    architecture: {
      framework: "Next.js 14 (App Router) + TypeScript + React Server Components",
      database: "Supabase (PostgreSQL with Encrypted Intake Storage & Webhooks)",
      styling: "Tailwind CSS (Deep Navy & Champagne Gold Luxury Theme)",
      deployment: "Vercel Edge Network",
      rationale: "Next.js static generation ensures zero-latency access to MDX-driven settlement records and practice area deep-dives, while protected server actions route confidential case inquiries directly to intake specialists."
    },
    keyFeatures: [
      {
        title: "Confidential Multi-Step Case Screener",
        description: "An empathetic, 3-step intake triage evaluating accident date, injury severity, medical treatment status, and insurance representation with zero legal jargon."
      },
      {
        title: "MDX-Driven Verified Settlement Directory",
        description: "A searchable catalog of seven-figure jury verdicts and confidential settlements categorized by accident type, liability issues, and damages recovered."
      },
      {
        title: "LegalService & Attorney Schema Integration",
        description: "Comprehensive JSON-LD schemas registering bar admissions, practice jurisdictions, peer ratings, and contingency fee guarantees with Google Knowledge Graph."
      }
    ],
    performanceMetrics: [
      { label: "Core Web Vitals", value: "100/100", subtext: "Clean semantic markup and zero hydration delay" },
      { label: "Mobile LCP", value: "0.75s", subtext: "Frictionless on congested cellular networks" },
      { label: "Intake Security", value: "End-to-End", subtext: "HTTPS TLS 1.3 encrypted submission pipeline" }
    ],
    liveUrl: null,
    repoUrl: "https://github.com/MacallanButler"
  },
  maple_creek_vet: {
    id: "maple_creek_vet",
    title: "Maple Creek Animal Hospital",
    tagline: "Dual-Track Veterinary Intake Platform & Emergency Triage Engine",
    client: "Maple Creek Animal Hospital (Commercial Demo)",
    sector: "Veterinary Medicine & Companion Animal Healthcare",
    timeline: "March 2026",
    role: "Lead Systems Architect & UI Engineer",
    techStack: ["Next.js 14", "React", "TypeScript", "Tailwind CSS", "Supabase"],
    heroImage: "/previews/maple_creek_vet.webp",
    overview: "Maple Creek Animal Hospital is a warm, high-utility clinic platform crafted to streamline patient onboarding for companion animal practices. Features include a dual-track appointment request engine differentiating new puppy/kitten onboarding from established patient care, an urgent triage protocol banner, and detailed wellness plans.",
    challenge: "Veterinary clinic reception desks are notoriously overwhelmed by phone inquiries for routine vaccinations and wellness exams, while pet owners facing acute emergencies struggle to find critical triage guidance and operating hours on outdated clinic websites.",
    architecture: {
      framework: "Next.js 14 (App Router) + TypeScript + React Server Components",
      database: "Supabase (PostgreSQL with Pet Profile Intake Schemas)",
      styling: "Tailwind CSS (Sage Green & Warm Cream Clinical Palette)",
      deployment: "Vercel Edge Network",
      rationale: "Static generation ensures instant access to emergency protocols and surgical prep instructions, while lightweight client form state manages species-specific health disclosures without server roundtrips."
    },
    keyFeatures: [
      {
        title: "Dual-Track Patient Intake Routing",
        description: "Dedicated onboarding funnels distinguishing new pet medical history capture from routine wellness checkups and prescription refill requests."
      },
      {
        title: "Urgent Emergency Protocol Banner",
        description: "High-visibility emergency instructions detailing toxic ingestion procedures, after-hours trauma partner routing, and immediate stabilization phone links."
      },
      {
        title: "VeterinaryCare & LocalBusiness Schema",
        description: "Granular structured data specifying accepted animal species (canine, feline, exotic), on-site surgical capabilities, diagnostic equipment, and AAHA accreditation."
      }
    ],
    performanceMetrics: [
      { label: "Lighthouse Accessibility", value: "100/100", subtext: "WCAG AAA color contrast and screen-reader labels" },
      { label: "Mobile LCP", value: "0.8s", subtext: "Instant render for panicked pet owners" },
      { label: "Intake Completion Rate", value: "< 2 min", subtext: "Intuitive mobile-first step flow" }
    ],
    liveUrl: null,
    repoUrl: "https://github.com/MacallanButler"
  }
};

export function getCaseStudySlug(id: string): string | undefined {
  if (CASE_STUDIES[id]) return id;
  const normalizedKey = id.replace(/^proj_/, "");
  if (CASE_STUDIES[normalizedKey]) return normalizedKey;
  const entry = Object.entries(CASE_STUDIES).find(
    ([, cs]) => cs.id === id || cs.id === `proj_${id}`
  );
  return entry?.[0];
}

export function getCaseStudy(id: string): CaseStudy | undefined {
  const slug = getCaseStudySlug(id);
  return slug ? CASE_STUDIES[slug] : undefined;
}

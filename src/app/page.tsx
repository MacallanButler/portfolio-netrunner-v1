import type { Metadata } from "next";
import BootSequence from "./BootSequence";
import { BRAND } from "@/lib/brand";

export const metadata: Metadata = {
  title: {
    absolute: `${BRAND.displayName} | Full-Stack Development & UI Architecture Studio`,
  },
  description: `${BRAND.legalName} is a web development and UI architecture studio founded by ${BRAND.founder}, specializing in high-fidelity React, Next.js, and custom software systems.`,
  alternates: {
    canonical: BRAND.siteUrl,
  },
};

export default function Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${BRAND.siteUrl}/#website`,
        "url": BRAND.siteUrl,
        "name": BRAND.displayName,
        "description": `${BRAND.legalName} is a web development and UI architecture studio founded by ${BRAND.founder}.`,
        "publisher": {
          "@type": "Organization",
          "@id": `${BRAND.siteUrl}/#organization`
        }
      },
      {
        "@type": "Organization",
        "@id": `${BRAND.siteUrl}/#organization`,
        "name": BRAND.legalName,
        "alternateName": BRAND.displayName,
        "url": BRAND.siteUrl,
        "logo": `${BRAND.siteUrl}/icon.svg`,
        "founder": {
          "@type": "Person",
          "@id": `${BRAND.siteUrl}/about#founder`,
          "name": BRAND.founder
        },
        "email": BRAND.contactEmail,
        "knowsAbout": [
          "Web Development",
          "React",
          "Next.js",
          "UI Architecture",
          "Full-Stack Engineering",
          "Search Engine Optimization",
          "Performance Optimization"
        ]
      },
      {
        "@type": "Person",
        "@id": `${BRAND.siteUrl}/about#founder`,
        "name": BRAND.founder,
        "jobTitle": "Founder & Lead Developer",
        "url": `${BRAND.siteUrl}/about`,
        "image": `${BRAND.siteUrl}/icon.svg`,
        "sameAs": [
          BRAND.socials.github,
          BRAND.socials.linkedin
        ],
        "worksFor": {
          "@type": "Organization",
          "@id": `${BRAND.siteUrl}/#organization`,
          "name": BRAND.legalName
        },
        "description": `${BRAND.founder} is the founder of ${BRAND.legalName}, a development studio specializing in high-fidelity React, Next.js, and custom web software.`
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <BootSequence />
    </>
  );
}

import type { Metadata } from "next";
import ServicesClient from "./ServicesClient";
import { BRAND } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Web Services & Maintenance Plans",
  description: `Professional web development, search engine optimization, performance tuning, and month-to-month care plans by ${BRAND.displayName}. Transparent pricing, no contract required.`,
  alternates: {
    canonical: `${BRAND.siteUrl}/services`,
  },
};

export default function ServicesPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ItemList",
        "name": "Web Development & Maintenance Services",
        "description": `Professional web development, search engine optimization, performance tuning, and month-to-month care plans by ${BRAND.displayName}.`,
        "url": `${BRAND.siteUrl}/services`,
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "item": {
              "@type": "Service",
              "name": "Starter Web Presence Build",
              "description": "Clean, fast, and professional website presence. Includes up to 4 standard pages, contact form, mobile-friendly design, basic SEO setup, and domain connection.",
              "provider": {
                "@type": "Organization",
                "@id": `${BRAND.siteUrl}/#organization`,
                "name": BRAND.legalName
              },
              "offers": {
                "@type": "AggregateOffer",
                "priceCurrency": "USD",
                "lowPrice": "1200",
                "highPrice": "1800"
              }
            }
          },
          {
            "@type": "ListItem",
            "position": 2,
            "item": {
              "@type": "Service",
              "name": "Standard Web Marketing Build",
              "description": "Polished marketing website built to convert visitors. Includes up to 6 standard pages, gallery or portfolio, testimonials, embedded booking, and Google Analytics setup.",
              "provider": {
                "@type": "Organization",
                "@id": `${BRAND.siteUrl}/#organization`,
                "name": BRAND.legalName
              },
              "offers": {
                "@type": "AggregateOffer",
                "priceCurrency": "USD",
                "lowPrice": "2000",
                "highPrice": "3200"
              }
            }
          },
          {
            "@type": "ListItem",
            "position": 3,
            "item": {
              "@type": "Service",
              "name": "Custom E-commerce & Web Applications",
              "description": "Fully custom web applications tailored to specific business needs. Features online booking, custom CMS content editing, Stripe payments integration, and email automations.",
              "provider": {
                "@type": "Organization",
                "@id": `${BRAND.siteUrl}/#organization`,
                "name": BRAND.legalName
              },
              "offers": {
                "@type": "Offer",
                "priceCurrency": "USD",
                "price": "3500",
                "priceCurrencyDescription": "starting at"
              }
            }
          },
          {
            "@type": "ListItem",
            "position": 4,
            "item": {
              "@type": "Service",
              "name": "Basic Monthly Care Plan",
              "description": "Essential website maintenance plan keeping the site secure, live, and up-to-date. Features uptime monitoring, SSL checks, dependency updates, and up to 1 hour of monthly changes.",
              "provider": {
                "@type": "Organization",
                "@id": `${BRAND.siteUrl}/#organization`,
                "name": BRAND.legalName
              },
              "offers": {
                "@type": "Offer",
                "priceCurrency": "USD",
                "price": "75",
                "priceCurrencyDescription": "per month"
              }
            }
          },
          {
            "@type": "ListItem",
            "position": 5,
            "item": {
              "@type": "Service",
              "name": "Growth Monthly Care Plan",
              "description": "Performance audits, search visibility tracking, and support. Features Lighthouse performance audits, Search Console reviews, and up to 3 hours of monthly work/changes.",
              "provider": {
                "@type": "Organization",
                "@id": `${BRAND.siteUrl}/#organization`,
                "name": BRAND.legalName
              },
              "offers": {
                "@type": "Offer",
                "priceCurrency": "USD",
                "price": "150",
                "priceCurrencyDescription": "per month"
              }
            }
          },
          {
            "@type": "ListItem",
            "position": 6,
            "item": {
              "@type": "Service",
              "name": "Partner Monthly Care Plan",
              "description": "Comprehensive development and strategy relationship. Features monthly analytics review, 30-minute strategy call, quarterly content refreshes, and up to 6 hours of monthly work.",
              "provider": {
                "@type": "Organization",
                "@id": `${BRAND.siteUrl}/#organization`,
                "name": BRAND.legalName
              },
              "offers": {
                "@type": "Offer",
                "priceCurrency": "USD",
                "price": "350",
                "priceCurrencyDescription": "per month"
              }
            }
          }
        ]
      },
      {
        "@type": "FAQPage",
        "@id": `${BRAND.siteUrl}/services#faq`,
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Can I change plans later?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. You can upgrade, downgrade, or cancel at any time. Changes take effect the following month."
            }
          },
          {
            "@type": "Question",
            "name": "What counts toward my monthly hours?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Any work done on your site beyond standard maintenance tasks — updating copy, adjusting a layout, adding a new section, or fixing a bug. I will always confirm before using hours so there are no surprises."
            }
          },
          {
            "@type": "Question",
            "name": "What if I need more hours one month?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Additional work beyond your plan's allocated hours is billed at $75/hr. Work is always confirmed with you before going over."
            }
          },
          {
            "@type": "Question",
            "name": "Do I need a retainer if you built my site?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "No — it's optional. But most clients find it valuable because having a plan in place means updates and fixes get handled quickly without negotiating a new quote each time."
            }
          },
          {
            "@type": "Question",
            "name": "What if my site breaks outside business hours?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Uptime monitoring runs 24/7. If something critical breaks, notifications are triggered immediately for triage. Partner plan clients receive priority turnaround within 48 hours."
            }
          }
        ]
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ServicesClient />
    </>
  );
}

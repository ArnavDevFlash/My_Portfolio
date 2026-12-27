import { site } from "@/data/portfolio";

export const siteUrl = "https://arnab-guha.vercel.app";

export const seoTitle =
  "Arnab Guha | Website Design, Web Apps, Ecommerce & Applied AI";

export const seoDescription =
  "Arnab Guha designs and builds websites, web apps, ecommerce platforms, and applied AI systems, including model evaluation and LLM workflows. Available across UK, USA, Africa, Canada, Asia, and other time zones.";

export const seoKeywords = [
  "Arnab Guha",
  "website design",
  "website development",
  "web app development",
  "ecommerce development",
  "ecommerce website",
  "mobile app",
  "responsive web app",
  "AI work",
  "applied AI",
  "AI model training",
  "AI model evaluation",
  "LLM",
  "product design",
  "Senior Software Engineer",
] as const;

export const services = [
  {
    id: "website-design",
    title: "Website design and development",
    summary:
      "I design and ship websites with clear information architecture, product copy, and production front ends that stay fast and usable.",
  },
  {
    id: "web-apps",
    title: "Web app development",
    summary:
      "I build web apps with Node.js, TypeScript, PostgreSQL, and AWS, including real-time workflows, APIs, and operator tools.",
  },
  {
    id: "ecommerce",
    title: "Ecommerce platforms",
    summary:
      "I have delivered healthcare ecommerce and engagement work for Fisher Scientific, covering discovery, catalog flows, and high-concurrency APIs.",
  },
  {
    id: "design",
    title: "Product and interface design",
    summary:
      "I handle product design, UX copy, Figma flows, and rapid prototypes so the website or web app is adopted, not just launched.",
  },
  {
    id: "mobile",
    title: "Mobile-ready web apps",
    summary:
      "I build responsive web apps that work across desktop and mobile browsers, with layouts, forms, and real-time views that stay usable on smaller screens.",
  },
  {
    id: "ai",
    title: "Applied AI and model work",
    summary:
      "I ship applied AI systems for classification, retrieval, sanitization, and evaluation, and I improve model behavior with measurable tests such as G-Eval and RAGAS.",
  },
] as const;

export const faqs = [
  {
    question: "Who is Arnab Guha?",
    answer:
      "Arnab Guha is a Senior Software Engineer, Applied AI builder, and Product Manager with 9+ years of experience shipping websites, web apps, ecommerce platforms, and applied AI systems.",
  },
  {
    question: "Does Arnab Guha design and build websites?",
    answer:
      "Yes. Arnab designs and develops websites and web experiences, combining product design, UX copy, and full-stack delivery for B2B and B2B2C products.",
  },
  {
    question: "Can Arnab Guha build a web app?",
    answer:
      "Yes. Arnab builds web apps with Node.js, TypeScript, PostgreSQL, Redis, and AWS, including real-time features, APIs, and production reliability work.",
  },
  {
    question: "Does Arnab Guha work on ecommerce?",
    answer:
      "Yes. Arnab led discovery and delivery for healthcare ecommerce and real-time engagement workflows on fishersci.com for Thermo Fisher Scientific.",
  },
  {
    question: "Does Arnab Guha build mobile apps?",
    answer:
      "Arnab builds responsive web apps that work on mobile and desktop browsers. The portfolio focuses on website, web app, ecommerce, and applied AI delivery rather than native App Store products.",
  },
  {
    question: "What AI work does Arnab Guha do?",
    answer:
      "Arnab builds applied AI systems for classification, retrieval, PII sanitization, and routing, and he evaluates model quality with automated suites before changes ship.",
  },
  {
    question: "Does Arnab Guha do AI model training?",
    answer:
      "Arnab's AI work covers applied model pipelines, evaluation, and improving model behavior with measurable tests. The public case studies focus on LLM classification, RAG, and evaluation rather than training a foundation model from scratch.",
  },
  {
    question: "Where is Arnab Guha available to work?",
    answer: site.contactNote,
  },
] as const;

export function getJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: `${site.name} Portfolio`,
        description: seoDescription,
        inLanguage: "en",
        publisher: { "@id": `${siteUrl}/#person` },
      },
      {
        "@type": "ProfilePage",
        "@id": `${siteUrl}/#profile`,
        url: siteUrl,
        name: seoTitle,
        description: seoDescription,
        isPartOf: { "@id": `${siteUrl}/#website` },
        about: { "@id": `${siteUrl}/#person` },
        mainEntity: { "@id": `${siteUrl}/#person` },
      },
      {
        "@type": "Person",
        "@id": `${siteUrl}/#person`,
        name: site.name,
        url: siteUrl,
        jobTitle: "Senior Software Engineer, Applied AI Builder, Product Manager",
        description: seoDescription,
        address: {
          "@type": "PostalAddress",
          addressCountry: "IN",
        },
        sameAs: [site.linkedin],
        knowsAbout: [...seoKeywords],
      },
      {
        "@type": "ProfessionalService",
        "@id": `${siteUrl}/#services`,
        name: `${site.name} - Website, Web App, Ecommerce, and Applied AI`,
        url: siteUrl,
        description: seoDescription,
        areaServed: ["GB", "US", "CA", "Africa", "Asia"],
        provider: { "@id": `${siteUrl}/#person` },
        serviceType: services.map((service) => service.title),
      },
      {
        "@type": "FAQPage",
        "@id": `${siteUrl}/#faq`,
        url: `${siteUrl}/#faq`,
        mainEntity: faqs.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };
}

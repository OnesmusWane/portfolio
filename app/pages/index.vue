<script setup lang="ts">
const SITE_URL = "https://onesmuswane.netlify.app";
const OG_IMAGE = `${SITE_URL}/og-image.png`;
const EMAIL = "onesmuswane@gmail.com";

const title =
  "Onesmus Wane · Senior Backend Engineer · Laravel, PHP, MySQL, PostgreSQL · Nairobi";
const description =
  "Senior backend engineer in Nairobi. Sole technical owner since 2024 of the Laravel platform My1Health runs on: 53,000+ patients, 350+ hospitals, 50+ insurers, ~99.9% uptime. Laravel, PHP, MySQL, PostgreSQL, Redis, queues and payment integrations.";
const shortTitle = "Onesmus Wane · Senior Backend Engineer (Laravel)";

useSeoMeta({
  title,
  description,
  robots:
    "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1",

  ogType: "profile",
  ogUrl: SITE_URL,
  ogTitle: shortTitle,
  ogDescription: description,
  ogImage: OG_IMAGE,
  ogImageWidth: "1200",
  ogImageHeight: "630",
  ogImageAlt: "Onesmus Wane: I own the Laravel platform a healthcare company runs on.",
  ogSiteName: "Onesmus Wane",
  ogLocale: "en_US",

  twitterCard: "summary_large_image",
  twitterTitle: shortTitle,
  twitterDescription: description,
  twitterImage: OG_IMAGE,
  twitterImageAlt: "Onesmus Wane: I own the Laravel platform a healthcare company runs on.",
});

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: "Onesmus Wane",
  url: SITE_URL,
  image: OG_IMAGE,
  email: `mailto:${EMAIL}`,
  jobTitle: "Senior Backend Engineer",
  description,
  worksFor: {
    "@type": "Organization",
    name: "My1Health Group Limited",
    url: "https://my1health.com/",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Mount Kenya University",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Nairobi",
    addressCountry: "KE",
  },
  sameAs: [
    "https://github.com/OnesmusWane",
    "https://www.linkedin.com/in/onesmus-wane-9a19a61a0",
  ],
  knowsAbout: [
    "Laravel", "PHP", "MySQL", "PostgreSQL", "Redis", "REST APIs",
    "Database design", "Query optimisation", "Row-level security",
    "Queues and background jobs", "Webhooks", "Payment integrations",
    "M-Pesa", "Stripe", "RBAC", "Docker", "Nginx", "GitHub Actions",
    "Vue.js", "Nuxt", "TypeScript", "LLM integrations", "Healthcare software",
  ],
};

useHead({
  link: [{ rel: "canonical", href: SITE_URL }],
  script: [
    { type: "application/ld+json", innerHTML: JSON.stringify(person) },
    {
      type: "application/ld+json",
      innerHTML: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/#webpage`,
        url: SITE_URL,
        name: title,
        description,
        mainEntity: { "@id": `${SITE_URL}/#person` },
        dateModified: "2026-12-05",
        inLanguage: "en",
      }),
    },
  ],
});
</script>

<template>
  <div>
    <TheNav />
    <main>
      <TheHero />
      <TheOwnership />
      <TheProductionRecord />
      <TheDatabaseWork />
      <TheEngineeringLog />
      <TheCaseStudies />
      <TheExperience />
      <TheSkillsMatrix />
      <TheGitHubActivity />
    </main>
    <TheFooter />
  </div>
</template>

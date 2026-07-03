<script setup lang="ts">
const SITE_URL = "https://onesmuswane.netlify.app";
const OG_IMAGE = `${SITE_URL}/og-image.png`;

const title =
  "Onesmus Wane — Backend Engineer · Laravel · PHP · REST APIs · Nairobi, Kenya";
const description =
  "Backend Engineer in Nairobi, Kenya. 5+ years building enterprise platforms used by 53,000+ patients and 350+ hospitals. Laravel · PHP · REST APIs · MySQL · Vue.js · Azure. Currently building AI-powered backend systems.";

useSeoMeta({
  title,
  description,
  keywords:
    "Onesmus Wane, Backend Engineer Kenya, Laravel Developer Nairobi, PHP Developer Kenya, REST API Developer, MySQL Developer Kenya, Vue.js Developer, Laravel API Backend, Healthcare Backend Developer, Enterprise Backend Engineer, System Architecture Kenya, Azure Blob Storage, Backend Engineer Nairobi, Laravel PHP MySQL Redis, AI Backend Engineer, FastAPI Python Kenya, LLM Integration Laravel, TimescaleDB IoT Kenya",
  robots:
    "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1",

  ogType: "website",
  ogUrl: SITE_URL,
  ogTitle: title,
  ogDescription: description,
  ogImage: OG_IMAGE,
  ogImageWidth: "1200",
  ogImageHeight: "630",
  ogImageAlt: "Onesmus Wane — Backend Engineer · Laravel · PHP · REST APIs",
  ogSiteName: "Onesmus Wane",
  ogLocale: "en_US",

  twitterCard: "summary_large_image",
  twitterTitle: title,
  twitterDescription: description,
  twitterImage: OG_IMAGE,
  twitterImageAlt: "Onesmus Wane — Backend Engineer · Laravel · PHP · REST APIs",
});

useHead({
  link: [{ rel: "canonical", href: SITE_URL }],
  script: [
    {
      type: "application/ld+json",
      innerHTML: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: "Onesmus Wane",
        url: SITE_URL,
        image: OG_IMAGE,
        jobTitle: "Backend Engineer",
        description:
          "Backend Engineer specialising in Laravel, PHP, REST APIs, MySQL, and scalable system architecture. 5+ years building enterprise platforms — including the My 1Health system used by 53,000+ patients and 350+ hospitals. Currently building AI-powered backend systems with FastAPI and LLMs.",
        email: "wane.onesmus@my1health.com",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Nairobi",
          addressRegion: "Nairobi County",
          addressCountry: "KE",
        },
        sameAs: [
          "https://github.com/OnesmusWane",
          "https://www.linkedin.com/in/onesmus-wane-9a19a61a0",
        ],
        knowsAbout: [
          "Laravel",
          "PHP",
          "MySQL",
          "PostgreSQL",
          "Redis",
          "REST APIs",
          "System Architecture",
          "Azure Blob Storage",
          "Queue Workers",
          "Authentication",
          "Caching",
          "Vue.js",
          "Nuxt.js",
          "JavaScript",
          "TypeScript",
          "Tailwind CSS",
          "Docker",
          "Nginx",
          "GitHub Actions",
          "Linux",
          "Enterprise Architecture",
          "Healthcare Software",
          "Insurance Management Systems",
          "TimescaleDB",
          "IoT Systems",
          "Agritech",
          "Python",
          "FastAPI",
          "LLM Integrations",
        ],
        hasOccupation: {
          "@type": "Occupation",
          name: "Backend Engineer",
          occupationLocation: {
            "@type": "City",
            name: "Nairobi",
          },
          skills:
            "Laravel, PHP, REST APIs, MySQL, Redis, Vue.js, Azure Blob Storage, System Architecture, Queue Workers",
        },
        availableLanguage: [{ "@type": "Language", name: "English" }],
      }),
    },
    {
      type: "application/ld+json",
      innerHTML: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "Onesmus Wane — Backend Engineer Portfolio",
        description:
          "Personal portfolio of Onesmus Wane, Backend Engineer based in Nairobi, Kenya. Laravel, PHP, REST APIs, MySQL, Vue.js.",
        author: { "@id": `${SITE_URL}/#person` },
        inLanguage: "en-US",
        copyrightYear: 2026,
        copyrightHolder: { "@id": `${SITE_URL}/#person` },
      }),
    },
    {
      type: "application/ld+json",
      innerHTML: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/#webpage`,
        url: SITE_URL,
        name: title,
        description,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#person` },
        author: { "@id": `${SITE_URL}/#person` },
        dateModified: "2026-07-03",
        inLanguage: "en-US",
        breadcrumb: {
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: SITE_URL,
            },
          ],
        },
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
      <TheNowStatus />
      <TheMetricTicker />
      <TheImpactMetrics />
      <TheCaseStudies />
      <TheSkillsMatrix />
      <TheEngineeringChallenges />
      <TheGitHubActivity />
      <TheEngineeringPhilosophy />
      <TheEngineeringLog />
      <TheBuildingInPublic />
      <TheStackTerminal />
      <TheQuarterlyTargets />
      <TheParallelSystems />
    </main>
    <TheFooter />
  </div>
</template>

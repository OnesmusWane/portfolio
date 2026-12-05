<script setup lang="ts">
const { target: sectionRef, isInView } = useInView(0.08)

const roles = [
  {
    period: 'Apr 2024 – Present',
    title: 'Senior Software Engineer & System Owner',
    org: 'My1Health Group · Nairobi',
    current: true,
    summary: 'Sole technical owner of IMS, the platform every business line runs through. Architecture, database, delivery, operations and security, for 53,000+ patients across 20+ countries.',
    points: [
      'Cut peak API timeouts from 12% to under 0.3% with Redis queues and caching',
      'Moved insurance pre-authorisation for 100+ TPAs from polling to webhooks',
      'Built billing and reconciliation across three revenue channels with Stripe and M-Pesa STK Push',
      'Built ticketing across all five business lines, with automatic allocation and routing',
      'Put OpenAI and Claude into production for ticket and conversation triage',
      'Technical lead: planning, code reviews, and mentoring engineers through pairing',
    ],
  },
  {
    period: 'Aug 2021 – Apr 2024',
    title: 'Junior Developer',
    org: 'My1Health Group · Nairobi',
    summary: 'Owned internal products, carried the company\'s biggest migration, and helped build the system I would later run.',
    points: [
      'Key engineer on the 2023 WordPress → Laravel + Vue.js migration: schema redesigned, zero data loss',
      'Engineer in charge of the content publishing portal (PHP, TypeScript)',
      'Developed and supported One Med Pro, the doctor management system',
      'Built the new IMS alongside the senior developer',
      'Confirmed as a permanent employee after the migration',
    ],
  },
  {
    period: 'Jan 2021',
    title: 'Intern',
    org: 'My1Health Group · Nairobi',
    summary: 'Joined the engineering team. Promoted to Junior Developer seven months later.',
    points: [],
  },
  {
    period: 'Jul – Sep 2020',
    title: 'ICT Attachment',
    org: 'Ministry of Industrialization',
    summary: 'Technical support for internal IT systems and LAN infrastructure improvements.',
    points: [],
  },
]

const sideWork = [
  {
    name: 'Veld & Hive',
    role: 'Builder',
    body: 'Multi-tenant farm-to-market platform on Laravel 13 and PostgreSQL.',
  },
  {
    name: 'Trade Hero',
    role: 'Builder',
    body: 'Bot trading workspace on the Deriv API, built test-first.',
  },
  {
    name: 'FieldRun',
    role: 'Contributor',
    body: 'Multi-tenant field-service SaaS on .NET 10 and React. Added structured logging with correlation IDs, ProblemDetails error mapping, health checks and integration tests.',
  },
]

const education = [
  'Diploma in Information Technology · Mount Kenya University',
  'Foundations of AI and Machine Learning · Microsoft (2025)',
  'Machine Learning Programme · Google for Developers',
  'CaMinA Computational Neuroscience Programme · TReND Africa, Rwanda (2024)',
]
</script>

<template>
  <section
    id="experience"
    ref="sectionRef"
    aria-labelledby="experience-heading"
    class="max-w-6xl mx-auto px-4 md:px-8 py-24 border-t border-zinc-800/80"
  >
    <AppSectionHeader
      eyebrow="// experience"
      title="Intern to system owner, at one company"
      heading-id="experience-heading"
      intro="Five years at My1Health, each role with more of the platform on my shoulders."
    />

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-10">
      <!-- Timeline -->
      <ol
        :class="[
          'lg:col-span-2 relative border-l border-zinc-800 ml-1.5 flex flex-col gap-10 transition-all duration-700',
          isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4',
        ]"
      >
        <li v-for="role in roles" :key="role.title" class="relative pl-8">
          <span
            aria-hidden="true"
            :class="[
              'absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full',
              role.current ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)]' : 'bg-zinc-700',
            ]"
          />
          <p class="font-mono text-[11px] uppercase tracking-widest text-zinc-500 mb-1">{{ role.period }}</p>
          <h3 class="text-lg font-semibold text-zinc-100">{{ role.title }}</h3>
          <p class="text-sm text-zinc-500 mb-3">{{ role.org }}</p>
          <p class="text-sm text-zinc-300 leading-relaxed max-w-2xl">{{ role.summary }}</p>
          <ul v-if="role.points.length" class="mt-4 flex flex-col gap-2 max-w-2xl">
            <li v-for="pt in role.points" :key="pt" class="flex items-start gap-2.5 text-sm text-zinc-400 leading-snug">
              <span aria-hidden="true" class="text-blue-500 font-mono text-xs mt-0.5">→</span>
              {{ pt }}
            </li>
          </ul>
        </li>
      </ol>

      <!-- Side column -->
      <aside class="flex flex-col gap-10">
        <div>
          <h3 class="font-mono text-[10px] uppercase tracking-widest text-zinc-500 mb-4">Outside the day job</h3>
          <ul class="flex flex-col gap-4">
            <li v-for="w in sideWork" :key="w.name" class="border border-zinc-800/80 bg-surface rounded-sm p-4">
              <div class="flex items-baseline justify-between gap-3 mb-1.5">
                <span class="text-sm font-medium text-zinc-200">{{ w.name }}</span>
                <span class="font-mono text-[10px] uppercase tracking-widest text-zinc-600">{{ w.role }}</span>
              </div>
              <p class="text-xs text-zinc-400 leading-relaxed">{{ w.body }}</p>
            </li>
          </ul>
        </div>

        <div>
          <h3 class="font-mono text-[10px] uppercase tracking-widest text-zinc-500 mb-4">Education &amp; certifications</h3>
          <ul class="flex flex-col gap-2.5">
            <li v-for="e in education" :key="e" class="text-sm text-zinc-400 leading-snug border-l-2 border-zinc-800 pl-3">
              {{ e }}
            </li>
          </ul>
        </div>
      </aside>
    </div>
  </section>
</template>

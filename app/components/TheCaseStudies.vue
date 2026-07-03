<script setup lang="ts">
import type { CaseStudyDetail } from './TheCaseStudyModal.vue'

interface Project {
  num: string
  tag: string
  title: string
  desc: string
  colSpan: string
  visual: string
  tags: string[]
  metric: string
  detail: CaseStudyDetail
}

const barHeights = [28, 60, 40, 80, 50, 35, 70, 55, 90, 45, 65, 30]

const projects: Project[] = [
  {
    num: '01',
    tag: '[HEALTHTECH / PLATFORM]',
    title: 'My 1Health',
    desc: 'Global medical tourism platform connecting 53,000+ international patients with 350+ accredited hospitals across 20+ countries. End-to-end patient journey from discovery through treatment and recovery.',
    colSpan: 'md:col-span-2',
    visual: 'globe',
    tags: ['Laravel', 'Vue 3', 'Nuxt 3', 'MySQL', 'Azure Blob'],
    metric: 'PATIENTS: 53K+',
    detail: {
      num: '01',
      tag: '[HEALTHTECH / PLATFORM]',
      title: 'My 1Health — Global Medical Tourism Platform',
      subtitle: 'Live production · my1health.com',
      url: 'https://my1health.com/',
      role: 'Lead Developer & System Architect',
      status: 'Live · Active',
      challenge: 'International patients needed a trusted, secure platform to discover accredited hospitals, compare treatment costs, and manage their entire medical journey across 20+ countries — while handling sensitive medical documents and multi-currency transactions with zero off-the-shelf plugins.',
      architecture: [
        { label: 'Nuxt 3 (SSR)', sub: 'public-facing · SEO-optimised · Core Web Vitals target', type: 'frontend' },
        { label: 'Laravel 11 REST API', sub: 'custom backend · entirely bespoke · no plugins', type: 'api' },
        { label: 'Sanctum Auth + RBAC', sub: 'patient · partner · hospital admin sessions', type: 'auth' },
        { label: 'MySQL 8.0 · Redis', sub: 'relational data + session cache', type: 'data' },
        { label: 'Azure Blob Storage', sub: 'medical documents · patient files · secure retrieval', type: 'infra' },
        { label: 'WhatsApp AI Agent · Email · Voice', sub: 'automated multi-channel communications', type: 'service' },
      ],
      contributions: [
        'Designed and built all REST API endpoints — no off-the-shelf plugins',
        'Sanctum authentication for patients, partners, and hospital admins',
        'Azure Blob Storage integration for medical document upload and retrieval',
        'Hospital search, filtering, and multi-currency cost estimation engine',
        'Booking and appointment workflows across 20+ countries',
        'Insurance and TPA referral module backend',
        'WhatsApp AI agent integration for real-time patient support',
        'Led full WordPress → custom Laravel migration with zero data loss',
      ],
      overview: 'Global medical tourism platform built entirely on custom Laravel + Nuxt.js — no off-the-shelf plugins. Every feature designed around the specific workflows of international medical tourism: discovery, vetting, booking, document exchange, and post-treatment follow-up.',
      metrics: [
        { label: 'PATIENTS SERVED', value: '53K+' },
        { label: 'HOSPITAL PARTNERS', value: '350+' },
        { label: 'COUNTRIES', value: '20+' },
        { label: 'UPTIME', value: '~99.9%' },
      ],
      tags: ['Laravel 11', 'Nuxt 3', 'Vue 3', 'MySQL 8.0', 'Redis', 'Azure Blob', 'Sanctum', 'WhatsApp API', 'REST API'],
    },
  },
  {
    num: '02',
    tag: '[HEALTHTECH / BACKEND]',
    title: 'IMS — My 1Health',
    desc: 'The company\'s central nervous system. Four business segments — Insurance, Referral, Online, Affiliates — all housed here, each added as the startup grew. Automated workflows running 24/7 for patients, case officers, and 156 facilities. Every executive report. Every patient notification. Every referral. Sole owner since April 2024. Every failure mine. Every smooth day unremarked.',
    colSpan: 'md:col-span-1',
    visual: 'schema',
    tags: ['Laravel 11', 'MySQL', 'Redis', 'Queue Workers', 'REST API'],
    metric: 'INTERNAL SYSTEM',
    detail: {
      num: '02',
      tag: '[HEALTHTECH / BACKEND]',
      title: 'IMS — My 1Health Information Management System',
      subtitle: 'The foundation every segment runs on · sole infrastructure owner since April 2024',
      role: 'Platform Engineer & Infrastructure Architect — the load-bearing layer all four segment owners build on top of',
      status: 'Live · Active',
      challenge: 'IMS is not one team\'s product — it\'s four teams\' foundation. Each business segment (Insurance, Referral, Online, Affiliates) has its own domain owner who builds and evolves their workflows. But all of those workflows run on infrastructure I architect, maintain, and am accountable for. When a segment owner ships something new, it cannot break the automated pipeline another segment depends on. When any module fails — regardless of whose it is — the recovery clock starts. Sub-30 minutes, any time of day. The system holds real medical records for 53,000+ patients across 20+ countries. Security is not a feature sprint. A data breach here has real consequences for real people. There is no room for approximation.',
      architecture: [
        { label: 'Vue 3 SPA', sub: 'case officer workspace · 56 internal users', type: 'frontend' },
        { label: 'Laravel 11 Modular Monolith', sub: '4 business segments · Insurance · Referral · Online · Affiliates', type: 'api' },
        { label: 'Spatie RBAC + Laravel Policies', sub: '6 user roles · object-level access control', type: 'auth' },
        { label: 'MySQL 8.0 + Redis (dual-role)', sub: 'relational data · cache driver + queue backend', type: 'data' },
        { label: 'Automated Workflows Engine', sub: 'Laravel Horizon · 24/7 pipelines for patients · officers · facilities', type: 'infra' },
        { label: 'Reporting & Analytics Layer', sub: 'executive dashboards · patient flow · TPA settlement · revenue by segment', type: 'api' },
        { label: 'TPA APIs + Webhook Engine', sub: '50+ insurance partner integrations', type: 'service' },
        { label: 'Email · WhatsApp · Voice', sub: 'automated multi-audience notification pipeline', type: 'service' },
      ],
      contributions: [
        'Designed the platform foundation that all four segment owners (Insurance, Referral, Online, Affiliates) build their workflows on top of',
        'Integrated AI modules for automated communications and data extraction across all segments — without coupling segment logic',
        'Maintained sub-30-minute incident recovery SLA — any module, any hour, since April 2024',
        'Security architecture for real medical records: RBAC, object-level Policies, encrypted document storage, full audit trail — zero patient data incidents',
        'Absorbed each new business segment into the architecture without breaking existing automation or requiring downtime',
        'Automated workflows engine: 24/7 pipelines serving patients, case officers, and 156 facilities simultaneously',
        'Executive reporting layer: clean decision-support data across all four segments as the model was still evolving',
        'Redis dual-role architecture: API timeout rate dropped from 12% to <0.3% at peak East African morning load',
      ],
      overview: 'The operational nerve centre of My 1Health. Consolidates every patient-facing workflow — from first inquiry through treatment completion — into a single system with full audit trails and SLA tracking. Sole owner since April 2024: all architectural decisions, delivery, and ~99.9% uptime accountability.',
      metrics: [
        { label: 'PATIENTS MANAGED', value: '53K+' },
        { label: 'FACILITIES', value: '156' },
        { label: 'INCIDENT RESPONSE', value: '<30 min' },
        { label: 'DATA INCIDENTS', value: '0' },
      ],
      modules: [
        { name: 'Platform Foundation', desc: 'The shared infrastructure layer — database, auth, queue system, and event bus — that all four segment owners build their domain workflows on without coupling to each other.' },
        { name: 'AI Communications & Data Extraction', desc: 'Automated multi-channel messaging (WhatsApp, email, voice) and document data extraction integrated across all segments. Shared service — no segment owns it, all depend on it.' },
        { name: 'Insurance & TPA Integration', desc: 'Pre-authorisation, claims submission, and settlement reconciliation across 50+ global providers. Webhook-first — outbound polling reduced 85%.' },
        { name: 'Hospital Referral Engine', desc: 'Automated referral dispatch with real-time status tracking, facility acceptance workflows, and SLA monitoring.' },
        { name: 'Online Channel', desc: 'Direct patient acquisition and booking via the My1Health public platform — feeding into the same case management workflow as offline channels.' },
        { name: 'Affiliates Module', desc: 'Newest business segment — partner and agent referral tracking, commission structures, and attribution reporting. Integrated into the existing platform without redesign.' },
        { name: 'Case Officer Dashboard', desc: 'Unified workspace for 56 internal users: concurrent case management, task queues, in-app messaging, and escalation workflows across all segments.' },
        { name: 'Executive Reporting', desc: 'Decision-support dashboards: patient volume, referral conversion, TPA settlement, revenue by segment — kept accurate as the data model evolved under it.' },
      ],
      tags: ['Laravel 11', 'PHP 8.3', 'MySQL 8.0', 'Redis', 'Laravel Horizon', 'Spatie RBAC', 'Vue 3', 'REST API', 'Webhooks', 'WhatsApp API'],
    },
  },
  {
    num: '03',
    tag: '[AUTOMOTIVE / PLATFORM]',
    title: 'Premax Autocare',
    desc: 'Premium automotive care studio platform for Nairobi\'s luxury vehicle market. Full admin system for managing workshop bookings, service records, inventory, POS, and website content.',
    colSpan: 'md:col-span-1',
    visual: 'diamond',
    tags: ['Laravel', 'Vue 3', 'Nuxt 3', 'MySQL', 'M-Pesa · Stripe'],
    metric: 'PAGE 1 GOOGLE',
    detail: {
      num: '03',
      tag: '[AUTOMOTIVE / PLATFORM]',
      title: 'Premax Autocare — Premium Automotive Studio Platform',
      subtitle: 'Live production · premaxautoservice.co.ke',
      url: 'https://www.premaxautoservice.co.ke/',
      role: 'Lead Developer — built end-to-end from scratch',
      status: 'Live · Active',
      challenge: 'Nairobi\'s premium automotive studio had no digital presence and relied entirely on walk-ins and manual bookings. They needed a complete business platform — not just a website — to capture organic search traffic, automate bookings, and manage workshop operations without hiring a dedicated admin team.',
      architecture: [
        { label: 'Nuxt 3 SSR (public site)', sub: 'SEO-optimised · service showcase · online booking', type: 'frontend' },
        { label: 'Vue 3 SPA (admin panel)', sub: 'workshop management · inventory · POS', type: 'frontend' },
        { label: 'Laravel 11 REST API', sub: 'shared backend · clean API boundaries', type: 'api' },
        { label: 'Sanctum Auth + RBAC', sub: 'role-based access for workshop staff', type: 'auth' },
        { label: 'MySQL 8.0', sub: 'bookings · inventory · service records · orders', type: 'data' },
        { label: 'M-Pesa STK Push · Stripe', sub: 'multi-gateway payment processing', type: 'service' },
        { label: 'Automated Invoicing Engine', sub: 'quotation generation · payment reconciliation', type: 'api' },
      ],
      contributions: [
        'Built entire platform from scratch — public site + admin panel',
        'Online booking system with service slot management',
        'RBAC admin: inventory, POS, booking and purchase management',
        'Stripe + M-Pesa (STK push + code verification) payment integration',
        'Automated quotation and invoice generation',
        'SEO-optimised Nuxt 3 SSR — page 1 Google for target keywords',
        'Social media management tool integration',
        'Modular Laravel + Vue.js architecture with clean API boundaries',
      ],
      overview: 'Complete business platform — not just a website. Customer-facing side covers service showcase, gallery, online booking, and a product boutique. The backend is a full admin system handling inventory, POS, booking management, automated invoicing, and multi-channel payments.',
      metrics: [
        { label: 'SEO RESULT', value: 'Page 1' },
        { label: 'ORGANIC LIFT', value: '+40%' },
        { label: 'PAYMENT GATEWAYS', value: '3' },
        { label: 'BUILD TIME', value: '1 Quarter' },
      ],
      tags: ['Laravel 11', 'Nuxt 3', 'Vue 3', 'MySQL 8.0', 'Sanctum', 'M-Pesa', 'Stripe', 'REST API', 'RBAC', 'GitHub Actions'],
    },
  },
  {
    num: '04',
    tag: '[BRANDING / PLATFORM]',
    title: 'Tej Printbrands',
    desc: 'Creative design, printing and branding platform serving Nairobi enterprises. Public website with e-commerce shop, quote engine, and full content admin for portfolios, services, and client management.',
    colSpan: 'md:col-span-1',
    visual: 'grid',
    tags: ['Laravel', 'Vue 3', 'Nuxt 3', 'MySQL', 'WhatsApp API'],
    metric: '30% ORDERS VIA WHATSAPP',
    detail: {
      num: '04',
      tag: '[BRANDING / PLATFORM]',
      title: 'Tej Printbrands — Creative Studio Business Platform',
      subtitle: 'Live production · tejprintbrands.com',
      url: 'https://tejprintbrands.com/',
      role: 'Lead Developer — built end-to-end from scratch',
      status: 'Live · Active · June 2026',
      challenge: 'A Nairobi-based premium creative studio was running all orders and client management through WhatsApp and email — no online presence, no order tracking, and no way to showcase their portfolio to new clients searching online.',
      architecture: [
        { label: 'Nuxt 3 SSR (public site)', sub: 'service showcase · portfolio · shop · SEO', type: 'frontend' },
        { label: 'Vue 3 SPA (admin panel)', sub: 'content · orders · operations management', type: 'frontend' },
        { label: 'Laravel 11 REST API', sub: 'shared backend · e-commerce + CMS logic', type: 'api' },
        { label: 'MySQL 8.0', sub: 'products · orders · customers · content', type: 'data' },
        { label: 'M-Pesa · Stripe', sub: 'online payment processing', type: 'service' },
        { label: 'WhatsApp Business Integration', sub: 'order channel · now handles ~30% of orders', type: 'service' },
      ],
      contributions: [
        'End-to-end platform built from scratch (public site + admin panel)',
        'E-commerce with cart, checkout, and product catalogue',
        'Online booking and quote request system',
        'WhatsApp order integration — now handles ~30% of orders',
        'Comprehensive content management system',
        'Order management and fulfilment tracking',
        'M-Pesa + Stripe payment processing',
        'SSR public site for SEO-driven customer acquisition',
      ],
      overview: 'End-to-end business platform for a Nairobi creative studio. Public-facing side covers service showcase, portfolio, gallery, blog, and shop with cart and checkout. Admin covers content, orders, and operations. WhatsApp integration added as a bonus feature and now drives ~30% of all orders.',
      metrics: [
        { label: 'WHATSAPP ORDERS', value: '~30%' },
        { label: 'PAYMENT GATEWAYS', value: '2' },
        { label: 'LAUNCHED', value: 'Jun 2026' },
        { label: 'BUILD TIME', value: '1 Quarter' },
      ],
      tags: ['Laravel 11', 'Nuxt 3', 'Vue 3', 'MySQL 8.0', 'M-Pesa', 'Stripe', 'WhatsApp API', 'REST API', 'E-commerce'],
    },
  },
  {
    num: '05',
    tag: '[AGRITECH / AGENTIC AI]',
    title: 'Farm Ecosystem Platform',
    desc: 'Multi-module farm management system with IoT telemetry integration, covering apiculture, poultry, rabbitry, and horticulture. Paired with a consumer marketplace for selling honey and nuts direct-to-buyer.',
    colSpan: 'md:col-span-1',
    visual: 'wave',
    tags: ['Laravel 11', 'TimescaleDB', 'MQTT', 'PostgreSQL', 'LLM Agent'],
    metric: 'IN DEVELOPMENT',
    detail: {
      num: '05',
      tag: '[AGRITECH / AGENTIC AI]',
      title: 'Farm Ecosystem Platform',
      subtitle: 'In active development · Q4 2026 target',
      role: 'Founder & Lead Developer',
      status: 'In Development · Q3 2026',
      challenge: 'Personally running 24 active beehives, 500+ poultry, and 4 acres of horticulture with no data visibility — harvest timing guesswork, manual FCR tracking, and no early warning for hive swarms or crop issues. Off-the-shelf agritech tools don\'t exist for the Kenyan smallholder context.',
      architecture: [
        { label: 'Nuxt 3 (Farm Dashboard)', sub: 'real-time sensor feeds · farm health scores', type: 'frontend' },
        { label: 'Laravel 11 REST API', sub: 'modular farm operations backend', type: 'api' },
        { label: 'MySQL 8.0', sub: 'operational data: hives · flocks · plots · orders', type: 'data' },
        { label: 'TimescaleDB (PostgreSQL)', sub: 'IoT telemetry hypertables · 8-week query: 4.2s → 180ms', type: 'data' },
        { label: 'MQTT Sensor Ingestion', sub: 'weight sensors · soil probes · climate monitors', type: 'ai' },
        { label: 'LLM Agentic Layer', sub: 'harvest timing · anomaly alerts · seasonal planning', type: 'ai' },
        { label: 'Consumer Marketplace + M-Pesa', sub: 'direct honey + nut sales · fulfilment', type: 'service' },
      ],
      contributions: [
        'Dual-database architecture: MySQL (operations) + TimescaleDB (telemetry)',
        'TimescaleDB hypertables with continuous aggregates — query time: 4.2s → 180ms',
        'MQTT sensor ingestion for hive weight, soil moisture, and climate sensors',
        'LLM agent for farm ops recommendations (harvest timing, anomaly detection)',
        'Consumer marketplace for direct honey and nut sales',
        'M-Pesa payment gateway integration',
        'Farm command centre dashboard with AI-generated daily action items',
        'IoT data retention policies: raw 15-min → 90 days, 1-hr aggregates → 2 years',
      ],
      overview: 'Unified farm operations platform born from personally running 24 beehives, 500+ poultry, and 4 acres of horticulture. Bridges farm management software with IoT sensor telemetry and an LLM agent that surfaces predictive insights. Paired with a consumer marketplace cutting out middlemen entirely.',
      metrics: [
        { label: 'HIVES MONITORED', value: '24' },
        { label: 'FLOCK SIZE', value: '500+' },
        { label: 'PLOTS', value: '4 Acres' },
        { label: 'TARGET LAUNCH', value: 'Q4 2026' },
      ],
      modules: [
        { name: 'Farm Command Centre', desc: 'Central dashboard with live sensor feeds, farm health scores, and AI-generated daily action items across all farm units.' },
        { name: 'Apiculture Module', desc: 'Hive registry with IoT weight sensor integration for honey accumulation tracking and swarm early-warning via sudden weight drop patterns.' },
        { name: 'Poultry & Rabbitry Module', desc: 'Flock management with cycle tracking, FCR monitoring, automated climate control schedules, and mortality logging.' },
        { name: 'Horticulture Module', desc: 'Plot management with crop rotation planning, soil moisture telemetry, yield logging, and harvest calendar.' },
        { name: 'IoT Telemetry Layer', desc: 'Real-time sensor ingestion pipeline. Data stored as time-series with 15-min granularity, 90-day raw retention, and 2-year hourly aggregates.' },
        { name: 'Agentic AI Ops', desc: 'LLM agent reading telemetry and farm logs to generate contextual recommendations — harvest timing, feed adjustments, pest risk alerts.' },
        { name: 'Direct Sales Marketplace', desc: 'Consumer storefront for raw honey and nuts. Inventory sync with production logs, order processing, and M-Pesa fulfilment.' },
      ],
      tags: ['Laravel 11', 'PostgreSQL', 'TimescaleDB', 'MySQL 8.0', 'MQTT', 'LLM Agent', 'Nuxt 3', 'REST API', 'M-Pesa'],
    },
  },
]

const selectedProject = ref<CaseStudyDetail | null>(null)
</script>

<template>
  <section
    id="work"
    aria-labelledby="work-heading"
    class="max-w-6xl mx-auto px-4 md:px-8 py-24"
  >
    <div class="flex items-baseline gap-4 mb-12">
      <span class="font-mono text-xs text-zinc-500 uppercase tracking-widest">// selected_work</span>
      <h2 id="work-heading" class="text-2xl font-semibold tracking-tight text-zinc-100">
        Case Studies
      </h2>
      <span aria-hidden="true" class="font-mono text-xs text-zinc-600">05</span>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
      <article
        v-for="project in projects"
        :key="project.num"
        :class="[
          project.colSpan,
          'group relative border border-zinc-800/80 bg-surface p-6 md:p-8 flex flex-col justify-between',
          'hover:-translate-y-1 hover:border-blue-500/60 transition-all duration-200 cursor-pointer min-h-75',
        ]"
        :aria-label="`View ${project.title} case study`"
        role="button"
        tabindex="0"
        @click="selectedProject = project.detail"
        @keydown.enter="selectedProject = project.detail"
        @keydown.space.prevent="selectedProject = project.detail"
      >
        <!-- Arrow indicator -->
        <div class="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity" aria-hidden="true">
          <svg class="w-5 h-5 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M7 17L17 7M17 7H7M17 7v10" />
          </svg>
        </div>

        <div class="flex flex-col gap-5">
          <div class="flex items-center gap-3 font-mono text-xs">
            <span class="text-zinc-500">{{ project.num }}</span>
            <span class="text-blue-500">{{ project.tag }}</span>
          </div>

          <div>
            <h3 class="text-xl md:text-2xl font-semibold text-zinc-100 mb-2 group-hover:text-blue-50 transition-colors">
              {{ project.title }}
            </h3>
            <p class="text-zinc-400 text-sm leading-relaxed">{{ project.desc }}</p>
          </div>

          <!-- Bar chart visual -->
          <div v-if="project.visual === 'bars'" aria-hidden="true" class="w-full h-14 border-y border-zinc-800/50 flex items-center justify-between px-4 my-1 opacity-50">
            <div class="flex gap-1 items-end h-8">
              <div v-for="(h, i) in barHeights" :key="i" class="w-1 bg-zinc-700" :style="{ height: `${h}%` }" />
            </div>
          </div>

          <!-- Globe / network -->
          <div v-else-if="project.visual === 'globe'" aria-hidden="true" class="w-full h-14 border-y border-zinc-800/50 flex items-center justify-center gap-4 my-1 opacity-50 relative overflow-hidden">
            <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.08)_0%,transparent_70%)]" />
            <div class="w-8 h-8 rounded-full border border-zinc-700 relative flex items-center justify-center">
              <div class="absolute w-full h-px bg-zinc-700 rotate-0" />
              <div class="absolute w-full h-px bg-zinc-700 rotate-45" />
              <div class="absolute w-full h-px bg-zinc-700 rotate-90" />
              <div class="w-1.5 h-1.5 bg-blue-500 rounded-full z-10" />
            </div>
            <div class="flex gap-3">
              <div v-for="n in 4" :key="n" class="w-1.5 h-1.5 rounded-full bg-zinc-700" />
            </div>
            <div class="font-mono text-[10px] text-zinc-600">GLOBAL_NETWORK</div>
          </div>

          <!-- Schema grid -->
          <div v-else-if="project.visual === 'schema'" aria-hidden="true" class="w-full h-14 border-y border-zinc-800/50 flex items-center justify-center gap-2 my-1 opacity-50">
            <div class="grid grid-cols-3 gap-1">
              <div v-for="n in 9" :key="n" class="w-4 h-3 border border-zinc-700 rounded-[1px]" :class="[n % 3 === 0 ? 'bg-blue-500/20 border-blue-500/30' : '']" />
            </div>
            <div class="font-mono text-[10px] text-zinc-600 ml-3">DB_SCHEMA</div>
          </div>

          <!-- Diamond -->
          <div v-else-if="project.visual === 'diamond'" aria-hidden="true" class="w-full h-14 border border-zinc-800/50 rounded-sm flex items-center justify-center my-1 opacity-50 relative overflow-hidden">
            <div class="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.1)_0%,transparent_70%)]" />
            <div class="w-8 h-8 border border-zinc-700 rotate-45" />
          </div>

          <!-- Grid -->
          <div v-else-if="project.visual === 'grid'" aria-hidden="true" class="w-full h-14 border-y border-zinc-800/50 flex items-center justify-center gap-1 my-1 opacity-50">
            <div class="grid grid-cols-4 gap-1">
              <div v-for="(color, n) in ['bg-zinc-700','bg-zinc-600','bg-zinc-800','bg-zinc-700','bg-zinc-600','bg-blue-500/30','bg-zinc-700','bg-zinc-600']" :key="n" class="w-4 h-5 rounded-[1px]" :class="color" />
            </div>
          </div>

          <!-- Wave / IoT -->
          <div v-else-if="project.visual === 'wave'" aria-hidden="true" class="w-full h-14 border-y border-zinc-800/50 flex items-center px-4 gap-1 my-1 opacity-50 overflow-hidden">
            <div class="flex gap-0.5 items-center h-8 flex-1">
              <div
                v-for="(h, i) in [40, 55, 35, 70, 45, 60, 30, 75, 50, 65, 40, 55, 35, 70, 45, 60]"
                :key="i"
                class="flex-1 rounded-full"
                :class="i % 4 === 0 ? 'bg-emerald-500/60' : 'bg-zinc-700'"
                :style="{ height: `${h}%` }"
              />
            </div>
            <div class="font-mono text-[10px] text-zinc-600 shrink-0 ml-2">IOT_FEED</div>
          </div>
        </div>

        <!-- Footer -->
        <div class="mt-6 pt-5 border-t border-zinc-800/80 flex flex-col gap-3">
          <div class="flex flex-wrap gap-2 font-mono text-[10px] uppercase text-zinc-500">
            <span v-for="tag in project.tags" :key="tag" class="px-2 py-1 border border-zinc-800">{{ tag }}</span>
          </div>

          <div class="flex items-center justify-between">
            <div class="font-mono text-[10px]" :class="project.metric === 'IN DEVELOPMENT' ? 'text-blue-500/70' : 'text-zinc-400'">
              {{ project.metric }}
            </div>
            <span class="font-mono text-[10px] text-blue-500/50 group-hover:text-blue-500/80 transition-colors">
              → view case study
            </span>
          </div>
        </div>
      </article>
    </div>

    <TheCaseStudyModal :project="selectedProject" @close="selectedProject = null" />
  </section>
</template>

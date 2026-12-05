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
    tag: '[AGRITECH / MULTI-TENANT MARKETPLACE]',
    title: 'Veld & Hive',
    desc: 'A farm-to-market platform I\'m building alone. Hive and livestock lifecycles feed production runs, inventory and a multi-seller honey marketplace. One Laravel 13 API, two Nuxt front ends, and tenant isolation enforced by PostgreSQL itself.',
    colSpan: 'md:col-span-2',
    visual: 'schema',
    tags: ['Laravel 13', 'PostgreSQL 16', 'Redis', 'Reverb', 'Nuxt 4'],
    metric: 'IN DEVELOPMENT · 49 MODELS · ~188 ROUTES',
    detail: {
      num: '01',
      tag: '[AGRITECH / MULTI-TENANT MARKETPLACE]',
      title: 'Veld & Hive: Farm-to-Market Platform',
      subtitle: 'In development · veld-api · veld-core · veld-honey',
      role: 'Sole engineer: architecture, API, database and both front ends',
      status: 'In development',
      challenge: 'A farm runs several kinds of asset at once (hives, rabbits, poultry, crops), each with its own lifecycle, outputs and costs. Veld has to follow an asset from purchase, through production, into sellable stock and revenue. It also has to let many farms and consignment suppliers sell through one marketplace without ever seeing each other\'s data or money.',
      architecture: [
        { label: 'veld-honey · Nuxt 4 storefront', sub: 'shop · per-seller pages · cart · checkout · live stock updates', type: 'frontend' },
        { label: 'veld-core · Nuxt 4 dashboard', sub: 'tenants, suppliers, admins · hives · rabbits · inventory · POS · ledger', type: 'frontend' },
        { label: 'Laravel 13 REST API', sub: '47 controllers · 14 policies · ~19 domain services', type: 'api' },
        { label: 'Sanctum · 2FA · recovery', sub: 'login challenges · account recovery · per-endpoint throttles', type: 'auth' },
        { label: 'PostgreSQL 16', sub: 'forced row-level security · JSONB · append-only ledgers', type: 'data' },
        { label: 'Redis 7 · Reverb', sub: 'queues · cache · WebSocket broadcasts', type: 'infra' },
        { label: 'Payment gateway interface', sub: 'cash live · M-Pesa adapter stubbed for Daraja', type: 'service' },
      ],
      contributions: [
        'Designed a generic asset model: core columns plus JSONB attributes per asset type, with a GIN index',
        'Forced row-level security on every tenant-scoped table, so isolation holds even when a query forgets its scope',
        'Append-only supplier payables: refunds write reversal entries, balances are a SUM',
        'Row locks (SELECT … FOR UPDATE) around payouts, purchases and production-run transitions',
        'Idempotency keys that store request fingerprints and responses, so retries are safe',
        'Event-driven core: 18 domain events, 24 listeners and 20 mailables, with duplicate-delivery protection on queued listeners',
        'Domain events recorded in the same transaction as the change, giving every asset an audit trail',
        'Live stock and order updates pushed to both front ends over Laravel Reverb',
        'Dockerised stack (PHP-FPM, Nginx, PostgreSQL, Redis) with a Postman collection for the API',
      ],
      overview: 'Physical asset → production → inventory → revenue, for many farms in one system. The backend is where most of the engineering lives: tenant isolation in the database, money modelled as ledgers, explicit locking, and an event log behind every state change.',
      metrics: [
        { label: 'MODELS', value: '49' },
        { label: 'API ROUTES', value: '~188' },
        { label: 'MIGRATIONS', value: '90' },
        { label: 'RLS TABLES', value: '26+' },
      ],
      modules: [
        { name: 'Asset lifecycles', desc: 'Hives from purchase to harvest and rest; rabbits with breeding records, litters and pedigree. Every lifecycle step is recorded as an event.' },
        { name: 'Production runs', desc: 'Staged workflows that turn harvests into SKUs, with locked state transitions so two requests can\'t advance the same run.' },
        { name: 'Inventory', desc: 'SKUs, batches, stock levels and stock movements, broadcast live to the storefront when stock changes.' },
        { name: 'Orders & payments', desc: 'Orders, order events, payments and refunds behind a gateway interface. Cash is live; the M-Pesa adapter is stubbed.' },
        { name: 'Supplier marketplace', desc: 'Supplier applications, consignment purchases, commission, payables and payouts, plus subscription plans for tenants.' },
        { name: 'Notifications', desc: 'Domain events such as OrderPlaced, OrderPaid and TenantOnboarded fan out to queued email and in-app notifications.' },
      ],
      tags: ['Laravel 13', 'PHP 8.3', 'PostgreSQL 16', 'Row-Level Security', 'JSONB', 'Redis 7', 'Laravel Reverb', 'Sanctum', 'Nuxt 4', 'Docker'],
    },
  },
  {
    num: '02',
    tag: '[HEALTHTECH / MARKETPLACE]',
    title: 'my1health.com',
    desc: 'Public medical-tourism marketplace connecting patients in 20+ countries with 350+ vetted hospitals. I was a key engineer on its 2023 move from WordPress to custom Laravel and Vue.js, and it feeds patients straight into IMS.',
    colSpan: 'md:col-span-1',
    visual: 'globe',
    tags: ['Laravel', 'Vue.js', 'MySQL', 'WhatsApp'],
    metric: 'LIVE · 20+ COUNTRIES',
    detail: {
      num: '02',
      tag: '[HEALTHTECH / MARKETPLACE]',
      title: 'my1health.com: Global Medical Tourism Marketplace',
      subtitle: 'Live production · my1health.com',
      url: 'https://my1health.com/',
      role: 'Key engineer on the 2023 rebuild; ongoing development',
      status: 'Live',
      challenge: 'International patients need to find accredited hospitals, compare costs, book treatment and share medical documents across borders, then be handed to case officers without re-entering anything. The old WordPress site couldn\'t carry that, and its data had to survive the move.',
      architecture: [
        { label: 'Vue.js public site', sub: 'hospital search · booking flows · cost calculator', type: 'frontend' },
        { label: 'Laravel REST API', sub: 'custom backend replacing WordPress', type: 'api' },
        { label: 'MySQL', sub: 'schema redesigned from the ground up in 2023', type: 'data' },
        { label: 'WhatsApp onboarding bot', sub: 'onboards patients · reads medical, travel and identity documents', type: 'ai' },
        { label: 'IMS', sub: 'insurance and referral cases continue in the internal platform', type: 'service' },
      ],
      contributions: [
        'Key engineer on the WordPress → Laravel + Vue.js migration, with zero data loss',
        'Ground-up database schema redesign as part of the migration',
        'Multi-country hospital search and booking flows',
        'Insurance and referral modules that hand cases to IMS',
        'Health cost calculator',
        'Led the initial build of the WhatsApp patient-onboarding bot',
      ],
      overview: 'The public face of My1Health. Patients discover hospitals, estimate costs and book here. Insurance and referral cases continue inside IMS, the platform I own.',
      metrics: [
        { label: 'COUNTRIES', value: '20+' },
        { label: 'HOSPITALS', value: '350+' },
        { label: 'DATA LOST IN MIGRATION', value: '0' },
        { label: 'MIGRATED', value: '2023' },
      ],
      tags: ['Laravel', 'Vue.js', 'MySQL', 'REST API', 'WhatsApp API', 'OpenAI', 'Claude'],
    },
  },
  {
    num: '03',
    tag: '[AUTOMOTIVE / CLIENT PLATFORM]',
    title: 'Premax Autoservice',
    desc: 'Business platform for a Nairobi car-care studio: a public booking site plus a workshop admin covering inventory, POS, quotations, invoices and payments.',
    colSpan: 'md:col-span-1',
    visual: 'diamond',
    tags: ['Laravel', 'Vue 3', 'Nuxt', 'MySQL', 'M-Pesa · Stripe'],
    metric: 'LIVE · CLIENT WORK',
    detail: {
      num: '03',
      tag: '[AUTOMOTIVE / CLIENT PLATFORM]',
      title: 'Premax Autoservice: Workshop Business Platform',
      subtitle: 'Live production · premaxautoservice.co.ke',
      url: 'https://www.premaxautoservice.co.ke/',
      role: 'Built end to end: public site, admin and API',
      status: 'Live',
      challenge: 'The studio ran on walk-ins and manual bookings. It needed customers to find and book it online, and staff to manage jobs, stock, sales and invoicing without a dedicated admin team.',
      architecture: [
        { label: 'Nuxt public site (SSR)', sub: 'services · gallery · online booking', type: 'frontend' },
        { label: 'Vue 3 admin SPA', sub: 'workshop jobs · inventory · POS', type: 'frontend' },
        { label: 'Laravel REST API', sub: 'one backend for both front ends', type: 'api' },
        { label: 'Sanctum + RBAC', sub: 'role-based access for workshop staff', type: 'auth' },
        { label: 'MySQL 8', sub: 'bookings · inventory · service records · orders', type: 'data' },
        { label: 'M-Pesa · Stripe', sub: 'customer payments', type: 'service' },
      ],
      contributions: [
        'Public site and admin panel built from scratch on one Laravel API',
        'Online booking with service selection',
        'Role-based admin for inventory, POS, bookings and purchases',
        'Quotation and invoice generation',
        'M-Pesa and Stripe payments',
        'Server-rendered public pages for search visibility',
      ],
      overview: 'A full business system, not a brochure site. Customers browse services and book online. Staff run the workshop, stock, point of sale and invoicing from the admin.',
      metrics: [
        { label: 'STATUS', value: 'Live' },
        { label: 'FRONT ENDS', value: '2' },
        { label: 'PAYMENTS', value: 'M-Pesa · Stripe' },
        { label: 'ACCESS', value: 'Role-based' },
      ],
      tags: ['Laravel', 'Nuxt', 'Vue 3', 'MySQL 8', 'Sanctum', 'M-Pesa', 'Stripe', 'REST API', 'RBAC'],
    },
  },
  {
    num: '04',
    tag: '[PRINT & BRANDING / CLIENT PLATFORM]',
    title: 'Tej Printbrands',
    desc: 'E-commerce and back office for a Nairobi print studio: catalogue with pricing tiers, quotes, invoices, bookings, and a site the client edits without a developer.',
    colSpan: 'md:col-span-1',
    visual: 'grid',
    tags: ['Laravel 12', 'Vue 3', 'MySQL', 'TipTap'],
    metric: 'LIVE · CLIENT WORK',
    detail: {
      num: '04',
      tag: '[PRINT & BRANDING / CLIENT PLATFORM]',
      title: 'Tej Printbrands: E-commerce and Back Office',
      subtitle: 'Live production · tejprintbrands.com',
      url: 'https://tejprintbrands.com/',
      role: 'Built end to end: storefront, admin and API',
      status: 'Live',
      challenge: 'The studio took orders over WhatsApp and email, with no catalogue, no order tracking and no way for new clients to see its work. It needed a shop and a back office it could run by itself.',
      architecture: [
        { label: 'Blade storefront', sub: 'catalogue · portfolio · blog · quote requests · checkout', type: 'frontend' },
        { label: 'Vue 3 admin SPA', sub: 'Pinia · TipTap editor · orders · content · task board', type: 'frontend' },
        { label: 'Laravel 12', sub: '30 models · ~92 routes · quotation and invoice services', type: 'api' },
        { label: 'Email two-factor sign-in', sub: 'one-time codes for admin access', type: 'auth' },
        { label: 'MySQL', sub: 'products · pricing tiers · orders · quotations · content', type: 'data' },
        { label: 'Image pipeline', sub: 'WebP thumb, card and hero variants with srcset', type: 'infra' },
      ],
      contributions: [
        'Product catalogue with options and pricing tiers',
        'Quote requests that become quotations, then invoices',
        'Checkout with M-Pesa reference confirmation and bank transfer',
        'Service bookings, order management and a kanban task board',
        'CMS for pages, sections, portfolio, blog, FAQs and testimonials',
        'Upload pipeline that produces WebP variants and srcset for fast pages',
        'Email-based two-factor sign-in for the admin',
      ],
      overview: 'Everything the studio used to do by hand in chat, now in one system: a public shop and portfolio, and an admin for orders, quotes, invoices and content.',
      metrics: [
        { label: 'MODELS', value: '30' },
        { label: 'ROUTES', value: '~92' },
        { label: 'IMAGE VARIANTS', value: '3 / upload' },
        { label: 'STATUS', value: 'Live' },
      ],
      tags: ['Laravel 12', 'PHP 8.2', 'Vue 3', 'Pinia', 'TipTap', 'Tailwind 4', 'MySQL', 'M-Pesa'],
    },
  },
  {
    num: '05',
    tag: '[FINTECH / TRADING TOOLS]',
    title: 'Trade Hero',
    desc: 'A workspace for building, backtesting and running trading bots on the Deriv API. My most test-heavy codebase, with unit tests, Playwright end-to-end suites that include money-safety checks, and CI on every pull request.',
    colSpan: 'md:col-span-1',
    visual: 'bars',
    tags: ['Nuxt 4', 'TypeScript', 'Vitest', 'Playwright'],
    metric: 'EARLY DEVELOPMENT · TESTED',
    detail: {
      num: '05',
      tag: '[FINTECH / TRADING TOOLS]',
      title: 'Trade Hero: Bot Trading Workspace',
      subtitle: 'Early development · github.com/OnesmusWane/trader',
      role: 'Solo: product and engineering',
      status: 'Early development',
      challenge: 'Automated trading touches real money. A bot has to respect stake and loss limits every time, live market data has to stay in sync with the broker\'s clock, and the app must never hold more access to a user\'s account than it needs.',
      architecture: [
        { label: 'Nuxt 4 + TypeScript', sub: 'bot builder · strategy library · markets and charts', type: 'frontend' },
        { label: 'Deriv OAuth', sub: 'read and trade scopes only · no passwords stored', type: 'auth' },
        { label: 'Deriv WebSocket client', sub: 'tick and candle feeds · server clock sync', type: 'service' },
        { label: 'Risk enforcement', sub: 'per-bot and per-account stake and daily-loss limits', type: 'api' },
        { label: 'Nitro server routes', sub: 'transactional email · legal PDFs · CSP hardening', type: 'infra' },
        { label: 'Vitest · Playwright · GitHub Actions', sub: 'unit · mocked e2e · live e2e incl. money-safety', type: 'infra' },
      ],
      contributions: [
        'Deriv WebSocket client with tick and candle feeds and server clock sync',
        'Risk limits enforced per bot and per account',
        'OAuth with the minimum scopes: read and trade, never passwords',
        'Content Security Policy hardening and transactional email',
        'Unit tests for auth, bot schema, run risk and the socket layer',
        'Playwright suites split into mocked (stability, security) and live (sign-in, accounts, money-safety)',
        'CI on every pull request and push to main: typecheck, lint, unit tests, then Playwright',
      ],
      overview: 'Built test-first where money is involved. The interesting work is in the WebSocket layer, the risk checks and the test suites around them.',
      metrics: [
        { label: 'PAGES', value: '16' },
        { label: 'COMPONENTS', value: '114' },
        { label: 'TEST LAYERS', value: '3' },
        { label: 'CI', value: 'Every PR' },
      ],
      tags: ['Nuxt 4', 'Vue 3', 'TypeScript', 'Pinia', 'Zod', 'lightweight-charts', 'Vitest', 'Playwright', 'GitHub Actions'],
    },
  },
]

const selectedProject = ref<CaseStudyDetail | null>(null)
</script>

<template>
  <section
    id="projects"
    aria-labelledby="projects-heading"
    class="max-w-6xl mx-auto px-4 md:px-8 py-24 border-t border-zinc-800/80"
  >
    <AppSectionHeader
      eyebrow="// more_work"
      title="Other systems I've built"
      heading-id="projects-heading"
      intro="Two live client platforms, the company's public marketplace, and two products I'm building on my own time. Open any one for the architecture and what I built."
    />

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

<script setup lang="ts">
const { target: sectionRef, isInView } = useInView(0.08)

const businessLines = ['Referral', 'Insurance', 'Online', 'Affiliates', 'Strategic partnerships']

const capabilities = [
  'WhatsApp messages and calls, programmable voice and email in one inbox',
  'End-to-end ticketing with automatic allocation and workflow routing',
  'Bookings, support and monitoring across all five business lines',
  'Insurance pre-authorisation with 100+ TPA partners',
  'Billing and reconciliation across three revenue channels (Stripe, M-Pesa STK Push)',
  'AI conversation and document analysis',
  'Reporting at several levels for different stakeholders, including PDF output',
]

const dependents = [
  { value: '53,000+', label: 'patients' },
  { value: '350+', label: 'hospitals' },
  { value: '450+', label: 'referral partners' },
  { value: '50+', label: 'insurance partners' },
  { value: '20+', label: 'countries' },
]

const duties = [
  {
    area: 'Architecture',
    body: 'Every structural decision is mine, and the big ones are written up as decision records: MySQL vs PostgreSQL, modular monolith vs microservices, Redis as queue and cache.',
  },
  {
    area: 'Database',
    body: 'I maintain and evolve the schema redesigned in the 2023 migration. It has held through every business line added since, and I keep its indexes and queries tuned as the data grows.',
  },
  {
    area: 'Delivery',
    body: 'Finance, case officers and product designers bring requirements. I turn them into technical designs, then into small, reviewed pull requests shipped through GitHub Actions.',
  },
  {
    area: 'Operations',
    body: 'Docker and Nginx in production, monitoring and alerting, and a sub-30-minute incident response. Fixes go to the root cause, not just back to green.',
  },
  {
    area: 'Security',
    body: 'Role-based access for 6 user types, object-level policies, short-lived signed URLs for medical documents and logged access. Zero patient-data incidents to date.',
  },
  {
    area: 'People',
    body: 'I run code reviews and mentor engineers through pairing. The WhatsApp onboarding bot I started is now owned by a dedicated engineer.',
  },
]

const stack = [
  'PHP 8.3', 'Laravel 11', 'MySQL 8', 'Redis', 'Laravel Horizon', 'Spatie Permission',
  'Vue 3', 'Azure Blob Storage', 'Docker', 'Nginx', 'GitHub Actions', 'OpenAI', 'Claude',
]
</script>

<template>
  <section
    id="system"
    ref="sectionRef"
    aria-labelledby="system-heading"
    class="max-w-6xl mx-auto px-4 md:px-8 py-24 border-t border-zinc-800/80"
  >
    <AppSectionHeader
      eyebrow="// the_system_i_own"
      title="IMS: the platform My1Health runs on"
      heading-id="system-heading"
      intro="IMS is a multi-entity Laravel and Vue.js platform on Docker and Nginx. As a junior developer I helped a senior engineer build it. When he left in April 2024, I took it over as sole technical owner, and I've run it since."
    />

    <div
      :class="[
        'grid grid-cols-1 lg:grid-cols-3 gap-4 transition-all duration-700',
        isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4',
      ]"
    >
      <!-- Business lines -->
      <div class="border border-zinc-800/80 bg-surface rounded-sm p-6 flex flex-col gap-4">
        <h3 class="font-mono text-[10px] uppercase tracking-widest text-zinc-500">Business lines it carries</h3>
        <ul class="flex flex-col gap-2">
          <li v-for="(line, i) in businessLines" :key="line" class="flex items-baseline gap-3">
            <span class="font-mono text-[10px] text-blue-500/70">0{{ i + 1 }}</span>
            <span class="text-zinc-200">{{ line }}</span>
          </li>
        </ul>
        <p class="text-xs text-zinc-500 leading-relaxed mt-auto pt-4 border-t border-zinc-800/60">
          Each line was added as the company grew. None of them could break the automation another one depends on.
        </p>
      </div>

      <!-- What runs through it -->
      <div class="border border-zinc-800/80 bg-surface rounded-sm p-6 flex flex-col gap-4">
        <h3 class="font-mono text-[10px] uppercase tracking-widest text-zinc-500">What runs through it</h3>
        <ul class="flex flex-col gap-2.5">
          <li v-for="cap in capabilities" :key="cap" class="flex items-start gap-2.5 text-sm text-zinc-300 leading-snug">
            <span aria-hidden="true" class="text-blue-500 font-mono text-xs mt-0.5">→</span>
            {{ cap }}
          </li>
        </ul>
      </div>

      <!-- Who depends on it -->
      <div class="border border-zinc-800/80 bg-surface rounded-sm p-6 flex flex-col gap-4">
        <h3 class="font-mono text-[10px] uppercase tracking-widest text-zinc-500">Who depends on it</h3>
        <dl class="flex flex-col divide-y divide-zinc-800/60">
          <div v-for="d in dependents" :key="d.label" class="flex items-baseline justify-between py-2.5 first:pt-0">
            <dt class="text-sm text-zinc-400">{{ d.label }}</dt>
            <dd class="font-mono text-lg font-semibold text-zinc-100">{{ d.value }}</dd>
          </div>
        </dl>
      </div>
    </div>

    <!-- What ownership means -->
    <div class="mt-16">
      <h3 class="text-lg md:text-xl font-semibold text-zinc-100 mb-2">What owning it actually means</h3>
      <p class="text-sm text-zinc-500 mb-8 max-w-2xl">
        There's no separate DBA, DevOps or on-call rota behind me. Every layer below is mine to answer for.
      </p>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-zinc-800/80">
        <div
          v-for="duty in duties"
          :key="duty.area"
          class="p-6 border-r border-b border-zinc-800/80 flex flex-col gap-3 hover:bg-zinc-900/30 transition-colors"
        >
          <span class="font-mono text-[10px] uppercase tracking-widest text-blue-400">{{ duty.area }}</span>
          <p class="text-sm text-zinc-300 leading-relaxed">{{ duty.body }}</p>
        </div>
      </div>
    </div>

    <div class="mt-10 flex flex-wrap items-center gap-2">
      <span class="font-mono text-[10px] uppercase tracking-widest text-zinc-600 mr-2">Stack</span>
      <span
        v-for="s in stack"
        :key="s"
        class="font-mono text-[11px] px-2.5 py-1 border border-zinc-800 text-zinc-400 rounded-sm"
      >{{ s }}</span>
    </div>
  </section>
</template>

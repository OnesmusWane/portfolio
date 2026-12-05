<script setup lang="ts">
const { target: sectionRef, isInView } = useInView(0.08)

const groups = [
  {
    label: 'Laravel & PHP',
    primary: true,
    skills: ['PHP 8', 'Laravel 8 → 13', 'Eloquent', 'Sanctum', 'Horizon', 'Reverb', 'Spatie Permission', 'PHPUnit'],
    proof: 'Five years in production. IMS every day; Veld & Hive on Laravel 13.',
  },
  {
    label: 'Databases',
    primary: true,
    skills: ['MySQL 8', 'PostgreSQL 16', 'Redis', 'Schema design', 'Indexing', 'Query optimisation', 'Row-level security', 'JSONB', 'Migrations'],
    proof: 'A 2023 schema redesign still in service; RLS, ledgers and row locks in Veld & Hive.',
  },
  {
    label: 'Async & integrations',
    primary: true,
    skills: ['Queues & jobs', 'Events & listeners', 'Webhooks', 'REST API design', 'OAuth2', 'Stripe', 'M-Pesa STK Push', 'WhatsApp API', 'Programmable voice'],
    proof: '100+ TPA integrations, three payment channels and five communication channels in IMS.',
  },
  {
    label: 'Security',
    skills: ['RBAC & policies', 'Signed URLs', 'Access logging', 'Two-factor auth', 'Secure coding (OWASP)', 'Regulated health data'],
    proof: 'Real medical records, zero patient-data incidents.',
  },
  {
    label: 'Delivery & operations',
    skills: ['Docker', 'Nginx', 'GitHub Actions', 'CI/CD', 'Linux', 'Monitoring & alerting', 'Incident response', 'Decision records'],
    proof: '~99.9% uptime and a sub-30-minute incident SLA.',
  },
  {
    label: 'AI in production',
    skills: ['OpenAI API', 'Claude API', 'LLM triage & routing', 'Document analysis', 'Agentic coding with review'],
    proof: 'Ticket and conversation triage live in IMS; WhatsApp onboarding bot.',
  },
  {
    label: 'Frontend',
    skills: ['Vue 3', 'Nuxt', 'TypeScript', 'Tailwind CSS', 'Pinia', 'React', 'Next.js'],
    proof: 'Admin panels and storefronts for every platform on this page.',
  },
  {
    label: 'Also',
    skills: ['C# / .NET (working knowledge)', 'MongoDB', 'Vitest', 'Playwright'],
    proof: 'FieldRun contributions; Trade Hero test suites.',
  },
]
</script>

<template>
  <section
    id="skills"
    ref="sectionRef"
    aria-labelledby="skills-heading"
    class="max-w-6xl mx-auto px-4 md:px-8 py-24 border-t border-zinc-800/80"
  >
    <AppSectionHeader
      eyebrow="// skills"
      title="What I work with, and where it's been tested"
      heading-id="skills-heading"
    />

    <dl
      :class="[
        'border-t border-zinc-800/80 transition-all duration-700',
        isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4',
      ]"
    >
      <div
        v-for="g in groups"
        :key="g.label"
        class="grid grid-cols-1 md:grid-cols-[200px_1fr] lg:grid-cols-[200px_1fr_280px] gap-3 md:gap-6 py-5 border-b border-zinc-800/80"
      >
        <dt class="flex items-center gap-2">
          <span
            aria-hidden="true"
            :class="['w-1.5 h-1.5 rounded-full shrink-0', g.primary ? 'bg-blue-500' : 'bg-zinc-600']"
          />
          <span :class="['font-mono text-xs uppercase tracking-widest', g.primary ? 'text-blue-400' : 'text-zinc-400']">
            {{ g.label }}
          </span>
        </dt>
        <dd class="flex flex-wrap gap-2">
          <span
            v-for="s in g.skills"
            :key="s"
            :class="[
              'font-mono text-[11px] px-2.5 py-1 border rounded-sm',
              g.primary ? 'border-blue-500/25 text-zinc-200 bg-blue-500/5' : 'border-zinc-800 text-zinc-400',
            ]"
          >{{ s }}</span>
        </dd>
        <dd class="text-xs text-zinc-500 leading-relaxed md:col-start-2 lg:col-start-auto">{{ g.proof }}</dd>
      </div>
    </dl>
  </section>
</template>

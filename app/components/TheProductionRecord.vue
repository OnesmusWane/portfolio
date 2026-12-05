<script setup lang="ts">
const { target: sectionRef, isInView } = useInView(0.05)

interface Incident {
  area: string
  title: string
  problem: string
  cause?: string
  fix: string
  result: string
  delta: string
}

const incidents: Incident[] = [
  {
    area: 'Performance · Queues',
    title: 'Case officers hitting timeouts every morning',
    problem: '12% of case-officer dashboard API calls timed out during the East African morning peak. Officers were losing unsaved work mid-session.',
    cause: 'Synchronous N+1 queries on patient-aggregation endpoints, with notifications, document work and TPA calls all running inside the request.',
    fix: 'Moved slow work onto Redis-backed queues run by Laravel Horizon, added a 90-second cache on the hot aggregation paths, and replaced the database cache driver with Redis.',
    result: 'Peak timeouts fell to under 0.3%.',
    delta: '12% → <0.3%',
  },
  {
    area: 'Integrations',
    title: 'Polling that was getting us rate-limited',
    problem: 'Three insurance TPA partners sent rate-limit warnings.',
    cause: 'Pre-authorisation status came from cron jobs polling 100+ TPA partners, most of them returning "no change".',
    fix: 'Redesigned the pre-authorisation pipeline to be webhook-driven, so partners push status changes as they happen and the work is processed on the queue.',
    result: 'Thousands of redundant API calls a day removed.',
    delta: 'cron → webhooks',
  },
  {
    area: 'Security · Access control',
    title: 'A Finance user could open patient records (in staging)',
    problem: 'In staging, a Finance-team user could open patient records that weren\'t assigned to them.',
    cause: 'Hand-rolled middleware guards with role checks that had drifted out of sync across routes.',
    fix: 'Rebuilt access control on Spatie Permission for 6 user types, with Laravel Policies for object-level checks and one registry for every permission name.',
    result: 'Caught before production. Access is now checked per record, not just per role.',
    delta: '6 roles · per-record checks',
  },
  {
    area: 'Security · Storage',
    title: 'Medical documents that must never leak',
    problem: 'Patients upload referral letters, scans, lab results, and identity and travel documents. Kept on the app server, they would be large, sensitive and unaudited.',
    fix: 'Stored them in Azure Blob Storage, served only through short-lived, SAS-scoped signed URLs, with every access logged.',
    result: 'Zero patient-data incidents to date.',
    delta: '0 incidents',
  },
  {
    area: 'Migration · Data',
    title: 'Moving the company off WordPress without losing a row',
    problem: 'The 2023 rebrand meant moving the company website from WordPress to a custom Laravel and Vue.js platform, with years of existing data.',
    fix: 'Redesigned the database schema from the ground up and migrated the data into it as a key engineer on the project.',
    result: 'Zero data loss. The schema still carries the platform today, and I was confirmed as a permanent employee on the back of it.',
    delta: '0 rows lost',
  },
  {
    area: 'AI · Automation',
    title: 'Putting LLMs into the support pipeline',
    problem: 'Inquiries arrive across WhatsApp, email and voice, and each one has to reach the right person at the right priority.',
    fix: 'Built LLM-based analysis with OpenAI and Claude that categorises, prioritises and routes tickets and conversations. Led the initial build of the WhatsApp onboarding bot, which also processes medical, travel and identity documents.',
    result: 'Both run in production. The bot now has its own dedicated engineer.',
    delta: 'in production',
  },
]
</script>

<template>
  <section
    id="record"
    ref="sectionRef"
    aria-labelledby="record-heading"
    class="max-w-6xl mx-auto px-4 md:px-8 py-24 border-t border-zinc-800/80"
  >
    <AppSectionHeader
      eyebrow="// production_record"
      title="Problems I found and fixed in production"
      heading-id="record-heading"
      intro="Owning a system means the hard problems arrive without warning. These are six of them, with what caused each one and what changed after the fix."
    />

    <ol class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <li
        v-for="(item, i) in incidents"
        :key="item.title"
        :class="[
          'border border-zinc-800/80 bg-surface rounded-sm p-6 md:p-7 flex flex-col gap-5 transition-all duration-500 hover:border-zinc-700',
          isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4',
        ]"
        :style="{ transitionDelay: isInView ? `${i * 60}ms` : '0ms' }"
      >
        <div class="flex items-start justify-between gap-4">
          <div class="flex flex-col gap-2">
            <span class="font-mono text-[10px] uppercase tracking-widest text-blue-400">{{ item.area }}</span>
            <h3 class="text-lg font-semibold text-zinc-100 leading-snug">{{ item.title }}</h3>
          </div>
          <span class="font-mono text-xs text-emerald-400 border border-emerald-500/20 bg-emerald-500/5 px-2 py-1 rounded-sm shrink-0 whitespace-nowrap">
            {{ item.delta }}
          </span>
        </div>

        <dl class="flex flex-col gap-4 text-sm leading-relaxed">
          <div class="flex flex-col gap-1">
            <dt class="font-mono text-[10px] uppercase tracking-widest text-zinc-600">Problem</dt>
            <dd class="text-zinc-400">{{ item.problem }}</dd>
          </div>
          <div v-if="item.cause" class="flex flex-col gap-1">
            <dt class="font-mono text-[10px] uppercase tracking-widest text-zinc-600">Root cause</dt>
            <dd class="text-zinc-400">{{ item.cause }}</dd>
          </div>
          <div class="flex flex-col gap-1">
            <dt class="font-mono text-[10px] uppercase tracking-widest text-zinc-600">Fix</dt>
            <dd class="text-zinc-300">{{ item.fix }}</dd>
          </div>
          <div class="flex flex-col gap-1 pt-4 border-t border-zinc-800/60">
            <dt class="font-mono text-[10px] uppercase tracking-widest text-zinc-600">Result</dt>
            <dd class="text-zinc-100">{{ item.result }}</dd>
          </div>
        </dl>
      </li>
    </ol>
  </section>
</template>

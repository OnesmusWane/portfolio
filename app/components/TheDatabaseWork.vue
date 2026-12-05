<script setup lang="ts">
const { target: sectionRef, isInView } = useInView(0.08)

const mysql = [
  {
    title: 'A schema that has lasted',
    body: 'Redesigned the database from the ground up for the 2023 WordPress → Laravel migration, with zero data loss. It has carried every business line added since.',
  },
  {
    title: 'Queries that hold up at peak',
    body: 'Removed N+1 patterns from the hot dashboard endpoints and moved caching from the database driver to Redis. Peak API timeouts dropped from 12% to under 0.3%.',
  },
  {
    title: 'Ongoing schema and index work',
    body: 'New modules, reports and integrations land as migrations I design and review, with indexes and queries tuned as data volume grows.',
  },
  {
    title: 'The engine chosen on purpose',
    body: 'MySQL 8.0 over PostgreSQL for production: managed hosting, backups and point-in-time recovery with no DBA, for a small team. Written up as a decision record.',
  },
]

const postgres = [
  {
    title: 'Tenant isolation inside the database',
    body: 'Forced row-level security on 26+ tenant-scoped tables, keyed to a per-request app.tenant_id setting. A forgotten where clause can\'t leak another farm\'s data.',
  },
  {
    title: 'Money as an append-only ledger',
    body: 'Supplier payables are never updated in place. A refund writes a reversal entry, and the outstanding balance is just a SUM over unpaid rows.',
  },
  {
    title: 'Concurrency handled explicitly',
    body: 'SELECT … FOR UPDATE row locks around payouts, supplier purchases and production-run transitions, so two requests can\'t spend the same balance.',
  },
  {
    title: 'Safe retries and an audit trail',
    body: 'Idempotency keys store each request\'s fingerprint and response. Domain events are written in the same transaction as the change they describe.',
  },
  {
    title: 'Postgres features where they earn it',
    body: 'JSONB attributes with a GIN index for per-asset-type data, partial indexes and CHECK constraints where Laravel\'s schema builder can\'t express them.',
  },
]
</script>

<template>
  <section
    id="data"
    ref="sectionRef"
    aria-labelledby="data-heading"
    class="max-w-6xl mx-auto px-4 md:px-8 py-24 border-t border-zinc-800/80"
  >
    <AppSectionHeader
      eyebrow="// databases"
      title="The data layer is where I put the most care"
      heading-id="data-heading"
      intro="Application code gets rewritten. Data has to survive every rewrite. Most of my work is keeping schemas correct, fast and safe while the business changes around them."
    />

    <div
      :class="[
        'grid grid-cols-1 lg:grid-cols-2 gap-4 transition-all duration-700',
        isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4',
      ]"
    >
      <!-- MySQL -->
      <article class="border border-zinc-800/80 bg-surface rounded-sm p-6 md:p-8 flex flex-col gap-6">
        <header class="flex flex-col gap-1.5">
          <span class="font-mono text-[10px] uppercase tracking-widest text-blue-400">MySQL 8 · Redis · in production</span>
          <h3 class="text-xl font-semibold text-zinc-100">My1Health IMS</h3>
          <p class="text-sm text-zinc-500">53,000+ patients' records, five business lines, one schema.</p>
        </header>
        <ul class="flex flex-col gap-5">
          <li v-for="item in mysql" :key="item.title" class="flex flex-col gap-1 border-l-2 border-zinc-800 pl-4">
            <span class="text-sm font-medium text-zinc-200">{{ item.title }}</span>
            <span class="text-sm text-zinc-400 leading-relaxed">{{ item.body }}</span>
          </li>
        </ul>
      </article>

      <!-- PostgreSQL -->
      <article class="border border-zinc-800/80 bg-surface rounded-sm p-6 md:p-8 flex flex-col gap-6">
        <header class="flex flex-col gap-1.5">
          <span class="font-mono text-[10px] uppercase tracking-widest text-emerald-400">PostgreSQL 16 · designed from scratch</span>
          <h3 class="text-xl font-semibold text-zinc-100">Veld &amp; Hive</h3>
          <p class="text-sm text-zinc-500">A multi-tenant marketplace that handles other people's money. 90 migrations so far.</p>
        </header>
        <ul class="flex flex-col gap-5">
          <li v-for="item in postgres" :key="item.title" class="flex flex-col gap-1 border-l-2 border-zinc-800 pl-4">
            <span class="text-sm font-medium text-zinc-200">{{ item.title }}</span>
            <span class="text-sm text-zinc-400 leading-relaxed">{{ item.body }}</span>
          </li>
        </ul>
      </article>
    </div>

    <!-- Real code -->
    <figure class="mt-4 border border-zinc-800/80 bg-[#0A0A0C] rounded-sm overflow-hidden">
      <div class="flex items-center justify-between px-4 h-10 border-b border-zinc-800/80">
        <span class="font-mono text-[10px] uppercase tracking-widest text-zinc-500">veld-api · enable_tenant_row_level_security.php</span>
        <span class="font-mono text-[10px] text-zinc-600 hidden sm:inline">from the repository, unedited</span>
      </div>
      <pre class="p-4 md:p-6 overflow-x-auto text-[12px] md:text-[13px] leading-relaxed font-mono text-zinc-300"><code><span class="text-zinc-500">foreach (self::TENANT_SCOPED_TABLES as $table) {</span>
    DB::statement(<span class="text-emerald-300">"alter table {$table} enable row level security"</span>);
    DB::statement(<span class="text-emerald-300">"alter table {$table} force row level security"</span>);
    DB::statement(<span class="text-emerald-300">&lt;&lt;&lt;SQL
        create policy tenant_isolation on {$table}
        using (tenant_id = nullif(current_setting('app.tenant_id', true), '')::uuid)
        with check (tenant_id = nullif(current_setting('app.tenant_id', true), '')::uuid)
        SQL</span>);
<span class="text-zinc-500">}</span></code></pre>
      <figcaption class="px-4 md:px-6 pb-5 text-xs text-zinc-500 leading-relaxed max-w-3xl">
        <span class="text-zinc-300">force</span> applies the policy to the table owner too, and
        <span class="text-zinc-300">with check</span> blocks writes into another tenant, not just reads.
        If no tenant is set, the policy matches nothing, so the default is to fail closed.
      </figcaption>
    </figure>
  </section>
</template>

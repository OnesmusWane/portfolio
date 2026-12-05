<script setup lang="ts">
import type { ADR } from '~/types/adr'

const adrs: ADR[] = [
  {
    id: 'ADR-042',
    fileName: 'ADR_042_REDIS_DUAL_ROLE.MD',
    title: 'Redis as Both Queue Backend and Primary Cache Driver',
    projectTag: '[MY1HEALTH_IMS]',
    readTime: '5 MIN',
    status: 'ACCEPTED',
    summary: {
      context: 'IMS processes three concurrent async workloads — insurance pre-auth dispatching, hospital referral notifications, and patient document ingestion — all synchronously, causing API gateway timeouts under peak East African morning load.',
      decision: 'Deploy Redis as both the Laravel Horizon queue backend and the primary cache driver, replacing the database cache driver and eliminating sync processing entirely.',
      tradeoff: 'Redis adds a stateful dependency and single-point-of-failure risk (mitigated with Sentinel), but the 10× throughput gain and sub-millisecond cache reads outweigh the operational overhead for the team size.',
    },
    sections: [
      {
        title: 'Context',
        body: 'My 1Health IMS handles three distinct async-worthy workloads running synchronously in the request cycle:\n\n1. Insurance pre-authorisation dispatch — submitting structured requests to 100+ TPA endpoints with varying SLA response times (2 min to 48 hrs)\n2. Hospital referral notifications — sending structured referral packets and awaiting acknowledgement confirmations\n3. Patient document ingestion — processing uploaded PDFs, X-rays, and lab reports through a pipeline of validation, OCR extraction, and record linkage\n\nDuring peak hours (08:00–11:00 EAT), simultaneous document uploads and referral dispatches were blocking PHP-FPM workers. The shared nginx pool would exhaust available workers within 3–4 minutes of peak onset, causing 504 timeouts visible to case officers. Compounding this, the application cache was running on the database driver — meaning cache reads were issuing SQL queries, adding latency to every authenticated request.',
      },
      {
        title: 'Decision',
        body: 'Redis deployed in dual role:\n\nQUEUE BACKEND (via Laravel Horizon):\n- 3 dedicated Horizon worker processes for document ingestion (CPU-bound)\n- 2 workers for referral dispatch (I/O-bound, high concurrency)\n- 2 workers for insurance pre-auth (rate-limited per TPA)\n- Priority queues: critical → standard → batch\n- Dead-letter queue with Slack alert on failure spike\n- Auto-scaling supervisor: 2–10 workers based on queue depth\n\nCACHE DRIVER:\n- All authenticated session data\n- Hospital and TPA configuration profiles (60-min TTL)\n- Exchange rate snapshots for multi-currency billing (15-min TTL)\n- Permission/role resolution cache (invalidated on role change event)',
      },
      {
        title: 'Consequences',
        body: 'Positive:\n- API timeout rate dropped from 12% at peak to <0.3% within one week of deployment\n- Cache read latency: 320ms avg (DB driver) → 1.8ms avg (Redis)\n- Horizon dashboard gives real-time visibility into job throughput, worker health, and failure rates — previously invisible in sync processing\n- Idempotent job design, enforced by code review, eliminated the duplicate-dispatch bug class entirely\n\nNegative:\n- Redis is now a hard infrastructure dependency — its failure takes down both queues and cache simultaneously. Mitigated with Redis Sentinel (1 primary, 2 replicas) and a circuit breaker that falls back to DB cache on Redis unavailability\n- Eventual consistency is now a first-class design constraint. All jobs carry idempotency keys. Consumers are written to be re-runnable without side effects.',
      },
    ],
  },
  {
    id: 'ADR-055',
    fileName: 'ADR_055_MODULAR_MONOLITH.MD',
    title: 'Modular Monolith over Microservices for IMS',
    projectTag: '[MY1HEALTH_IMS]',
    readTime: '6 MIN',
    status: 'ACCEPTED',
    summary: {
      context: 'Architecture planning for IMS surfaced a microservices vs monolith debate — five distinct domains (Patients, Referrals, Insurance, Rewards, Reports) each with independent scaling needs, but a small engineering team.',
      decision: 'Modular monolith: a single Laravel application with strict domain module boundaries — own routes, services, models, and events per domain — communicating via Laravel events and service contracts, never direct cross-module model imports.',
      tradeoff: 'Sacrifices independent deployability per domain, but eliminates distributed system complexity (network calls, distributed tracing, service discovery) that would consume the team\'s entire operational capacity.',
    },
    sections: [
      {
        title: 'Context',
        body: 'IMS serves five clearly bounded domains:\n- Patient Management (intake, KYC, profile, history)\n- Referral Engine (hospital matching, dispatch, tracking)\n- Insurance & TPA (pre-auth, billing, reconciliation)\n- Rewards & Loyalty (points, redemption, tier management)\n- Reporting & Analytics (case officer dashboards, executive views)\n\nThe temptation to split these into microservices was real — each domain has different scaling characteristics and different change velocity. Insurance integration changes rarely; Referral Engine changes weekly. However, the engineering team is small. The overhead of maintaining 5+ separately deployed services on cloud infrastructure without a dedicated DevOps function was evaluated against a well-structured monolith.',
      },
      {
        title: 'Decision',
        body: 'Modular monolith with enforced domain boundaries inside a single Laravel 11 application:\n\nStructure: app/Modules/{Domain}/{Controllers,Services,Models,Events,Jobs,Requests}\n\nEnforced constraints:\n- No model from Domain A is directly imported into Domain B\n- Cross-domain data flow uses Laravel Events (fired by the originating domain, listened by dependents) or explicit Service Contracts (interfaces in a shared Contracts layer)\n- Each module has its own database migration directory and seeds\n- PHPStan at level 8 enforces type boundaries; a custom architectural rule (php-arkitect) fails CI if cross-module model imports are detected\n\nThis gives extraction paths: when a domain is ready to break out as a service, its boundary is already clean.',
      },
      {
        title: 'Consequences',
        body: 'Positive:\n- Single deployment target — one Dockerfile, one CI pipeline, one monitoring dashboard\n- Transactional integrity across domain boundaries where needed (a referral creation and its audit log in one DB transaction, not two distributed writes)\n- Onboarding friction eliminated — new developer runs one environment, not five\n- Domain boundaries enforced by CI catch architectural drift immediately\n\nNegative:\n- Cannot scale the Insurance domain independently without scaling the whole application. Currently acceptable — the Insurance module processes ~200 requests/hour, well within single-instance capacity\n- Shared deployment means a crash in Reporting (rare but happened during a bad aggregation query) takes down all domains. Resolved by moving all long-running report generation to background jobs\n\nStatus: Will revisit when Insurance integration volume crosses 5,000 pre-auth/day.',
      },
    ],
  },
  {
    id: 'ADR-038',
    fileName: 'ADR_038_RBAC_SPATIE.MD',
    title: 'RBAC Architecture: Spatie/Permission + Policy Layer',
    projectTag: '[MY1HEALTH_IMS]',
    readTime: '5 MIN',
    status: 'ACCEPTED',
    summary: {
      context: 'IMS has 6 user types with non-overlapping permission sets. Hand-rolled middleware guards accumulated inconsistencies across 3 sprints, with a staging incident where a Finance team member could view unassigned patient records.',
      decision: 'Adopt Spatie Laravel-Permission for role/permission storage, layered with Laravel Policies for object-level authorization. A custom PermissionRegistry class centralises all permission string constants.',
      tradeoff: 'Spatie adds a package dependency and extra tables. The PermissionRegistry pattern adds ceremony, but eliminates the typo-driven permission bug class that caused the staging incident.',
    },
    sections: [
      {
        title: 'Context',
        body: 'IMS serves 6 distinct user types with non-overlapping access requirements:\n\n- Super Admin: full system access\n- Case Officer: own assigned patient cases, referral dispatch, document upload\n- Hospital Partner Admin: their hospital\'s inbound referrals only\n- TPA / Insurance Analyst: their TPA\'s pre-auth queue and billing records\n- Finance Team: billing data, settlement records, no patient clinical data\n- Read-Only Auditor: full read, no write, no PII fields\n\nThe early implementation used Laravel middleware with hardcoded role name checks ($user->hasRole(\'case_officer\')). Across 3 sprints, inconsistencies accumulated — one route checked for \'CaseOfficer\', another for \'case_officer\'. A staging incident confirmed that a Finance user could retrieve patient records via a route that had the wrong guard. This was a data integrity risk in a HIPAA-adjacent context.',
      },
      {
        title: 'Decision',
        body: 'Two-layer access control:\n\nLAYER 1 — Spatie Laravel-Permission:\n- All roles and permissions stored in spatie_roles / spatie_permissions tables\n- Permissions follow a verb-resource-scope pattern: patients.view.assigned, referrals.dispatch, billing.view.all\n- Permissions are cached via Redis (flushed on role/permission change)\n- Roles assigned at registration; adjustable by Super Admin only\n\nLAYER 2 — Laravel Policies (object-level):\n- PatientPolicy: canView(), canEditRecord(), canExportData()\n- ReferralPolicy: canDispatch(), canViewStatus()\n- Object-level checks verify ownership/assignment, not just role membership\n- Policies are unit-tested in isolation from HTTP layer\n\nPERMISSION REGISTRY:\n- A single PermissionRegistry::class holds all permission string constants\n- Every gate check, policy call, and Spatie assignment references the registry — no raw strings anywhere in application code\n- Custom PHPStan rule fails build on raw permission strings outside the registry',
      },
      {
        title: 'Consequences',
        body: 'Positive:\n- Permission typo bug class eliminated entirely — the staging incident type cannot recur\n- Policies enable granular object-level tests: "Case Officer A cannot see Case Officer B\'s patient" is a 5-line PHPUnit test\n- Redis-cached permissions: gate check latency 3ms → 0.4ms\n- Auditor role added in 20 minutes — define permissions in registry, assign Spatie role, done\n\nNegative:\n- Spatie adds 4 extra tables and its own cache key namespace. Non-trivial to remove if we change strategy\n- The PermissionRegistry adds a mandatory extra step for any new permission — intentionally so. New team members occasionally forget this and CI catches it',
      },
    ],
  },
  {
    id: 'ADR-029',
    fileName: 'ADR_029_MYSQL_OVER_POSTGRES.MD',
    title: 'MySQL 8.0 by Default; PostgreSQL Where the Database Must Enforce Isolation',
    projectTag: '[MULTI_PLATFORM]',
    readTime: '4 MIN',
    status: 'ACCEPTED',
    summary: {
      context: 'Every new project needed a relational DB. PostgreSQL offered technically superior features (JSONB, RLS, pgvector, LISTEN/NOTIFY) but Kenyan managed hosting providers — Safaricom Dev Cloud, Cloudoon, cPanel VPS — offer MySQL 8.0 as the only fully managed option.',
      decision: 'MySQL 8.0 for IMS, Premax, and Tej Printbrands. PostgreSQL only where a feature MySQL lacks is a hard requirement — in practice Veld & Hive, which needs row-level security and JSONB.',
      tradeoff: 'Miss advanced PostgreSQL features but gain fully managed DB hosting, automatic backups, and zero DBA overhead on lean teams.',
    },
    sections: [
      {
        title: 'Context',
        body: 'Three separate projects — IMS, Premax Autocare, and Tej Printbrands — all needed a production relational database in 2025. The evaluation was between:\n\nMySQL 8.0:\n- Available as a fully managed service from every Kenyan hosting provider we use\n- Excellent Laravel Eloquent integration (migrations, factories, JSON columns)\n- Team has 5+ years of production MySQL operations experience\n- Automatic backups, point-in-time recovery managed by provider\n\nPostgreSQL 16:\n- Technically superior: JSONB with GIN indexing, Row-Level Security, LISTEN/NOTIFY, pgvector extension\n- No managed offering from Safaricom Dev Cloud or Cloudoon without self-managed EC2-equivalent\n- Self-managed Postgres means the team owns backups, WAL archiving, vacuum tuning, and upgrades\n- With a small team across all projects, this is unsustainable',
      },
      {
        title: 'Decision',
        body: 'MySQL 8.0 for all production relational data on IMS, Premax, and Tej Printbrands. The following MySQL 8.0 features cover the use cases that would otherwise pull us to Postgres:\n\n- Native JSON columns with JSON_EXTRACT and generated virtual columns for indexing (replaces simple JSONB)\n- MySQL roles for application user privilege scoping (replaces need for RLS in current access patterns)\n- Window functions (ROW_NUMBER, RANK, LAG) for reporting queries\n- Full-text search (replaces simple Postgres tsvector use cases)\n\nPostgreSQL exception: Veld & Hive, a multi-tenant marketplace, runs on PostgreSQL 16. Database-enforced tenant isolation (row-level security) and JSONB attributes per asset type are hard requirements there, and they justify owning the database operations.',
      },
      {
        title: 'Consequences',
        body: 'Positive:\n- Zero DBA overhead on three production systems — provider handles backups, failover, patching\n- Consistent toolchain across IMS, Premax, and Tej — knowledge transfers directly\n- Laravel migration compatibility: no Postgres-specific migration syntax to guard against\n\nNegative:\n- No pgvector — if we add semantic search to IMS (e.g., case similarity matching), we\'ll need an external vector store (Pinecone or a dedicated Postgres instance)\n- No native RLS — data isolation is enforced at the Eloquent/Policy layer. Higher application-layer discipline required\n- MySQL JSON column indexing is less capable than Postgres JSONB + GIN. Accepted for current query patterns; flagged for review if JSON query complexity increases\n\nReview trigger: if any MySQL platform crosses 10M rows in JSON-heavy tables, re-evaluate Postgres migration.',
      },
    ],
  },
  {
    id: 'ADR-047',
    fileName: 'ADR_047_WEBHOOK_VS_POLLING.MD',
    title: 'Insurance Pre-Auth: Webhook Push over Polling',
    projectTag: '[MY1HEALTH_IMS]',
    readTime: '5 MIN',
    status: 'ACCEPTED',
    summary: {
      context: 'TPA pre-authorisation response times range from 2 minutes to 48 hours. Cron-based polling (every 5 min, all 100+ TPA integrations) generated thousands of no-change API calls daily and triggered rate-limit warnings from 3 TPAs within 6 weeks of launch.',
      decision: 'Webhook-first architecture: TPAs push status updates to a signed IMS endpoint. A Redis-queued polling fallback at 30-minute intervals covers legacy TPAs without webhook support.',
      tradeoff: 'Exposes a public webhook endpoint requiring per-TPA HMAC signature verification, and maintains dual-path complexity for legacy integrations — but cuts outbound API calls by 85% and eliminates rate-limit risk.',
    },
    sections: [
      {
        title: 'Context',
        body: 'When a case officer submits a pre-authorisation request to an insurance TPA on behalf of a patient, the TPA\'s review process is asynchronous — responses arrive anywhere from 2 minutes to 48 hours depending on the TPA, coverage type, and treatment complexity.\n\nThe original IMS implementation used a Laravel scheduled command that ran every 5 minutes, looping through all open pre-auth requests and calling each TPA\'s status endpoint. Within 6 weeks of production launch:\n\n- 3 TPAs sent rate-limiting warnings (429 responses began appearing)\n- One TPA escalated the volume as a potential breach of its API terms\n- Daily outbound call volume: ~14,400 calls (100 TPAs × 12 polls/hour × 12 hours active)\n- Status-changed calls: ~120/day — meaning 99.2% of calls returned no useful information\n\nThis was clearly unsustainable.',
      },
      {
        title: 'Decision',
        body: 'WEBHOOK-FIRST:\n- IMS exposes a single pre-auth status webhook endpoint: POST /api/webhooks/preauth/{tpa_code}\n- Each TPA integration is configured with its specific HMAC signing secret during onboarding\n- Incoming webhooks are verified (HMAC-SHA256 signature on raw payload + timestamp replay-attack window of 5 minutes)\n- Verified payloads are pushed to a dedicated Redis webhook queue and processed by a single Horizon worker\n- Processing: update pre-auth status → fire PreAuthStatusChanged event → notify assigned case officer via in-app notification + email\n\nPOLLING FALLBACK (legacy TPAs only):\n- 18 of 100+ TPA integrations do not support webhooks\n- These are polled via a rate-limited queue job at 30-minute intervals per TPA (not per request)\n- Job throttles to 1 outbound call per TPA per 30 min regardless of open pre-auth count\n- Fallback clearly flagged in TPA configuration: webhook_capable: false',
      },
      {
        title: 'Consequences',
        body: 'Positive:\n- Outbound API calls: 14,400/day → 2,160/day (fallback polling only) = 85% reduction\n- Zero rate-limit incidents since migration (3 months)\n- Pre-auth status update latency: was up to 5 minutes lag (polling interval), now near-real-time for webhook-capable TPAs\n- Case officers see live status changes in the dashboard without page refresh (WebSocket broadcast on PreAuthStatusChanged event)\n\nNegative:\n- Public webhook endpoint is now an attack surface. HMAC verification is strong, but we also added IP allowlisting for TPAs that publish their IP ranges\n- Replay attack window (5 minutes) was contentious — some TPAs have clock drift > 2 minutes. Had to extend to 5 min and accept a slightly larger replay window\n- Dual-path (webhook + polling) means the same PreAuthStatusChanged event can fire from two different code paths — required careful deduplication using a processed_at idempotency check on the pre-auth record before status update',
      },
    ],
  },
  {
    id: 'VELD-003',
    fileName: 'VELD_003_ROW_LEVEL_SECURITY.MD',
    title: 'Tenant Isolation with PostgreSQL Row-Level Security',
    projectTag: '[VELD_AND_HIVE]',
    readTime: '4 MIN',
    status: 'ACCEPTED',
    summary: {
      context: 'Veld & Hive puts many farms and consignment suppliers in one database: their assets, stock, orders, payments and payouts. Filtering by tenant_id in Eloquent works until one query forgets it, and a marketplace that holds other people\'s money cannot depend on remembering.',
      decision: 'Enforce isolation in PostgreSQL itself. Every tenant-scoped table gets row-level security, enabled and forced, with a tenant_isolation policy that compares tenant_id to a per-request app.tenant_id setting for both reads and writes.',
      tradeoff: 'Every code path must set the tenant before it queries, including queue workers and long-running processes, and cross-tenant admin work needs a deliberate path. In exchange, a missing where clause returns nothing instead of someone else\'s data.',
    },
    sections: [
      {
        title: 'Context',
        body: 'Veld & Hive is a multi-tenant farm-to-market platform. Tenants (farms) record hive and livestock lifecycles, run production, hold inventory and sell through a shared marketplace, alongside consignment suppliers who are paid out from sales.\n\nThat means one database holds many businesses\' operational data and money: orders, payments, refunds, supplier payables and payouts.\n\nThe usual Laravel approach is a global scope that adds where tenant_id = ? to every query. It works, but it is enforced only by convention. A raw query, a report, a new relationship or a job that runs outside the HTTP request can skip it silently, and the failure mode is one farm seeing another farm\'s revenue.',
      },
      {
        title: 'Decision',
        body: 'Move the guarantee into the database:\n\n- Every tenant-scoped table carries a tenant_id (uuid) column. The first migration covers 26 tables: assets, production runs, inventory, orders, payments, refunds, supplier payables and payouts, event logs and sales summaries among them. Tables added later get the same treatment.\n- Each table has row-level security enabled and FORCED, so the policy applies even to the table owner the application connects as.\n- One policy per table, tenant_isolation, with both USING (reads) and WITH CHECK (writes) set to tenant_id = nullif(current_setting(\'app.tenant_id\', true), \'\')::uuid.\n- A TenantContext service sets app.tenant_id with set_config() for each request, once the tenant is resolved.\n\nIf no tenant is set, the setting is empty, nullif() turns it into NULL, and the policy matches no rows. The default is to fail closed.',
      },
      {
        title: 'Consequences',
        body: 'Positive:\n- Isolation no longer depends on every developer remembering a scope. It holds for raw SQL, reports and jobs too.\n- WITH CHECK means a bug can\'t write a row into another tenant\'s data, not just read one.\n- Failing closed turns a missing tenant into an empty result, which is easy to spot in testing, instead of a data leak.\n\nNegative:\n- set_config() is called with is_local = false, so the value lasts for the database session. Anything that reuses a connection across tenants (queue workers, persistent connections) must reset it, or it will act as the previous tenant.\n- Platform-level views (admin dashboards, cross-tenant reporting) need a deliberate, audited path around the policy.\n- PostgreSQL is self-managed here, so backups and upgrades are mine, which is the tradeoff ADR-029 describes.',
      },
    ],
  },
]

const selectedAdr = ref<ADR | null>(null)
const featuredAdr = adrs[0]
const listAdrs = adrs.slice(1)

function statusClass(status: ADR['status']) {
  return {
    ACCEPTED: 'border-emerald-500/20 text-emerald-500/80',
    PROPOSED: 'border-blue-500/20 text-blue-500/80',
    SUPERSEDED: 'border-zinc-800 text-zinc-500',
  }[status]
}
</script>

<template>
  <section
    id="decisions"
    aria-labelledby="decisions-heading"
    class="max-w-6xl mx-auto px-4 md:px-8 py-24 border-t border-zinc-800/80"
  >
    <AppSectionHeader
      eyebrow="// architecture_decision_records"
      title="Decisions I made, and what they cost"
      heading-id="decisions-heading"
      intro="Every significant choice gets written down: the context, the decision and the downside I accepted. These are the records behind the systems above."
    />

    <div class="flex flex-col gap-6">
      <!-- Featured entry -->
      <article
        class="w-full border border-zinc-800/80 bg-surface rounded-sm overflow-hidden group cursor-pointer hover:border-blue-500/50 transition-colors"
        :aria-label="`Architecture Decision Record: ${featuredAdr.title}`"
        @click="selectedAdr = featuredAdr"
      >
        <!-- Terminal header -->
        <div class="h-10 border-b border-zinc-800/80 bg-[#0A0A0C] flex items-center px-4 justify-between" aria-hidden="true">
          <div class="flex gap-2">
            <div class="w-2.5 h-2.5 rounded-full bg-zinc-700" />
            <div class="w-2.5 h-2.5 rounded-full bg-zinc-700" />
            <div class="w-2.5 h-2.5 rounded-full bg-zinc-700" />
          </div>
          <div class="font-mono text-[10px] text-zinc-500 uppercase tracking-widest">{{ featuredAdr.fileName }}</div>
          <div class="w-10" />
        </div>

        <div class="p-6 md:p-8 flex flex-col gap-8">
          <div>
            <div class="flex items-center justify-between mb-4">
              <h3 class="text-xl font-semibold text-zinc-100 group-hover:text-blue-400 transition-colors">
                {{ featuredAdr.title }}
              </h3>
              <svg aria-hidden="true" class="w-5 h-5 text-zinc-600 group-hover:text-blue-500 transition-colors opacity-0 group-hover:opacity-100 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M7 17L17 7M17 7H7M17 7v10" />
              </svg>
            </div>
            <div class="flex flex-wrap items-center gap-3 font-mono text-[10px] uppercase text-zinc-500 tracking-widest">
              <span class="text-zinc-400">{{ featuredAdr.id }}</span>
              <span class="text-zinc-700">·</span>
              <span class="text-blue-500">{{ featuredAdr.projectTag }}</span>
              <span class="text-zinc-700">·</span>
              <span>READ_TIME: {{ featuredAdr.readTime }}</span>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-6 border-y border-zinc-800/50 py-6">
            <div class="flex flex-col gap-2">
              <span class="font-mono text-[10px] uppercase text-zinc-500 tracking-widest">CONTEXT</span>
              <p class="text-sm text-zinc-400 leading-relaxed">{{ featuredAdr.summary.context }}</p>
            </div>
            <div class="flex flex-col gap-2">
              <span class="font-mono text-[10px] uppercase text-zinc-500 tracking-widest">DECISION</span>
              <p class="text-sm text-zinc-400 leading-relaxed">{{ featuredAdr.summary.decision }}</p>
            </div>
            <div class="flex flex-col gap-2">
              <span class="font-mono text-[10px] uppercase text-zinc-500 tracking-widest">TRADEOFF</span>
              <p class="text-sm text-zinc-400 leading-relaxed">{{ featuredAdr.summary.tradeoff }}</p>
            </div>
          </div>

          <div>
            <span class="inline-flex items-center gap-2 font-mono text-xs text-blue-500 group-hover:text-blue-400 transition-colors">
              View full writeup
              <svg aria-hidden="true" class="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M7 17L17 7M17 7H7M17 7v10" />
              </svg>
            </span>
          </div>
        </div>
      </article>

      <!-- Compact list -->
      <div class="flex flex-col gap-3" role="list">
        <article
          v-for="adr in listAdrs"
          :key="adr.id"
          role="listitem"
          class="w-full border border-zinc-800/80 bg-surface rounded-sm p-4 md:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer group hover:border-blue-500/50 hover:-translate-y-0.5 transition-all"
          :aria-label="`Architecture Decision Record: ${adr.title}`"
          @click="selectedAdr = adr"
        >
          <div class="flex flex-col gap-2 flex-1 min-w-0">
            <div class="flex items-center gap-3">
              <span class="font-mono text-[10px] text-zinc-500 shrink-0">{{ adr.id }}</span>
              <h4 class="text-sm md:text-base font-medium text-zinc-200 group-hover:text-blue-400 transition-colors truncate">
                {{ adr.title }}
              </h4>
            </div>
            <div class="flex items-center gap-3 font-mono text-[10px] uppercase text-zinc-500 tracking-widest truncate">
              <span class="text-blue-500">{{ adr.projectTag }}</span>
              <span class="text-zinc-700 hidden sm:inline">·</span>
              <span class="hidden sm:inline truncate">CTX: {{ adr.summary.context }}</span>
            </div>
          </div>

          <div class="shrink-0 flex items-center gap-4">
            <span :class="['font-mono text-[10px] uppercase tracking-widest px-2 py-1 rounded-sm border', statusClass(adr.status)]">
              {{ adr.status }}
            </span>
            <svg aria-hidden="true" class="w-4 h-4 text-zinc-600 group-hover:text-blue-500 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M7 17L17 7M17 7H7M17 7v10" />
            </svg>
          </div>
        </article>
      </div>
    </div>

    <TheADRModal :adr="selectedAdr" @close="selectedAdr = null" />
  </section>
</template>

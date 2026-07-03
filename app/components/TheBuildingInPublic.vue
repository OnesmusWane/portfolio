<script setup lang="ts">
interface JournalEntry {
  week: string
  date: string
  title: string
  body: string
  status: 'done' | 'active' | 'planned'
  tags: string[]
}

// ── Update this array as the project progresses ──────────────────────────────
const entries: JournalEntry[] = [
  {
    week: 'WEEK 00',
    date: '2026-06-23',
    title: 'Scoped the Architecture',
    body: 'Decided on a hybrid backend: Laravel owns the POS core — products, orders, auth, payments, multi-tenancy. FastAPI owns all AI inference. Both share a MySQL database and talk via internal HTTP calls. The goal was not a microservice mesh, just two processes with clear responsibilities and a single deployment target per service.',
    status: 'done',
    tags: ['Laravel', 'FastAPI', 'MySQL', 'System Design'],
  },
  {
    week: 'WEEK 01',
    date: '2026-06-30',
    title: 'First FastAPI Service Running',
    body: 'FastAPI scaffold running locally. The first real problem: authentication. Laravel and FastAPI have no shared session — Laravel issues a short-lived signed token; FastAPI validates it via a shared secret. Stateless by design. This forced a clear API contract boundary early, which feels right.',
    status: 'done',
    tags: ['FastAPI', 'Python', 'JWT', 'Auth'],
  },
  {
    week: 'WEEK 02',
    date: '2026-07-03',
    title: 'Wiring Laravel → FastAPI — First Problem',
    body: 'Building the Laravel service class that calls FastAPI inference endpoints. Immediate issue: inference calls take 500ms–2s and block the request thread. Moving to an async pattern — Laravel dispatches a queued job, FastAPI processes, result lands in Redis, client polls a lightweight status endpoint. Slower to build, cleaner at scale.',
    status: 'active',
    tags: ['Laravel', 'Queues', 'Redis', 'Async Architecture'],
  },
  {
    week: 'WEEK 04',
    date: '2026-07-17',
    title: 'Inventory Forecasting Prototype',
    body: 'Train the first forecasting model on synthetic sales history. Evaluating linear regression (simple, interpretable, easy to retrain) vs LSTM (more accurate, harder for non-ML engineers to debug). Leaning toward linear regression for v1 — correctness beats cleverness on a first build.',
    status: 'planned',
    tags: ['Python', 'scikit-learn', 'ML', 'Forecasting'],
  },
  {
    week: 'WEEK 07',
    date: '2026-08-07',
    title: 'LLM Sales Insight Assistant',
    body: 'Integrate an LLM to answer natural-language business questions: "Which products have low stock but high sales velocity?" Evaluating OpenAI API vs local Ollama. OpenAI is faster to ship; Ollama keeps data on-premise and removes per-token cost at scale. Will prototype both.',
    status: 'planned',
    tags: ['LLMs', 'OpenAI', 'Ollama', 'FastAPI'],
  },
  {
    week: 'WEEK 10',
    date: '2026-08-28',
    title: 'Multi-Tenant Business Dashboard',
    body: 'Business owner view: AI-generated sales narrative, inventory health score, and stock alerts across multiple store locations. This is the product surface that makes the AI useful — not the model, but the interface that explains what the model found.',
    status: 'planned',
    tags: ['Laravel', 'Vue 3', 'Multi-tenancy', 'Product'],
  },
]
// ─────────────────────────────────────────────────────────────────────────────

const { target: sectionRef, isInView } = useInView(0.08)

const statusDot: Record<JournalEntry['status'], string> = {
  done:    'bg-blue-500',
  active:  'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)]',
  planned: 'bg-zinc-700',
}

const statusLabel: Record<JournalEntry['status'], string> = {
  done:    'DONE',
  active:  'ACTIVE',
  planned: 'PLANNED',
}

const statusLabelColor: Record<JournalEntry['status'], string> = {
  done:    'text-blue-500/70',
  active:  'text-emerald-400',
  planned: 'text-zinc-600',
}
</script>

<template>
  <section
    id="journal"
    ref="sectionRef"
    aria-labelledby="journal-heading"
    class="max-w-6xl mx-auto px-4 md:px-8 py-24 border-t border-zinc-800/80"
  >
    <!-- Header -->
    <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-16">
      <div>
        <span class="font-mono text-xs text-zinc-500 uppercase tracking-widest block mb-4">
          // building_in_public
        </span>
        <h2 id="journal-heading" class="text-2xl font-semibold tracking-tight text-zinc-100">
          Engineering Journal
        </h2>
        <p class="font-mono text-xs text-zinc-500 mt-2">
          AI-Powered POS Platform · weekly progress log
        </p>
      </div>
      <p class="font-mono text-[10px] text-zinc-600 max-w-xs text-right leading-relaxed hidden md:block">
        Documenting the build in real time.<br>Planned entries are targets, not promises.
      </p>
    </div>

    <!-- Timeline -->
    <div class="relative flex flex-col">

      <!-- Vertical spine -->
      <div
        class="absolute left-[5.5rem] top-2 bottom-2 w-px bg-zinc-800/80 hidden md:block"
        aria-hidden="true"
      />

      <div
        v-for="(entry, i) in entries"
        :key="entry.week"
        :class="[
          'relative flex flex-col md:flex-row gap-4 md:gap-0 transition-all duration-500',
          i < entries.length - 1 ? 'mb-10' : '',
          isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4',
          entry.status === 'planned' ? 'opacity-40' : '',
        ]"
        :style="{ transitionDelay: isInView ? `${i * 80}ms` : '0ms' }"
      >
        <!-- ── Left column: date + week ─────────────────────────────── -->
        <div class="md:w-36 shrink-0 flex md:flex-col items-center md:items-end gap-3 md:gap-1 pr-0 md:pr-6">
          <span class="font-mono text-[10px] uppercase tracking-widest text-zinc-600">
            {{ entry.week }}
          </span>
          <span class="font-mono text-[10px] text-zinc-700">{{ entry.date }}</span>
        </div>

        <!-- ── Timeline dot ──────────────────────────────────────────── -->
        <div class="hidden md:flex flex-col items-center relative z-10" aria-hidden="true">
          <div
            :class="[
              'w-2 h-2 rounded-full shrink-0 mt-1',
              statusDot[entry.status],
              entry.status === 'active' ? 'animate-pulse-dot' : '',
            ]"
          />
        </div>

        <!-- ── Right column: content ─────────────────────────────────── -->
        <div
          :class="[
            'flex-1 md:pl-6 border rounded-sm p-5 md:p-6',
            entry.status === 'active'
              ? 'border-emerald-500/30 bg-emerald-500/3'
              : entry.status === 'planned'
              ? 'border-zinc-800/40 border-dashed bg-transparent'
              : 'border-zinc-800/60 bg-surface',
          ]"
        >
          <!-- Entry header -->
          <div class="flex items-start justify-between gap-3 mb-3">
            <h3
              :class="[
                'text-base font-semibold',
                entry.status === 'planned' ? 'text-zinc-500' : 'text-zinc-100',
              ]"
            >
              {{ entry.title }}
            </h3>
            <div class="flex items-center gap-2 shrink-0">
              <div
                v-if="entry.status === 'active'"
                class="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse-dot"
                aria-hidden="true"
              />
              <span :class="['font-mono text-[9px] uppercase tracking-widest', statusLabelColor[entry.status]]">
                {{ statusLabel[entry.status] }}
              </span>
            </div>
          </div>

          <!-- Body -->
          <p
            :class="[
              'text-sm leading-relaxed mb-4',
              entry.status === 'planned' ? 'text-zinc-600' : 'text-zinc-400',
            ]"
          >
            {{ entry.body }}
          </p>

          <!-- Tags -->
          <div class="flex flex-wrap gap-2">
            <span
              v-for="tag in entry.tags"
              :key="tag"
              :class="[
                'font-mono text-[10px] uppercase px-2 py-0.5 border rounded-sm',
                entry.status === 'planned'
                  ? 'border-zinc-800/50 text-zinc-700'
                  : entry.status === 'active'
                  ? 'border-emerald-500/20 text-emerald-400/70'
                  : 'border-zinc-800 text-zinc-500',
              ]"
            >
              {{ tag }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

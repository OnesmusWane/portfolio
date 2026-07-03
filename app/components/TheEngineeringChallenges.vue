<script setup lang="ts">
const { target: sectionRef, isInView } = useInView(0.08)

interface Challenge {
  num: string
  category: string
  title: string
  problem: string
  solution: string
  result: string
  delta?: string
  skills: string[]
}

const challenges: Challenge[] = [
  {
    num: '01',
    category: 'CLOUD · SECURITY',
    title: 'Secure Medical File Storage',
    problem:
      'International patients upload sensitive documents — referral letters, diagnostic scans, lab results. Files can\'t sit on the application server: too large, too sensitive, no audit trail. A data breach here affects real patients.',
    solution:
      'Azure Blob Storage with SAS (Shared Access Signature) tokens. Each file request generates a short-lived signed URL scoped to the authenticated session. No file ever passes through the Laravel server — the client streams directly from Azure.',
    result:
      'Signed URLs expire after 15 minutes. Every access is logged. Zero sensitive files on application infrastructure. Document management that holds up to a compliance review.',
    skills: ['Azure Blob Storage', 'SAS Tokens', 'Laravel Storage', 'Security Architecture'],
  },
  {
    num: '02',
    category: 'PERFORMANCE · QUEUES',
    title: 'API Timeouts Under Production Load',
    problem:
      'IMS case officer dashboard hit 12% API timeout rates during East African morning peak (8–10 AM). Case officers were losing unsaved work mid-session. Root cause: synchronous N+1 queries on patient-aggregation endpoints blocking the request thread.',
    solution:
      'Redis configured as dual-role driver: 90-second TTL cache on hot aggregation paths, plus the queue backend for Laravel Horizon. Notification dispatch, document generation, and TPA pings moved out of the request cycle entirely.',
    result:
      'API timeout rate dropped from 12% to <0.3%. Horizon auto-scales workers at peak. Case officers have not reported a timeout since the release.',
    delta: '12% → <0.3% timeouts',
    skills: ['Redis', 'Laravel Horizon', 'Queue Architecture', 'Performance Profiling'],
  },
  {
    num: '03',
    category: 'DATABASE · IOT',
    title: 'IoT Time-Series Query Performance',
    problem:
      'Farm sensors write telemetry every 15 minutes: hive weight, soil moisture, climate. Queries spanning 8 weeks of multi-sensor data timed out at 4.2 seconds — completely unusable for a real-time dashboard. MySQL was the wrong engine for the data shape.',
    solution:
      'Migrated telemetry to TimescaleDB (PostgreSQL extension). Hypertable partitioned by sensor_id + timestamp. Continuous aggregates pre-compute hourly rollups server-side. Retention: raw 15-min data for 90 days, hourly aggregates for 2 years.',
    result:
      'Same 8-week multi-sensor query: 4.2s → 180ms. Dashboard renders in real-time. Storage footprint halved with time-based compression policies.',
    delta: '4.2s → 180ms query time',
    skills: ['TimescaleDB', 'PostgreSQL', 'Hypertables', 'Continuous Aggregates', 'Query Optimisation'],
  },
]
</script>

<template>
  <section
    id="challenges"
    ref="sectionRef"
    aria-labelledby="challenges-heading"
    class="max-w-6xl mx-auto px-4 md:px-8 py-24 border-t border-zinc-800/80"
  >
    <!-- Section heading -->
    <div class="flex items-baseline gap-4 mb-16">
      <span class="font-mono text-xs text-zinc-500 uppercase tracking-widest">// engineering_problems</span>
      <h2 id="challenges-heading" class="text-2xl font-semibold tracking-tight text-zinc-100">
        Problems I've Solved
      </h2>
    </div>

    <!-- Challenge list -->
    <div class="flex flex-col gap-0">
      <div
        v-for="(challenge, i) in challenges"
        :key="challenge.num"
        :class="[
          'border-t border-zinc-800/80 transition-all duration-500',
          isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4',
        ]"
        :style="{ transitionDelay: isInView ? `${i * 120}ms` : '0ms' }"
      >
        <!-- Row -->
        <div class="grid grid-cols-1 md:grid-cols-[5rem_1fr] gap-0 md:gap-8 py-10 group">

          <!-- Number -->
          <div class="mb-4 md:mb-0">
            <span
              aria-hidden="true"
              class="font-mono text-4xl font-bold text-zinc-800 group-hover:text-zinc-700 transition-colors leading-none select-none"
            >
              {{ challenge.num }}
            </span>
          </div>

          <!-- Content -->
          <div class="flex flex-col gap-8">

            <!-- Title row -->
            <div class="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
              <div>
                <h3 class="text-xl font-semibold text-zinc-100">{{ challenge.title }}</h3>
                <div v-if="challenge.delta" class="font-mono text-xs text-emerald-400 mt-1.5">
                  ✓ {{ challenge.delta }}
                </div>
              </div>
              <span class="font-mono text-[10px] uppercase tracking-widest text-zinc-500 border border-zinc-800 px-2.5 py-1 rounded-sm shrink-0 self-start">
                {{ challenge.category }}
              </span>
            </div>

            <!-- Problem / Solution / Result -->
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">

              <!-- Problem -->
              <div class="flex flex-col gap-3">
                <div class="flex items-center gap-2">
                  <div class="w-1.5 h-1.5 rounded-full bg-red-500/60 shrink-0" aria-hidden="true" />
                  <span class="font-mono text-[10px] uppercase tracking-widest text-red-400/70">PROBLEM</span>
                </div>
                <p class="text-sm text-zinc-400 leading-relaxed">{{ challenge.problem }}</p>
              </div>

              <!-- Solution -->
              <div class="flex flex-col gap-3">
                <div class="flex items-center gap-2">
                  <div class="w-1.5 h-1.5 rounded-full bg-blue-500/60 shrink-0" aria-hidden="true" />
                  <span class="font-mono text-[10px] uppercase tracking-widest text-blue-400/70">SOLUTION</span>
                </div>
                <p class="text-sm text-zinc-400 leading-relaxed">{{ challenge.solution }}</p>
              </div>

              <!-- Result -->
              <div class="flex flex-col gap-3">
                <div class="flex items-center gap-2">
                  <div class="w-1.5 h-1.5 rounded-full bg-emerald-500/80 shrink-0" aria-hidden="true" />
                  <span class="font-mono text-[10px] uppercase tracking-widest text-emerald-400/80">RESULT</span>
                </div>
                <p class="text-sm text-zinc-300 leading-relaxed">{{ challenge.result }}</p>
              </div>
            </div>

            <!-- Skill tags -->
            <div class="flex flex-wrap gap-2">
              <span
                v-for="skill in challenge.skills"
                :key="skill"
                class="font-mono text-[10px] uppercase text-zinc-500 border border-zinc-800/80 px-2 py-1 rounded-sm"
              >
                {{ skill }}
              </span>
            </div>

          </div>
        </div>
      </div>

      <!-- Final border -->
      <div class="border-t border-zinc-800/80" />
    </div>
  </section>
</template>

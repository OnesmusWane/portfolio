<script setup lang="ts">
const stack = [
  { label: 'Laravel',  accent: true },
  { label: 'Python',   accent: true },
  { label: 'FastAPI',  accent: true },
  { label: 'LLMs',     accent: true },
  { label: 'MySQL',    accent: false },
  { label: 'Redis',    accent: false },
]

const features = [
  'Inventory Forecasting Engine',
  'Business Analytics Dashboard',
  'AI Sales Recommendations',
  'POS & Receipt Engine',
  'Multi-tenant Architecture',
]

const visible = ref(false)
onMounted(() => {
  setTimeout(() => { visible.value = true }, 600)
})
</script>

<template>
  <div class="max-w-6xl mx-auto px-4 md:px-8 pb-16 md:pb-24">
    <div
      :class="[
        'border border-zinc-700/60 bg-surface overflow-hidden rounded-sm transition-all duration-500',
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3',
      ]"
    >
      <!-- Terminal header bar -->
      <div
        class="flex items-center justify-between px-4 md:px-6 py-3 border-b border-zinc-800/80 bg-[#0A0A0C]"
        aria-hidden="true"
      >
        <div class="flex items-center gap-3">
          <div class="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)] animate-pulse-dot shrink-0" />
          <span class="font-mono text-[10px] uppercase tracking-widest text-emerald-400/80">ACTIVE · IN PROGRESS</span>
        </div>
        <span class="font-mono text-[10px] text-zinc-600 uppercase tracking-widest">UPDATED: 2026.07.03</span>
      </div>

      <!-- Body -->
      <div class="p-6 md:p-8">
        <!-- Eyebrow -->
        <p class="font-mono text-[10px] text-zinc-500 uppercase tracking-widest mb-4">
          // currently_building
        </p>

        <!-- Project headline -->
        <div class="mb-8">
          <h2 class="text-2xl md:text-3xl font-bold text-zinc-100 tracking-tight mb-2">
            AI-Powered POS Platform
          </h2>
          <p class="text-sm text-zinc-400 leading-relaxed max-w-xl">
            Point-of-sale system with ML-driven inventory forecasting, business analytics, and LLM-powered sales insights — built on a Laravel + FastAPI hybrid backend.
          </p>
        </div>

        <!-- Divider -->
        <div class="border-t border-zinc-800/60 mb-8" aria-hidden="true" />

        <!-- Two-col: USING + FEATURES IN PROGRESS -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">

          <!-- Stack -->
          <div>
            <p class="font-mono text-[10px] uppercase tracking-widest text-zinc-600 mb-4">USING</p>
            <div class="flex flex-wrap gap-2">
              <span
                v-for="s in stack"
                :key="s.label"
                :class="[
                  'font-mono text-xs px-3 py-1.5 border rounded-sm',
                  s.accent
                    ? 'border-blue-500/30 text-blue-300 bg-blue-500/5'
                    : 'border-zinc-700/60 text-zinc-400',
                ]"
              >
                {{ s.label }}
              </span>
            </div>
          </div>

          <!-- Features -->
          <div>
            <p class="font-mono text-[10px] uppercase tracking-widest text-zinc-600 mb-4">BUILDING NOW</p>
            <ul class="flex flex-col gap-2.5" aria-label="Features in progress">
              <li
                v-for="f in features"
                :key="f"
                class="flex items-center gap-3 font-mono text-xs text-zinc-300"
              >
                <span class="text-blue-500 shrink-0" aria-hidden="true">→</span>
                {{ f }}
              </li>
            </ul>
          </div>

        </div>
      </div>
    </div>
  </div>
</template>

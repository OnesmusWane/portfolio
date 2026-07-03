<script setup lang="ts">
const { target: sectionRef, isInView } = useInView(0.15)

const metrics = [
  {
    value: '5+',
    unit: 'Years',
    label: 'Professional Backend Engineering Experience · Jan 2021 – Present',
    color: 'blue',
  },
  {
    value: '53K+',
    unit: 'Patients',
    label: 'on the My 1Health enterprise healthcare platform',
    color: 'emerald',
  },
  {
    value: '350+',
    unit: 'Hospitals',
    label: 'Connected via REST APIs across 20+ countries',
    color: 'blue',
  },
  {
    value: '50+',
    unit: 'Insurance Partners',
    label: 'Integrated — pre-auth, billing, TPA webhooks',
    color: 'amber',
  },
  {
    value: '4+',
    unit: 'Platforms',
    label: 'Shipped to production — healthcare, automotive, branding, agritech',
    color: 'emerald',
  },
  {
    value: '~99.9%',
    unit: 'Uptime',
    label: 'On a live multi-entity healthcare platform since 2021',
    color: 'blue',
  },
]

const colorMap: Record<string, string> = {
  blue: 'text-blue-400',
  emerald: 'text-emerald-400',
  amber: 'text-amber-400',
}

const borderMap: Record<string, string> = {
  blue: 'border-blue-500/20 group-hover:border-blue-500/50',
  emerald: 'border-emerald-500/20 group-hover:border-emerald-500/50',
  amber: 'border-amber-500/20 group-hover:border-amber-500/50',
}
</script>

<template>
  <section
    id="impact"
    ref="sectionRef"
    aria-labelledby="impact-heading"
    class="max-w-6xl mx-auto px-4 md:px-8 py-24 border-t border-zinc-800/80"
  >
    <div class="flex items-baseline gap-4 mb-12">
      <span class="font-mono text-xs text-zinc-500 uppercase tracking-widest">// impact</span>
      <h2 id="impact-heading" class="text-2xl font-semibold tracking-tight text-zinc-100">
        Key Achievements
      </h2>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
      <div
        v-for="(metric, i) in metrics"
        :key="i"
        :class="[
          'group border bg-surface p-6 flex flex-col gap-3 transition-all duration-300 hover:-translate-y-1 rounded-sm',
          borderMap[metric.color],
          isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4',
        ]"
        :style="{ transitionDelay: isInView ? `${i * 60}ms` : '0ms' }"
      >
        <div class="flex items-baseline gap-2">
          <span :class="['font-mono text-3xl font-bold tracking-tight', colorMap[metric.color]]">
            {{ metric.value }}
          </span>
          <span class="font-mono text-sm text-zinc-400">{{ metric.unit }}</span>
        </div>
        <p class="font-mono text-[11px] text-zinc-500 leading-relaxed uppercase tracking-wide">
          {{ metric.label }}
        </p>
      </div>
    </div>
  </section>
</template>

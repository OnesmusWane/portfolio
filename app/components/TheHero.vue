<script setup lang="ts">
const row1Visible = ref(false)
const row2Visible = ref(false)
const row3Visible = ref(false)

onMounted(() => {
  row1Visible.value = true
  setTimeout(() => { row2Visible.value = true }, 250)
  setTimeout(() => { row3Visible.value = true }, 450)
})

const facts = [
  { label: 'At My1Health', value: 'since 2021' },
  { label: 'Sole IMS owner', value: 'since Apr 2024' },
  { label: 'Patients on platform', value: '53K+' },
  { label: 'Incident SLA', value: '< 30 min' },
  { label: 'Patient data incidents', value: '0' },
]
</script>

<template>
  <section
    id="index"
    aria-label="Introduction"
    class="max-w-6xl mx-auto px-4 md:px-8 pt-24 pb-16 md:pt-32 md:pb-24"
  >
    <!-- Eyebrow + Headline -->
    <div
      :class="[
        'flex flex-col gap-6 transition-all duration-500',
        row1Visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5',
      ]"
    >
      <div class="flex items-center gap-4 flex-wrap">
        <p class="font-mono text-xs uppercase text-zinc-500 tracking-widest">
          // platform engineer · healthcare infrastructure · ai-powered systems
        </p>
        <span class="flex items-center gap-1.5 font-mono text-[11px] text-emerald-400 border border-emerald-900/50 bg-emerald-950/30 px-2.5 py-1 rounded-sm">
          <span aria-hidden="true" class="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          Available
        </span>
      </div>

      <h1 class="text-5xl md:text-7xl font-bold tracking-tight leading-[1.08] text-zinc-100 max-w-4xl">
        I'm not looking for a job.
        <span class="text-zinc-500"> I'm looking for</span>
        a harder engineering problem to solve.
      </h1>

      <!-- Situation paragraph — facts, not claims -->
      <p class="text-lg md:text-xl text-zinc-300 max-w-2xl leading-relaxed">
        Joined My1Health in 2021 as an intern. Helped build IMS alongside a senior developer.
        April 2024 — he left. No replacement. No assistant. I became the sole owner
        of the system four business segments and 53,000+ patients run on.
        Real medical records. Sub-30-minute incident SLA at any hour.
        That's been the job since.
        Now deliberately expanding into AI-powered systems.
      </p>

      <!-- Facts strip — data points, no adjectives -->
      <div class="flex flex-wrap gap-2" role="list" aria-label="Key facts">
        <span
          v-for="fact in facts"
          :key="fact.label"
          role="listitem"
          class="font-mono text-[11px] border border-zinc-800 text-zinc-500 px-2.5 py-1 rounded-sm"
        >
          <span class="text-zinc-600">{{ fact.label }}:</span>
          {{ fact.value }}
        </span>
      </div>
    </div>

    <!-- CTA Buttons -->
    <div
      :class="[
        'mt-10 flex flex-wrap gap-3 transition-all duration-500',
        row2Visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5',
      ]"
    >
      <a
        href="#work"
        class="font-mono text-sm px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white transition-colors rounded-sm tracking-wide"
      >
        View Projects
      </a>
      <a
        href="/resume.pdf"
        target="_blank"
        rel="noopener noreferrer"
        class="font-mono text-sm px-6 py-3 border border-zinc-600 hover:border-blue-500 hover:text-blue-400 text-zinc-300 transition-colors rounded-sm tracking-wide"
      >
        Download Resume
      </a>
      <a
        href="#contact"
        class="font-mono text-sm px-6 py-3 border border-zinc-800 hover:border-zinc-600 text-zinc-500 hover:text-zinc-300 transition-colors rounded-sm tracking-wide"
      >
        Bring me a hard problem
      </a>
    </div>

    <!-- Stat grid -->
    <div
      :class="[
        'mt-16 grid grid-cols-2 md:grid-cols-4 border-t border-l border-zinc-800/80 transition-all duration-500',
        row3Visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5',
      ]"
    >
      <div class="p-4 md:p-6 border-r border-b border-zinc-800/80 flex flex-col gap-2">
        <span class="font-mono text-[10px] uppercase text-zinc-500 tracking-wider">LOCATION</span>
        <span class="font-mono text-sm text-zinc-200">Nairobi, KE</span>
      </div>
      <div class="p-4 md:p-6 border-r border-b border-zinc-800/80 flex flex-col gap-2">
        <span class="font-mono text-[10px] uppercase text-zinc-500 tracking-wider">ROLE</span>
        <span class="font-mono text-sm text-zinc-200">Platform Engineer · Laravel</span>
      </div>
      <div class="p-4 md:p-6 border-r border-b border-zinc-800/80 flex flex-col gap-2">
        <span class="font-mono text-[10px] uppercase text-zinc-500 tracking-wider">STACK</span>
        <span class="font-mono text-sm text-zinc-200">Laravel · Vue 3 · MySQL</span>
      </div>
      <div class="p-4 md:p-6 border-r border-b border-zinc-800/80 flex flex-col gap-2">
        <span class="font-mono text-[10px] uppercase text-zinc-500 tracking-wider">STATUS</span>
        <div class="flex items-center gap-2">
          <div
            aria-hidden="true"
            class="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]"
          />
          <span class="font-mono text-sm text-zinc-200">Available</span>
        </div>
      </div>
    </div>
  </section>
</template>

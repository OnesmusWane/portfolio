<script setup lang="ts">
const visible = ref(false)
onMounted(() => {
  requestAnimationFrame(() => { visible.value = true })
})

const proof = [
  { value: '5+ yrs', label: 'Production PHP & Laravel', note: 'Jan 2021 → today' },
  { value: 'Sole owner', label: 'Of My1Health IMS', note: 'since April 2024' },
  { value: '~99.9%', label: 'Platform uptime', note: 'on a live healthcare system' },
  { value: '< 30 min', label: 'Incident response', note: 'any hour of the day' },
  { value: '12% → <0.3%', label: 'Peak API timeouts', note: 'after a queue + cache redesign' },
  { value: '0', label: 'Patient-data incidents', note: 'across real medical records' },
]
</script>

<template>
  <section
    id="index"
    aria-label="Introduction"
    class="max-w-6xl mx-auto px-4 md:px-8 pt-20 pb-20 md:pt-28 md:pb-28"
  >
    <div
      :class="[
        'flex flex-col gap-7 transition-all duration-700',
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4',
      ]"
    >
      <div class="flex items-center gap-3 flex-wrap">
        <p class="font-mono text-xs uppercase text-zinc-500 tracking-widest">
          Onesmus Wane · Senior Backend Engineer · Nairobi
        </p>
        <span class="flex items-center gap-1.5 font-mono text-[11px] text-emerald-400 border border-emerald-900/50 bg-emerald-950/30 px-2.5 py-1 rounded-sm">
          <span aria-hidden="true" class="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse-dot" />
          Open to senior backend roles
        </span>
      </div>

      <h1 class="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight leading-[1.05] text-zinc-100 max-w-5xl">
        I own the Laravel platform
        <span class="text-zinc-500">a healthcare company runs on.</span>
      </h1>

      <div class="flex flex-col gap-4 max-w-3xl text-lg md:text-xl text-zinc-300 leading-relaxed">
        <p>
          Since April 2024 I've been the sole technical owner of IMS, the system every My1Health
          business line runs through. I design it, keep its database healthy, ship its releases
          and handle its incidents. 53,000+ patients, 350+ hospitals and 50+ insurers depend on it
          staying up.
        </p>
        <p class="text-zinc-400 text-base md:text-lg">
          I joined as an intern in 2021 and grew with the system. Now I'm looking for the next
          backend worth owning.
        </p>
      </div>

      <div class="flex flex-wrap gap-3 pt-2">
        <a
          href="#system"
          class="font-mono text-sm px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white transition-colors rounded-sm tracking-wide"
        >
          See the system I own
        </a>
        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          class="font-mono text-sm px-6 py-3 border border-zinc-600 hover:border-blue-500 hover:text-blue-400 text-zinc-300 transition-colors rounded-sm tracking-wide"
        >
          Download CV
        </a>
        <a
          href="mailto:onesmuswane@gmail.com"
          class="font-mono text-sm px-6 py-3 border border-zinc-800 hover:border-zinc-600 text-zinc-400 hover:text-zinc-200 transition-colors rounded-sm tracking-wide"
        >
          onesmuswane@gmail.com
        </a>
      </div>
    </div>

    <dl
      :class="[
        'mt-16 md:mt-20 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 border-t border-l border-zinc-800/80 transition-all duration-700 delay-200',
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4',
      ]"
    >
      <div
        v-for="item in proof"
        :key="item.label"
        class="p-4 md:p-5 border-r border-b border-zinc-800/80 flex flex-col gap-1.5"
      >
        <dt class="order-2 text-sm text-zinc-300 leading-snug">{{ item.label }}</dt>
        <dd class="order-1 font-mono text-xl md:text-2xl font-semibold text-zinc-100 tracking-tight">{{ item.value }}</dd>
        <dd class="order-3 font-mono text-[10px] uppercase tracking-wider text-zinc-600">{{ item.note }}</dd>
      </div>
    </dl>
  </section>
</template>

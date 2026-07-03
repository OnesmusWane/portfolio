<script setup lang="ts">
const row1Visible = ref(false)
const row2Visible = ref(false)
const row3Visible = ref(false)

onMounted(() => {
  row1Visible.value = true
  setTimeout(() => { row2Visible.value = true }, 250)
  setTimeout(() => { row3Visible.value = true }, 450)
})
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
      <p class="font-mono text-xs uppercase text-zinc-500 tracking-widest">
        // backend_engineer · laravel · php · rest_apis · ai_powered_systems
      </p>

      <h1 class="text-5xl md:text-7xl font-bold tracking-tight leading-[1.08] text-zinc-100 max-w-4xl">
        I build scalable
        <span class="text-zinc-500"> backend systems</span>
        that power enterprise software.
      </h1>

      <p class="text-lg md:text-xl text-zinc-300 max-w-2xl leading-relaxed">
        Backend Engineer with 5+ years building enterprise healthcare platforms — including the My 1Health system used by 53,000+ patients and 350+ hospitals across 20+ countries.
      </p>

      <p class="text-sm text-zinc-500 max-w-2xl font-mono">
        Laravel · PHP · REST APIs · Database Design · System Architecture · Cloud Storage · Performance · AI Engineering
      </p>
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
        Contact Me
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
        <span class="font-mono text-sm text-zinc-200">Backend Engineer · Laravel</span>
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
          <span class="font-mono text-sm text-zinc-200">Available · Q3 2026</span>
        </div>
      </div>
    </div>
  </section>
</template>

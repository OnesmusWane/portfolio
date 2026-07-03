<script setup lang="ts">
const { target: sectionRef, isInView } = useInView(0.2)
</script>

<template>
  <section
    id="philosophy"
    ref="sectionRef"
    aria-labelledby="philosophy-heading"
    class="max-w-6xl mx-auto px-4 md:px-8 py-24 border-t border-zinc-800/80"
  >
    <div
      :class="[
        'relative border border-zinc-800/80 bg-surface overflow-hidden rounded-sm transition-all duration-600',
        isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4',
      ]"
    >
      <!-- Left accent bar -->
      <div class="absolute top-0 left-0 w-0.5 h-full bg-blue-500/60" aria-hidden="true" />

      <div class="p-8 md:p-12 pl-10 md:pl-14">
        <span class="font-mono text-xs text-zinc-500 uppercase tracking-widest block mb-6">
          // engineering_philosophy
        </span>

        <h2 id="philosophy-heading" class="sr-only">Engineering Philosophy</h2>

        <blockquote class="text-xl md:text-2xl font-medium text-zinc-200 leading-relaxed max-w-3xl">
          I enjoy designing reliable backend systems that are scalable, maintainable, secure, and easy for teams to evolve. My focus is on solving real business problems through thoughtful architecture and clean code.
        </blockquote>

        <div class="mt-8 flex flex-wrap gap-3 font-mono text-[10px] uppercase tracking-widest text-zinc-500">
          <span class="flex items-center gap-1.5">
            <span class="w-1.5 h-1.5 rounded-full bg-blue-500" aria-hidden="true" />
            Scalable Architecture
          </span>
          <span class="flex items-center gap-1.5">
            <span class="w-1.5 h-1.5 rounded-full bg-blue-500" aria-hidden="true" />
            Clean Code
          </span>
          <span class="flex items-center gap-1.5">
            <span class="w-1.5 h-1.5 rounded-full bg-blue-500" aria-hidden="true" />
            Business-Driven
          </span>
          <span class="flex items-center gap-1.5">
            <span class="w-1.5 h-1.5 rounded-full bg-blue-500" aria-hidden="true" />
            Team-First
          </span>
          <span class="flex items-center gap-1.5">
            <span class="w-1.5 h-1.5 rounded-full bg-blue-500" aria-hidden="true" />
            Security by Design
          </span>
        </div>
      </div>
    </div>
  </section>
</template>

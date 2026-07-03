<script setup lang="ts">
const { target: sectionRef, isInView } = useInView(0.15)

const principles = [
  {
    title: 'Scalable by Default',
    body: 'I design data models and API contracts before the load arrives — the right index, the right cache boundary, queue workers that keep the request thread clear. Scaling is harder to retrofit than to design in.',
  },
  {
    title: 'Security at the Boundary',
    body: 'Auth, RBAC, signed URLs, and input validation are structural decisions made at the API layer. Every external entry point is a trust boundary — not a place to add security later.',
  },
  {
    title: 'Boring Technology',
    body: 'I choose proven, well-documented tools over new ones. Laravel\'s ecosystem, MySQL\'s transaction guarantees, Redis\'s simplicity — these are team assets. Novelty has a maintenance cost that rarely ships.',
  },
  {
    title: 'Code My Replacement Can Read',
    body: 'The best code leaves no questions for the next engineer. Self-describing module names, clear domain boundaries, no magic — because I won\'t be the one on-call in three years.',
  },
  {
    title: 'Business Problems First',
    body: 'Every architectural decision has a business tradeoff. I frame technical choices in terms of time-to-delivery, maintenance cost, and team capability — not engineering purity.',
  },
]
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
        'relative border border-zinc-800/80 bg-surface overflow-hidden rounded-sm transition-all duration-500',
        isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4',
      ]"
    >
      <!-- Left accent bar -->
      <div class="absolute top-0 left-0 w-0.5 h-full bg-blue-500/60" aria-hidden="true" />

      <div class="p-8 md:p-12 pl-10 md:pl-14">
        <span class="font-mono text-xs text-zinc-500 uppercase tracking-widest block mb-8">
          // engineering_philosophy
        </span>

        <h2 id="philosophy-heading" class="sr-only">Engineering Philosophy</h2>

        <!-- Main quote -->
        <blockquote class="text-xl md:text-2xl font-medium text-zinc-200 leading-relaxed max-w-3xl">
          I enjoy designing reliable backend systems that are scalable, maintainable, secure, and easy for teams to evolve. My focus is on solving real business problems through thoughtful architecture and clean code.
        </blockquote>

        <!-- Divider -->
        <div class="border-t border-zinc-800/60 mt-10 mb-10" aria-hidden="true" />

        <!-- Expanded principles -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-8">
          <div
            v-for="(p, i) in principles"
            :key="p.title"
            :class="[
              'flex flex-col gap-2 border-l border-zinc-700/50 pl-4 transition-all duration-500',
              isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3',
            ]"
            :style="{ transitionDelay: isInView ? `${150 + i * 80}ms` : '0ms' }"
          >
            <span class="font-mono text-xs font-medium text-zinc-200 uppercase tracking-wider">
              {{ p.title }}
            </span>
            <p class="text-sm text-zinc-400 leading-relaxed">
              {{ p.body }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const { target: sectionRef, isInView } = useInView(0.1)

interface Category {
  label: string
  accent: string
  skills: string[]
  note?: string
}

const categories: Category[] = [
  {
    label: 'BACKEND',
    accent: 'blue',
    skills: ['PHP 8.3', 'Laravel 11', 'REST APIs', 'Authentication', 'Queue Workers', 'Caching', 'MySQL 8.0', 'PostgreSQL', 'Redis'],
  },
  {
    label: 'FRONTEND',
    accent: 'zinc',
    skills: ['Vue.js 3', 'Nuxt.js', 'JavaScript', 'TypeScript', 'Tailwind CSS', 'jQuery'],
  },
  {
    label: 'CLOUD & INFRA',
    accent: 'emerald',
    skills: ['Azure Blob Storage', 'Docker', 'Git', 'Linux', 'GitHub Actions', 'Nginx'],
  },
  {
    label: 'CURRENTLY EXPLORING',
    accent: 'amber',
    skills: ['Python', 'FastAPI', 'AI APIs', 'LLM Integrations', 'Machine Learning Fundamentals'],
    note: 'Active development — areas I am building toward, not established expertise',
  },
]

const accentDot: Record<string, string> = {
  blue: 'bg-blue-500',
  zinc: 'bg-zinc-400',
  emerald: 'bg-emerald-500',
  amber: 'bg-amber-400',
}

const accentText: Record<string, string> = {
  blue: 'text-blue-400',
  zinc: 'text-zinc-300',
  emerald: 'text-emerald-400',
  amber: 'text-amber-400',
}

const accentBorder: Record<string, string> = {
  blue: 'border-blue-500/20',
  zinc: 'border-zinc-700/40',
  emerald: 'border-emerald-500/20',
  amber: 'border-amber-500/20',
}

const accentTag: Record<string, string> = {
  blue: 'border-zinc-700 text-zinc-400 hover:border-blue-500/40 hover:text-blue-400',
  zinc: 'border-zinc-700 text-zinc-400',
  emerald: 'border-zinc-700 text-zinc-400 hover:border-emerald-500/40 hover:text-emerald-400',
  amber: 'border-amber-500/20 text-amber-400/70',
}
</script>

<template>
  <section
    id="skills"
    ref="sectionRef"
    aria-labelledby="skills-heading"
    class="max-w-6xl mx-auto px-4 md:px-8 py-24 border-t border-zinc-800/80"
  >
    <div class="flex items-baseline gap-4 mb-12">
      <span class="font-mono text-xs text-zinc-500 uppercase tracking-widest">// technical_skills</span>
      <h2 id="skills-heading" class="text-2xl font-semibold tracking-tight text-zinc-100">
        Skills & Stack
      </h2>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div
        v-for="(cat, i) in categories"
        :key="cat.label"
        :class="[
          'border bg-surface p-6 md:p-8 rounded-sm transition-all duration-500',
          accentBorder[cat.accent],
          isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4',
        ]"
        :style="{ transitionDelay: isInView ? `${i * 80}ms` : '0ms' }"
      >
        <!-- Category header -->
        <div class="flex items-center gap-3 mb-6">
          <div :class="['w-2 h-2 rounded-full shrink-0', accentDot[cat.accent]]" aria-hidden="true" />
          <span :class="['font-mono text-xs uppercase tracking-widest font-medium', accentText[cat.accent]]">
            {{ cat.label }}
          </span>
        </div>

        <!-- Skills tags -->
        <div class="flex flex-wrap gap-2">
          <span
            v-for="skill in cat.skills"
            :key="skill"
            :class="[
              'font-mono text-[11px] px-2.5 py-1 border rounded-sm transition-colors',
              accentTag[cat.accent],
            ]"
          >
            {{ skill }}
          </span>
        </div>

        <!-- Note for exploring section -->
        <p v-if="cat.note" class="mt-5 font-mono text-[10px] text-zinc-600 italic leading-relaxed border-t border-zinc-800/60 pt-4">
          // {{ cat.note }}
        </p>
      </div>
    </div>
  </section>
</template>

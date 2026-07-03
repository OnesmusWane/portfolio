<script setup lang="ts">
const { target: sectionRef, isInView } = useInView(0.1)

interface Skill {
  name: string
  pct: number
  level: 'Expert' | 'Proficient' | 'Intermediate' | 'Learning'
}

interface Category {
  label: string
  accent: 'blue' | 'zinc' | 'emerald' | 'amber'
  skills: Skill[]
  note?: string
}

const categories: Category[] = [
  {
    label: 'BACKEND',
    accent: 'blue',
    skills: [
      { name: 'PHP 8.3',        pct: 95, level: 'Expert' },
      { name: 'Laravel 11',     pct: 95, level: 'Expert' },
      { name: 'REST APIs',      pct: 92, level: 'Expert' },
      { name: 'MySQL 8.0',      pct: 90, level: 'Expert' },
      { name: 'Authentication', pct: 88, level: 'Expert' },
      { name: 'Redis',          pct: 78, level: 'Expert' },
      { name: 'Queue Workers',  pct: 92, level: 'Expert' },
      { name: 'Caching',        pct: 95, level: 'Expert' },
      { name: 'PostgreSQL',     pct: 70, level: 'Proficient' },
    ],
  },
  {
    label: 'FRONTEND',
    accent: 'zinc',
    skills: [
      { name: 'Vue.js 3',      pct: 90, level: 'Expert' },
      { name: 'JavaScript',    pct: 88, level: 'Expert' },
      { name: 'Tailwind CSS',  pct: 88, level: 'Expert' },
      { name: 'Nuxt.js',       pct: 80, level: 'Proficient' },
      { name: 'TypeScript',    pct: 70, level: 'Expert' },
      { name: 'jQuery',        pct: 72, level: 'Expert' },
    ],
  },
  {
    label: 'CLOUD & INFRA',
    accent: 'emerald',
    skills: [
      { name: 'Git',              pct: 92, level: 'Expert' },
      { name: 'Azure Blob',       pct: 74, level: 'Expert' },
      { name: 'Linux',            pct: 72, level: 'Proficient' },
      { name: 'Docker',           pct: 68, level: 'Proficient' },
      { name: 'GitHub Actions',   pct: 65, level: 'Expert' },
      { name: 'Nginx',            pct: 62, level: 'Proficient' },
    ],
  },
  {
    label: 'CURRENTLY EXPLORING',
    accent: 'amber',
    note: 'Deliberate expansion of hardened backend expertise into AI',
    skills: [
      { name: 'Python',          pct: 40, level: 'Learning' },
      { name: 'AI APIs',         pct: 38, level: 'Learning' },
      { name: 'LLM Integrations',pct: 35, level: 'Learning' },
      { name: 'FastAPI',         pct: 30, level: 'Learning' },
      { name: 'ML Fundamentals', pct: 32, level: 'Learning' },
    ],
  },
]

const barFill: Record<Category['accent'], Record<Skill['level'], string>> = {
  blue: {
    Expert:       'bg-blue-500',
    Proficient:   'bg-blue-400/70',
    Intermediate: 'bg-zinc-500',
    Learning:     'bg-zinc-600',
  },
  zinc: {
    Expert:       'bg-zinc-300',
    Proficient:   'bg-zinc-400/70',
    Intermediate: 'bg-zinc-500',
    Learning:     'bg-zinc-600',
  },
  emerald: {
    Expert:       'bg-emerald-500',
    Proficient:   'bg-emerald-400/70',
    Intermediate: 'bg-zinc-500',
    Learning:     'bg-zinc-600',
  },
  amber: {
    Expert:       'bg-amber-400',
    Proficient:   'bg-amber-400/70',
    Intermediate: 'bg-amber-400/50',
    Learning:     'bg-amber-400/60',
  },
}

const levelText: Record<Skill['level'], string> = {
  Expert:       'text-zinc-300',
  Proficient:   'text-zinc-400',
  Intermediate: 'text-zinc-500',
  Learning:     'text-amber-400/80',
}

const cardBorder: Record<Category['accent'], string> = {
  blue:    'border-blue-500/20',
  zinc:    'border-zinc-700/40',
  emerald: 'border-emerald-500/20',
  amber:   'border-amber-500/20',
}

const dotColor: Record<Category['accent'], string> = {
  blue:    'bg-blue-500',
  zinc:    'bg-zinc-400',
  emerald: 'bg-emerald-500',
  amber:   'bg-amber-400',
}

const labelColor: Record<Category['accent'], string> = {
  blue:    'text-blue-400',
  zinc:    'text-zinc-300',
  emerald: 'text-emerald-400',
  amber:   'text-amber-400',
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
        Skills & Proficiency
      </h2>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div
        v-for="(cat, ci) in categories"
        :key="cat.label"
        :class="[
          'border bg-surface p-6 md:p-8 rounded-sm transition-all duration-500',
          cardBorder[cat.accent],
          isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4',
        ]"
        :style="{ transitionDelay: isInView ? `${ci * 80}ms` : '0ms' }"
      >
        <!-- Category header -->
        <div class="flex items-center justify-between mb-6">
          <div class="flex items-center gap-3">
            <div :class="['w-2 h-2 rounded-full shrink-0', dotColor[cat.accent]]" aria-hidden="true" />
            <span :class="['font-mono text-xs uppercase tracking-widest font-medium', labelColor[cat.accent]]">
              {{ cat.label }}
            </span>
          </div>
          <p v-if="cat.note" class="font-mono text-[10px] text-zinc-600 italic">
            // {{ cat.note }}
          </p>
        </div>

        <!-- Skill rows -->
        <div class="flex flex-col gap-3">
          <div
            v-for="(skill, si) in cat.skills"
            :key="skill.name"
            class="flex items-center gap-3"
          >
            <!-- Skill name -->
            <span class="font-mono text-xs text-zinc-300 w-32 shrink-0 truncate">
              {{ skill.name }}
            </span>

            <!-- Bar track -->
            <div class="flex-1 h-1 bg-zinc-800/70 rounded-full overflow-hidden relative">
              <div
                :class="['absolute inset-y-0 left-0 rounded-full transition-all duration-700 ease-out', barFill[cat.accent][skill.level]]"
                :style="{
                  width: isInView ? `${skill.pct}%` : '0%',
                  transitionDelay: isInView ? `${ci * 80 + si * 40}ms` : '0ms',
                }"
              />
            </div>

            <!-- Level label -->
            <span :class="['font-mono text-[10px] uppercase tracking-wider w-18 text-right shrink-0', levelText[skill.level]]">
              {{ skill.level }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

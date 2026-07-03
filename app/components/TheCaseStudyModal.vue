<script setup lang="ts">
export interface ArchNode {
  label: string
  sub?: string
  type?: 'frontend' | 'api' | 'auth' | 'data' | 'infra' | 'ai' | 'service'
}

export interface CaseStudyDetail {
  num: string
  tag: string
  title: string
  subtitle: string
  role: string
  status: string
  url?: string
  challenge: string
  architecture: ArchNode[]
  contributions: string[]
  overview: string
  metrics: { label: string; value: string }[]
  modules?: { name: string; desc: string }[]
  tags: string[]
}

const props = defineProps<{ project: CaseStudyDetail | null }>()
const emit = defineEmits<{ close: [] }>()

const isOpen = computed(() => props.project !== null)

watch(isOpen, (open) => {
  if (import.meta.client) {
    document.body.style.overflow = open ? 'hidden' : ''
  }
})

onMounted(() => {
  const onKeydown = (e: KeyboardEvent) => {
    if (e.key === 'Escape') emit('close')
  }
  window.addEventListener('keydown', onKeydown)
  onUnmounted(() => window.removeEventListener('keydown', onKeydown))
})

// Layer colour + badge config
const layerAccent: Record<string, { bar: string; badge: string; bg: string }> = {
  frontend: { bar: 'bg-blue-500',    badge: 'text-blue-400',    bg: 'bg-blue-500/5' },
  api:      { bar: 'bg-blue-400',    badge: 'text-blue-300',    bg: 'bg-blue-400/5' },
  auth:     { bar: 'bg-amber-400',   badge: 'text-amber-400',   bg: 'bg-amber-400/5' },
  data:     { bar: 'bg-emerald-500', badge: 'text-emerald-400', bg: 'bg-emerald-500/5' },
  infra:    { bar: 'bg-zinc-400',    badge: 'text-zinc-400',    bg: 'bg-zinc-500/5' },
  ai:       { bar: 'bg-purple-400',  badge: 'text-purple-300',  bg: 'bg-purple-400/5' },
  service:  { bar: 'bg-zinc-500',    badge: 'text-zinc-400',    bg: 'bg-zinc-500/5' },
}

const layerBadge: Record<string, string> = {
  frontend: 'FRONTEND',
  api:      'API LAYER',
  auth:     'AUTH · SECURITY',
  data:     'DATA LAYER',
  infra:    'INFRASTRUCTURE',
  ai:       'AI · ML',
  service:  'EXTERNAL SERVICES',
}

function accent(type: string | undefined) {
  return layerAccent[type ?? 'api']
}

function badge(type: string | undefined) {
  return layerBadge[type ?? 'api']
}
</script>

<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition-opacity duration-200"
      enter-from-class="opacity-0"
      leave-active-class="transition-opacity duration-200"
      leave-to-class="opacity-0"
    >
      <div
        v-if="project"
        role="dialog"
        aria-modal="true"
        :aria-label="project.title"
        class="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-obsidian/90 backdrop-blur-sm p-4 md:p-8"
        @click.self="emit('close')"
      >
        <Transition
          enter-active-class="transition-all duration-300"
          enter-from-class="opacity-0 translate-y-4"
          leave-active-class="transition-all duration-200"
          leave-to-class="opacity-0 translate-y-4"
        >
          <div
            v-if="project"
            class="w-full max-w-4xl border border-zinc-700 bg-obsidian-card rounded-sm overflow-hidden shadow-2xl my-8"
          >
            <!-- Terminal header -->
            <div class="h-10 border-b border-zinc-800/80 bg-[#0A0A0C] flex items-center px-4 justify-between shrink-0" aria-hidden="true">
              <div class="flex gap-2">
                <div class="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                <div class="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                <div class="w-2.5 h-2.5 rounded-full bg-zinc-700" />
              </div>
              <span class="font-mono text-[10px] text-zinc-500 uppercase tracking-widest">
                {{ project.tag.replace(/[\[\]]/g, '') }}.MD
              </span>
              <button
                class="font-mono text-xs text-zinc-600 hover:text-zinc-300 transition-colors w-10 text-right"
                aria-label="Close dialog"
                @click="emit('close')"
              >
                ESC
              </button>
            </div>

            <div class="p-6 md:p-8 flex flex-col gap-8 overflow-y-auto max-h-[85vh]">

              <!-- ── Title block ── -->
              <div class="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div>
                  <div class="flex items-center gap-3 font-mono text-xs mb-3">
                    <span class="text-zinc-500">{{ project.num }}</span>
                    <span class="text-blue-500">{{ project.tag }}</span>
                  </div>
                  <h2 class="text-xl md:text-2xl font-semibold text-zinc-100 mb-1">{{ project.title }}</h2>
                  <p class="font-mono text-xs text-zinc-500">{{ project.subtitle }}</p>
                </div>

                <div class="flex flex-wrap items-center gap-3 shrink-0">
                  <span class="font-mono text-[10px] uppercase tracking-widest text-emerald-400/80 border border-emerald-500/20 px-2 py-1 rounded-sm">
                    {{ project.status }}
                  </span>
                  <a
                    v-if="project.url"
                    :href="project.url"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="font-mono text-[10px] uppercase tracking-widest text-blue-400 border border-blue-500/30 px-3 py-1 hover:border-blue-400 transition-colors rounded-sm flex items-center gap-1.5"
                  >
                    Visit Site
                    <svg class="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                </div>
              </div>

              <!-- Role -->
              <div class="font-mono text-xs text-zinc-500 -mt-4">
                <span class="text-zinc-600 uppercase tracking-widest text-[10px]">ROLE</span>
                <span class="ml-3 text-zinc-300">{{ project.role }}</span>
              </div>

              <!-- ── Challenge ── -->
              <div class="flex flex-col gap-3 border-t border-zinc-800/60 pt-8">
                <span class="font-mono text-[10px] uppercase text-zinc-500 tracking-widest">CHALLENGE</span>
                <p class="text-sm text-zinc-300 leading-relaxed max-w-2xl">{{ project.challenge }}</p>
              </div>

              <!-- ── Architecture diagram ── -->
              <div class="flex flex-col gap-4 border-t border-zinc-800/60 pt-8">
                <span class="font-mono text-[10px] uppercase text-zinc-500 tracking-widest">SYSTEM ARCHITECTURE</span>

                <!-- Legend -->
                <div class="flex flex-wrap gap-4 font-mono text-[10px] uppercase tracking-widest text-zinc-600">
                  <span v-for="(v, k) in layerAccent" :key="k" class="flex items-center gap-1.5">
                    <span :class="['w-2 h-2 rounded-sm shrink-0', v.bar]" />
                    {{ layerBadge[k] }}
                  </span>
                </div>

                <!-- Flow diagram -->
                <div class="flex flex-col" role="list" aria-label="Architecture layers">
                  <template v-for="(node, i) in project.architecture" :key="i">
                    <!-- Node box -->
                    <div
                      role="listitem"
                      class="flex w-full border border-zinc-700/60 overflow-hidden rounded-sm"
                      :class="accent(node.type).bg"
                    >
                      <!-- Left accent stripe -->
                      <div :class="['w-1 shrink-0', accent(node.type).bar]" aria-hidden="true" />
                      <!-- Content -->
                      <div class="flex-1 px-4 py-3">
                        <div :class="['font-mono text-[9px] uppercase tracking-widest mb-1', accent(node.type).badge]">
                          {{ badge(node.type) }}
                        </div>
                        <div class="font-mono text-sm font-medium text-zinc-200">{{ node.label }}</div>
                        <div v-if="node.sub" class="font-mono text-[11px] text-zinc-500 mt-0.5">{{ node.sub }}</div>
                      </div>
                    </div>

                    <!-- Connector arrow -->
                    <div
                      v-if="i < project.architecture.length - 1"
                      class="flex flex-col items-start ml-6 my-0"
                      aria-hidden="true"
                    >
                      <div class="w-px h-4 bg-zinc-700" />
                      <div class="w-0 h-0 border-l-4 border-r-4 border-t-[5px] border-l-transparent border-r-transparent border-t-zinc-700" />
                    </div>
                  </template>
                </div>
              </div>

              <!-- ── Engineering Contributions ── -->
              <div class="flex flex-col gap-4 border-t border-zinc-800/60 pt-8">
                <span class="font-mono text-[10px] uppercase text-zinc-500 tracking-widest">ENGINEERING CONTRIBUTIONS</span>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2.5">
                  <div
                    v-for="(item, i) in project.contributions"
                    :key="i"
                    class="flex items-start gap-2.5"
                  >
                    <span class="text-blue-500 font-mono text-xs shrink-0 mt-0.5">✓</span>
                    <span class="text-sm text-zinc-300 leading-snug">{{ item }}</span>
                  </div>
                </div>
              </div>

              <!-- ── Business Impact ── -->
              <div class="flex flex-col gap-4 border-t border-zinc-800/60 pt-8">
                <span class="font-mono text-[10px] uppercase text-zinc-500 tracking-widest">BUSINESS IMPACT</span>
                <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
                  <div
                    v-for="m in project.metrics"
                    :key="m.label"
                    class="flex flex-col gap-1.5 border border-zinc-800 bg-zinc-900/30 p-4 rounded-sm"
                  >
                    <span class="font-mono text-[10px] uppercase text-zinc-600 tracking-widest">{{ m.label }}</span>
                    <span class="font-mono text-xl font-semibold text-zinc-100">{{ m.value }}</span>
                  </div>
                </div>
              </div>

              <!-- ── System Modules (IMS / Farm only) ── -->
              <div v-if="project.modules?.length" class="flex flex-col gap-4 border-t border-zinc-800/60 pt-8">
                <span class="font-mono text-[10px] uppercase text-zinc-500 tracking-widest">SYSTEM MODULES</span>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div
                    v-for="mod in project.modules"
                    :key="mod.name"
                    class="flex flex-col gap-1 border-l-2 border-zinc-800 hover:border-blue-500/40 pl-4 py-1 transition-colors"
                  >
                    <span class="font-mono text-xs text-zinc-300">{{ mod.name }}</span>
                    <p class="text-xs text-zinc-500 leading-relaxed">{{ mod.desc }}</p>
                  </div>
                </div>
              </div>

              <!-- ── Tech stack ── -->
              <div class="pt-2 border-t border-zinc-800/50 flex flex-wrap gap-2 font-mono text-[10px] uppercase text-zinc-500">
                <span
                  v-for="tag in project.tags"
                  :key="tag"
                  class="px-2 py-1 border border-zinc-800 hover:border-zinc-600 transition-colors rounded-sm"
                >{{ tag }}</span>
              </div>

            </div>
          </div>
        </Transition>
      </div>
    </Transition>
  </Teleport>
</template>

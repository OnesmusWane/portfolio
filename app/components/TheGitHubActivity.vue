<script setup lang="ts">
import type { GitHubRepo, GitHubPayload } from '../../server/api/github'

const { data, status } = useFetch<GitHubPayload>('/api/github')

const loading = computed(() => status.value === 'pending')
const repos   = computed(() => data.value?.repos   ?? [])
const commits = computed(() => data.value?.commits ?? [])

// ── Helpers ──────────────────────────────────────────────────────────────
function relativeTime(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime()
  const m = Math.floor(diff / 60_000)
  const h = Math.floor(m / 60)
  const d = Math.floor(h / 24)
  if (m < 2)  return 'just now'
  if (m < 60) return `${m}m ago`
  if (h < 24) return `${h}h ago`
  if (d < 30) return `${d}d ago`
  return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: '2-digit' })
}

const LANG_COLORS: Record<string, string> = {
  PHP:        '#4F5D95',
  TypeScript: '#3178C6',
  JavaScript: '#F1E05A',
  Python:     '#3572A5',
  Vue:        '#41B883',
  CSS:        '#563D7C',
  HTML:       '#E34C26',
  Shell:      '#89E051',
  Blade:      '#F7523F',
  Go:         '#00ADD8',
  Rust:       '#DEA584',
}

function langColor(repo: GitHubRepo): string {
  return repo.languageColor ?? LANG_COLORS[repo.language ?? ''] ?? '#6B7280'
}
</script>

<template>
  <section
    id="github"
    aria-labelledby="github-heading"
    class="max-w-6xl mx-auto px-4 md:px-8 py-24 border-t border-zinc-800/80"
  >
    <!-- Section header -->
    <div class="flex items-end justify-between flex-wrap gap-x-4">
      <AppSectionHeader eyebrow="// github" title="Code you can look at" heading-id="github-heading" />
      <a
        v-if="data?.profileUrl"
        :href="data.profileUrl"
        target="_blank"
        rel="noopener noreferrer"
        class="font-mono text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1.5 transition-colors"
        aria-label="View full GitHub profile"
      >
        github.com/OnesmusWane
        <svg class="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
        </svg>
      </a>
    </div>

    <!-- Private-work note -->
    <p class="font-mono text-[11px] text-zinc-600 mb-10 -mt-6">
      // IMS and my1health.com live in private company repositories · repos marked private are available to walk through on request
    </p>

    <!-- ── Repos grid ───────────────────────────────────────────────────── -->
    <div class="mb-16">
      <div class="flex items-center gap-2 mb-6">
        <span class="font-mono text-[10px] uppercase tracking-widest text-zinc-500">FEATURED REPOSITORIES</span>
      </div>

      <!-- Loading skeleton -->
      <div v-if="loading" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div
          v-for="i in 6"
          :key="i"
          class="border border-zinc-800/60 bg-surface p-5 rounded-sm animate-pulse flex flex-col gap-3"
        >
          <div class="h-3 bg-zinc-800 rounded w-2/3" />
          <div class="h-2.5 bg-zinc-800/70 rounded w-full" />
          <div class="h-2.5 bg-zinc-800/70 rounded w-4/5" />
          <div class="flex gap-3 mt-auto pt-3 border-t border-zinc-800/50">
            <div class="h-2 bg-zinc-800/60 rounded w-12" />
            <div class="h-2 bg-zinc-800/60 rounded w-8" />
          </div>
        </div>
      </div>

      <!-- Repos -->
      <div v-else-if="repos.length" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <component
          :is="repo.isPublic ? 'a' : 'div'"
          v-for="repo in repos"
          :key="repo.name"
          :href="repo.isPublic ? repo.url : undefined"
          :target="repo.isPublic ? '_blank' : undefined"
          :rel="repo.isPublic ? 'noopener noreferrer' : undefined"
          :class="[
            'group border border-zinc-800/60 bg-surface p-5 rounded-sm transition-all duration-200 flex flex-col gap-3',
            repo.isPublic ? 'hover:border-blue-500/40' : '',
          ]"
        >
          <!-- Top row: name + pinned badge -->
          <div class="flex items-start justify-between gap-2">
            <div class="flex items-center gap-2 min-w-0">
              <!-- Repo icon -->
              <svg class="w-3.5 h-3.5 text-zinc-500 shrink-0" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M2 2.5A2.5 2.5 0 014.5 0h8.75a.75.75 0 01.75.75v12.5a.75.75 0 01-.75.75h-2.5a.75.75 0 110-1.5h1.75v-2h-8a1 1 0 00-.714 1.7.75.75 0 01-1.072 1.05A2.495 2.495 0 012 11.5v-9zm10.5-1V9h-8c-.356 0-.694.074-1 .208V2.5a1 1 0 011-1h8zM5 12.25v3.25a.25.25 0 00.4.2l1.45-1.087a.25.25 0 01.3 0L8.6 15.7a.25.25 0 00.4-.2v-3.25a.25.25 0 00-.25-.25h-3.5a.25.25 0 00-.25.25z" />
              </svg>
              <span class="font-mono text-sm font-medium text-blue-400 group-hover:text-blue-300 transition-colors truncate">
                {{ repo.name }}
              </span>
            </div>
            <span
              v-if="!repo.isPublic"
              class="font-mono text-[9px] uppercase tracking-widest text-zinc-600 border border-zinc-800 px-1.5 py-0.5 rounded-sm shrink-0"
            >private</span>
          </div>

          <!-- Description -->
          <p class="text-xs text-zinc-400 leading-relaxed line-clamp-2 flex-1">
            {{ repo.description ?? 'No description.' }}
          </p>

          <!-- Footer: language · stars · forks · updated -->
          <div class="flex items-center gap-4 font-mono text-[10px] text-zinc-500 border-t border-zinc-800/50 pt-3 mt-auto flex-wrap">
            <span v-if="repo.language" class="flex items-center gap-1.5">
              <span
                class="w-2.5 h-2.5 rounded-full shrink-0"
                :style="{ backgroundColor: langColor(repo) }"
                :aria-label="repo.language"
              />
              {{ repo.language }}
            </span>

            <span v-if="repo.stars" class="flex items-center gap-1">
              <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M8 .25a.75.75 0 01.673.418l1.882 3.815 4.21.612a.75.75 0 01.416 1.279l-3.046 2.97.719 4.192a.75.75 0 01-1.088.791L8 12.347l-3.766 1.98a.75.75 0 01-1.088-.79l.72-4.194L.818 6.374a.75.75 0 01.416-1.28l4.21-.611L7.327.668A.75.75 0 018 .25z" />
              </svg>
              {{ repo.stars }}
            </span>

            <span v-if="repo.forks" class="flex items-center gap-1">
              <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M5 3.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm0 2.122a2.25 2.25 0 10-1.5 0v.878A2.25 2.25 0 005.75 8.5h1.5v2.128a2.251 2.251 0 101.5 0V8.5h1.5a2.25 2.25 0 002.25-2.25v-.878a2.25 2.25 0 10-1.5 0v.878a.75.75 0 01-.75.75h-4.5A.75.75 0 015 6.25v-.878zm3.75 7.378a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm3-8.75a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
              </svg>
              {{ repo.forks }}
            </span>

            <span class="ml-auto text-zinc-600">{{ relativeTime(repo.updatedAt) }}</span>
          </div>
        </component>
      </div>

      <!-- Empty state -->
      <p v-else class="font-mono text-xs text-zinc-600">
        No public repositories found · <a :href="data?.profileUrl" target="_blank" rel="noopener noreferrer" class="text-blue-500 hover:underline">view profile</a>
      </p>
    </div>

    <!-- ── Recent commits ─────────────────────────────────────────────── -->
    <div>
      <span class="font-mono text-[10px] uppercase tracking-widest text-zinc-500 block mb-6">RECENT COMMITS</span>

      <!-- Loading skeleton -->
      <div v-if="loading" class="flex flex-col gap-0 border-t border-zinc-800/60">
        <div
          v-for="i in 8"
          :key="i"
          class="border-b border-zinc-800/60 py-3.5 px-0 flex items-start gap-4 animate-pulse"
        >
          <div class="h-2.5 bg-zinc-800 rounded w-12 shrink-0 mt-1" />
          <div class="flex-1 flex flex-col gap-1.5">
            <div class="h-2.5 bg-zinc-800/70 rounded w-2/3" />
            <div class="h-2 bg-zinc-800/50 rounded w-24" />
          </div>
          <div class="h-2 bg-zinc-800/50 rounded w-12 shrink-0 mt-1" />
        </div>
      </div>

      <!-- Commits -->
      <div v-else-if="commits.length" class="flex flex-col gap-0 border-t border-zinc-800/60">
        <a
          v-for="commit in commits"
          :key="commit.sha"
          :href="`${commit.repoUrl}/commit/${commit.sha}`"
          target="_blank"
          rel="noopener noreferrer"
          class="group border-b border-zinc-800/60 py-3.5 flex items-start gap-4 hover:bg-zinc-900/30 transition-colors px-2 -mx-2 rounded-sm"
        >
          <!-- SHA -->
          <span class="font-mono text-[10px] text-blue-500/70 group-hover:text-blue-400 transition-colors shrink-0 mt-0.5 w-12 text-right">
            {{ commit.sha }}
          </span>

          <!-- Message + repo -->
          <div class="flex-1 min-w-0">
            <p class="font-mono text-xs text-zinc-200 truncate group-hover:text-zinc-100 transition-colors">
              {{ commit.message }}
            </p>
            <p class="font-mono text-[10px] text-zinc-600 mt-0.5">{{ commit.repo }}</p>
          </div>

          <!-- Date -->
          <span class="font-mono text-[10px] text-zinc-600 shrink-0 mt-0.5">
            {{ relativeTime(commit.date) }}
          </span>
        </a>
      </div>

      <!-- Empty state for commits -->
      <p v-else class="font-mono text-xs text-zinc-600 border-t border-zinc-800/60 pt-6">
        No public commit activity · private repositories are not visible via the GitHub API
      </p>
    </div>
  </section>
</template>

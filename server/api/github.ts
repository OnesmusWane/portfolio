import { defineEventHandler } from 'h3'

const USERNAME = 'OnesmusWane'
const PROFILE_URL = `https://github.com/${USERNAME}`
// 6 GitHub calls per refresh; 30 min keeps unauthenticated use well under 60/hour
const CACHE_TTL = 30 * 60 * 1000

// ── Curated featured repos with static fallbacks ────────────────────────────
// Static data is always shown; live API data (stars, forks, updatedAt, visibility)
// enriches the display when repos are public or a token is supplied.
const FEATURED: Array<{ slug: string; fallback: GitHubRepo }> = [
  {
    slug: 'veld-api',
    fallback: {
      name: 'veld-api',
      description: 'Multi-tenant farm-to-market API. Laravel 13, PostgreSQL 16 with row-level security, Redis, Reverb, domain events and append-only ledgers.',
      language: 'PHP',
      languageColor: '#4F5D95',
      stars: 0, forks: 0,
      url: 'https://github.com/OnesmusWane/veld-api',
      updatedAt: '2026-09-27T00:00:00Z',
      isPublic: false,
    },
  },
  {
    slug: 'trader',
    fallback: {
      name: 'trader',
      description: 'Trade Hero: bot trading workspace on the Deriv API. Nuxt 4, TypeScript, WebSocket market feeds, risk limits, Vitest and Playwright.',
      language: 'TypeScript',
      languageColor: '#3178C6',
      stars: 0, forks: 0,
      url: 'https://github.com/OnesmusWane/trader',
      updatedAt: '2026-12-01T00:00:00Z',
      isPublic: false,
    },
  },
  {
    slug: 'tej-printbrands',
    fallback: {
      name: 'tej-printbrands',
      description: 'E-commerce and back office for a Nairobi print studio. Laravel 12, Vue 3 admin, quotations, invoices and a WebP image pipeline.',
      language: 'PHP',
      languageColor: '#4F5D95',
      stars: 0, forks: 0,
      url: 'https://github.com/OnesmusWane/tej-printbrands',
      updatedAt: '2026-07-19T00:00:00Z',
      isPublic: false,
    },
  },
  {
    slug: 'premax',
    fallback: {
      name: 'premax',
      description: 'Public booking site for Premax Autoservice, a Nairobi car-care studio. Nuxt SSR on a Laravel REST API.',
      language: 'Vue',
      languageColor: '#41B883',
      stars: 0, forks: 0,
      url: 'https://github.com/OnesmusWane/premax',
      updatedAt: '2026-01-01T00:00:00Z',
      isPublic: false,
    },
  },
  {
    slug: 'premax-admin',
    fallback: {
      name: 'premax-admin',
      description: 'Workshop admin for Premax Autoservice. Vue 3 and Laravel: bookings, inventory, POS, invoicing and staff roles.',
      language: 'Vue',
      languageColor: '#41B883',
      stars: 0, forks: 0,
      url: 'https://github.com/OnesmusWane/premax-admin',
      updatedAt: '2026-01-01T00:00:00Z',
      isPublic: false,
    },
  },
]

let cache: { data: GitHubPayload; ts: number } | null = null

export interface GitHubRepo {
  name: string
  description: string | null
  language: string | null
  languageColor: string | null
  stars: number
  forks: number
  url: string
  updatedAt: string
  /** Only link to repos the API confirms are public, so visitors never hit a 404 */
  isPublic: boolean
}

export interface GitHubCommit {
  sha: string
  message: string
  repo: string
  repoUrl: string
  date: string
}

export interface GitHubPayload {
  repos: GitHubRepo[]
  commits: GitHubCommit[]
  profileUrl: string
}


export default defineEventHandler(async (): Promise<GitHubPayload> => {
  if (cache && Date.now() - cache.ts < CACHE_TTL) return cache.data

  const token = process.env.GITHUB_TOKEN
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github.v3+json',
    'User-Agent': 'onesmuswane-portfolio',
  }
  if (token) headers.Authorization = `Bearer ${token}`

  // ── Fetch featured repos + events in parallel ────────────────────────────
  const [rawRepos, rawEvents] = await Promise.all([
    Promise.all(
      FEATURED.map(({ slug }) =>
        $fetch<any>(`https://api.github.com/repos/${USERNAME}/${slug}`, { headers })
          .catch(() => null)
      )
    ),
    $fetch<any[]>(`https://api.github.com/users/${USERNAME}/events/public`, {
      headers,
      query: { per_page: 30 },
    }).catch(() => []),
  ])

  // Merge live API data with static fallbacks — curated name and description always win,
  // live data enriches stars / forks / updatedAt when the repo is public.
  const repos: GitHubRepo[] = FEATURED.map(({ fallback }, i) => {
    const live = rawRepos[i]
    if (!live) return fallback
    return {
      ...fallback,
      stars:     live.stargazers_count ?? fallback.stars,
      forks:     live.forks_count      ?? fallback.forks,
      updatedAt: live.updated_at       ?? fallback.updatedAt,
      isPublic:  live.private === false,
    }
  })

  const commits: GitHubCommit[] = rawEvents
    .filter((e: any) => e.type === 'PushEvent')
    .flatMap((e: any) =>
      (e.payload?.commits ?? []).map((c: any) => ({
        sha:     (c.sha ?? '').slice(0, 7),
        message: (c.message ?? '').split('\n')[0].slice(0, 80),
        repo:    e.repo.name.replace(`${USERNAME}/`, ''),
        repoUrl: `https://github.com/${e.repo.name}`,
        date:    e.created_at,
      }))
    )
    .slice(0, 10)

  const data: GitHubPayload = { repos, commits, profileUrl: PROFILE_URL }
  cache = { data, ts: Date.now() }
  return data
})

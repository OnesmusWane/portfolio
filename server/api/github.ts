import { defineEventHandler } from 'h3'

const USERNAME = 'OnesmusWane'
const PROFILE_URL = `https://github.com/${USERNAME}`
const CACHE_TTL = 5 * 60 * 1000 // 5 minutes

// ── Curated featured repos with static fallbacks ────────────────────────────
// Static data is always shown; live API data (stars, forks, updatedAt)
// enriches the display when repos are public or a token is supplied.
const FEATURED: Array<{ slug: string; fallback: GitHubRepo }> = [
  {
    slug: 'premax',
    fallback: {
      name: 'premax',
      description: 'Public-facing website for Premax Autocare — premium automotive studio in Nairobi. Nuxt 3 SSR + Laravel REST API. Online booking, service showcase, gallery.',
      language: 'Vue',
      languageColor: '#41B883',
      stars: 0, forks: 0,
      url: 'https://github.com/OnesmusWane/premax',
      updatedAt: '2026-01-01T00:00:00Z',
    },
  },
  {
    slug: 'premax-admin',
    fallback: {
      name: 'premax-admin',
      description: 'Internal admin SPA for Premax Autocare. Vue 3 + Laravel API. Workshop bookings, inventory management, POS, automated invoicing, and staff RBAC.',
      language: 'Vue',
      languageColor: '#41B883',
      stars: 0, forks: 0,
      url: 'https://github.com/OnesmusWane/premax-admin',
      updatedAt: '2026-01-01T00:00:00Z',
    },
  },
  {
    slug: 'tej-printbrands',
    fallback: {
      name: 'tej-printbrands',
      description: 'Full business platform for Tej Printbrands creative studio. Nuxt 3 SSR public site + Vue 3 SPA admin. E-commerce, WhatsApp orders, M-Pesa + Stripe.',
      language: 'PHP',
      languageColor: '#4F5D95',
      stars: 0, forks: 0,
      url: 'https://github.com/OnesmusWane/tej-printbrands',
      updatedAt: '2026-06-01T00:00:00Z',
    },
  },
  {
    slug: 'php-rate-limiter',
    fallback: {
      name: 'php-rate-limiter',
      description: 'Composable rate-limiting library for PHP and Laravel applications. Pluggable backends (Redis, in-memory), sliding window algorithm, PSR-7 middleware.',
      language: 'PHP',
      languageColor: '#4F5D95',
      stars: 0, forks: 0,
      url: 'https://github.com/OnesmusWane/php-rate-limiter',
      updatedAt: '2026-01-01T00:00:00Z',
    },
  },
  {
    slug: 'claim-intelligence-ai',
    fallback: {
      name: 'claim-intelligence-ai',
      description: 'AI-powered insurance claims analysis using LLMs. Python + FastAPI backend. Extracts structured data from unstructured claim documents; flags anomalies for case officers.',
      language: 'Python',
      languageColor: '#3572A5',
      stars: 0, forks: 0,
      url: 'https://github.com/OnesmusWane/claim-intelligence-ai',
      updatedAt: '2026-01-01T00:00:00Z',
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

  // Merge live API data with static fallbacks — fallback always wins on identity fields,
  // live data enriches stars / forks / updatedAt when the repo is public.
  const repos: GitHubRepo[] = FEATURED.map(({ fallback }, i) => {
    const live = rawRepos[i]
    if (!live) return fallback
    return {
      ...fallback,
      stars:     live.stargazers_count ?? fallback.stars,
      forks:     live.forks_count      ?? fallback.forks,
      updatedAt: live.updated_at       ?? fallback.updatedAt,
      // Use GitHub's description if present, else keep the curated one
      description: live.description?.length ? live.description : fallback.description,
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

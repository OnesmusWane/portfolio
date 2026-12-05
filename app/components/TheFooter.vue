<script setup lang="ts">
const appConfig = useAppConfig()

const links = [
  { label: 'GitHub', href: appConfig.links.github, ariaLabel: 'View GitHub profile' },
  { label: 'LinkedIn', href: appConfig.links.linkedin, ariaLabel: 'View LinkedIn profile' },
  { label: '↓ CV (PDF)', href: '/resume.pdf', ariaLabel: 'Download CV as PDF' },
]
</script>

<template>
  <footer id="contact" aria-labelledby="contact-heading" class="border-t border-zinc-800/80">
    <div class="max-w-6xl mx-auto px-4 md:px-8 py-20 md:py-28">
      <p class="font-mono text-xs text-zinc-500 uppercase tracking-widest mb-4">// contact</p>
      <h2 id="contact-heading" class="text-3xl md:text-5xl font-bold tracking-tight text-zinc-100 leading-tight max-w-3xl">
        Have a backend that has to stay up?
        <span class="text-zinc-500">I'd like to hear about it.</span>
      </h2>
      <p class="mt-6 text-zinc-400 max-w-2xl leading-relaxed">
        Open to senior backend and platform roles, Laravel system ownership, and contract architecture work.
        Remote-first, and happy to work on-site in Nairobi.
      </p>

      <div class="mt-10 flex flex-col sm:flex-row sm:items-center gap-4">
        <a
          href="mailto:onesmuswane@gmail.com"
          class="font-mono text-sm px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white transition-colors rounded-sm tracking-wide text-center"
        >
          onesmuswane@gmail.com
        </a>
        <nav aria-label="Profile links" class="flex flex-wrap gap-3">
          <a
            v-for="link in links"
            :key="link.label"
            :href="link.href"
            :aria-label="link.ariaLabel"
            target="_blank"
            rel="noopener noreferrer"
            class="font-mono text-xs border border-zinc-700 text-zinc-400 hover:border-blue-500 hover:text-blue-400 px-4 py-3 transition-colors rounded-sm tracking-widest uppercase"
          >
            {{ link.label }}
          </a>
        </nav>
      </div>
    </div>

    <div class="border-t border-zinc-800/80">
      <div class="max-w-6xl mx-auto px-4 md:px-8 py-4 flex flex-col md:flex-row justify-between items-center gap-2 font-mono text-[10px] text-zinc-600 uppercase tracking-widest">
        <span>© 2026 Onesmus Wane · Built with Nuxt in Nairobi</span>
        <span>Updated December 2026</span>
      </div>
    </div>
  </footer>
</template>

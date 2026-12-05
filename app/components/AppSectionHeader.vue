<script setup lang="ts">
defineProps<{
  eyebrow: string
  title: string
  headingId: string
  intro?: string
}>()
</script>

<template>
  <header class="mb-12 md:mb-14 max-w-3xl">
    <p class="font-mono text-xs text-zinc-500 uppercase tracking-widest mb-3">{{ eyebrow }}</p>
    <h2 :id="headingId" class="text-2xl md:text-4xl font-semibold tracking-tight text-zinc-100 leading-tight">
      {{ title }}
    </h2>
    <p v-if="intro" class="mt-4 text-base md:text-lg text-zinc-400 leading-relaxed">{{ intro }}</p>
  </header>
</template>

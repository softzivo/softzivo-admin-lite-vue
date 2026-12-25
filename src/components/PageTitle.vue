<script setup lang="ts">
const { title, intro } = defineProps<{ title: string; intro?: string }>();
</script>

<template>
  <header class="mb-6 flex flex-wrap items-end justify-between gap-4">
    <div>
      <h1 class="text-3xl font-bold tracking-tight">{{ title }}</h1>
      <p v-if="intro" class="mt-1 text-muted">{{ intro }}</p>
    </div>
    <slot />
  </header>
</template>

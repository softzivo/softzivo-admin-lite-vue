<script setup lang="ts">
const { title, note } = defineProps<{ title?: string; note?: string }>();
</script>

<template>
  <section class="min-w-0 rounded-2xl bg-surface p-5">
    <div v-if="title" class="mb-4 flex items-start justify-between gap-3">
      <div>
        <h2 class="text-lg leading-snug font-semibold">{{ title }}</h2>
        <p v-if="note" class="text-muted">{{ note }}</p>
      </div>
      <slot name="action" />
    </div>
    <slot />
  </section>
</template>

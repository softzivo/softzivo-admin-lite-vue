<script setup lang="ts">
import { RouterLink } from "vue-router";
import { buttonStyles } from "@/lib/ui";
</script>

<template>
  <main class="grid min-h-dvh place-items-center p-6 text-center">
    <div>
      <p class="text-8xl font-bold tracking-tight text-brand">404</p>
      <h1 class="mt-2 text-2xl font-bold">This page isn’t on any shelf</h1>
      <p class="mt-2 mb-7 text-muted">The address may be wrong, or the page was moved.</p>
      <RouterLink to="/" :class="buttonStyles.primary">Back to the overview</RouterLink>
    </div>
  </main>
</template>

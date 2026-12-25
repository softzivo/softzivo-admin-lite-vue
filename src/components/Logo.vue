<script setup lang="ts">
import { RouterLink } from "vue-router";
</script>

<template>
  <RouterLink to="/" class="flex items-center gap-2.5 text-xl font-bold tracking-tight">
    <svg viewBox="0 0 24 24" class="h-7 w-7" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
      <circle cx="12" cy="12" r="9.5" />
      <circle cx="12" cy="12" r="2.2" fill="currentColor" />
      <path d="M12 2.5v7.3M12 14.2v7.3M2.5 12h7.3M14.2 12h7.3" />
    </svg>
    Freewheel
  </RouterLink>
</template>

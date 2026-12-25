<script setup lang="ts">
import { tones, type Tone } from "@/lib/ui";

const { tone = "quiet" } = defineProps<{ tone?: Tone }>();
</script>

<template>
  <span class="inline-block rounded-md px-2 py-0.5 text-sm font-semibold whitespace-nowrap" :class="tones[tone]">
    <slot />
  </span>
</template>

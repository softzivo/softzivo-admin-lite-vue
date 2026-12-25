<script setup lang="ts">
import { computed } from "vue";

const { values, color = "var(--chart-1)" } = defineProps<{ values: number[]; color?: string }>();

const max = computed(() => Math.max(...values));
const min = computed(() => Math.min(...values));
const points = computed(() =>
  values
    .map(
      (v, i) =>
        `${(2 + (i / (values.length - 1)) * 84).toFixed(1)},${(32 - ((v - min.value) / (max.value - min.value || 1)) * 28).toFixed(1)}`,
    )
    .join(" "),
);
</script>

<template>
  <svg viewBox="0 0 88 36" aria-hidden="true" class="h-9 w-22 shrink-0" fill="none">
    <polyline :points="points" :stroke="color" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
  </svg>
</template>

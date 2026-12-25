<script setup lang="ts">
import { computed } from "vue";

const { ticks, values } = defineProps<{ ticks: string[]; values: number[] }>();

const max = computed(() => Math.max(...values));
</script>

<template>
  <ul class="flex h-72 items-stretch gap-1.5 sm:gap-3">
    <li
      v-for="(v, i) in values"
      :key="ticks[i]"
      class="flex min-w-0 flex-1 flex-col items-center justify-end gap-1.5 text-sm"
    >
      <span class="hidden text-muted tabular-nums sm:block">{{ v }}</span>
      <span
        aria-hidden="true"
        class="w-full max-w-10 rounded-t-md bg-chart-4"
        :style="{ height: `${(v / max) * 78}%` }"
      />
      <span class="text-muted">{{ ticks[i] }}</span>
    </li>
  </ul>
</template>

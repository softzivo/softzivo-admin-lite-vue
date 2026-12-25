<script setup lang="ts">
import { computed } from "vue";

const { value, max, tone = "brand" } = defineProps<{ value: number; max: number; tone?: "brand" | "warn" | "bad" }>();

const color = computed(() => ({ brand: "bg-chart-1", warn: "bg-chart-2", bad: "bg-chart-3" })[tone]);
</script>

<template>
  <div aria-hidden="true" class="h-1.5 overflow-hidden rounded-full bg-sunken">
    <div class="h-full rounded-full" :class="color" :style="{ width: `${Math.min(100, (value / max) * 100)}%` }" />
  </div>
</template>

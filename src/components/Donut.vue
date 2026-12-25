<script setup lang="ts">
import { computed } from "vue";

const colors = ["var(--chart-1)", "var(--chart-2)", "var(--chart-3)", "var(--chart-4)", "var(--chart-5)"];

/** Shares of a whole. The list beside the ring names every part. */
const { parts, total, format } = defineProps<{
  parts: { name: string; value: number }[];
  total: string;
  format: (n: number) => string;
}>();

const whole = computed(() => parts.reduce((s, p) => s + p.value, 0));
const round = 2 * Math.PI * 56;
const starts = computed(() => parts.map((_, i) => parts.slice(0, i).reduce((s, p) => s + p.value, 0) / whole.value));
</script>

<template>
  <div class="grid gap-5">
    <svg viewBox="0 0 150 150" aria-hidden="true" class="mx-auto w-40">
      <circle
        v-for="(p, i) in parts"
        :key="p.name"
        cx="75"
        cy="75"
        r="56"
        fill="none"
        :stroke="colors[i % colors.length]"
        stroke-width="19"
        :stroke-dasharray="`${((p.value / whole) * round - 2.5).toFixed(2)} ${round.toFixed(2)}`"
        :stroke-dashoffset="(-starts[i] * round).toFixed(2)"
        transform="rotate(-90 75 75)"
      />
      <text x="75" y="75" text-anchor="middle" font-size="22" font-weight="700" fill="var(--ink)">{{ total }}</text>
      <text x="75" y="92" text-anchor="middle" font-size="13" fill="var(--muted)">total</text>
    </svg>
    <ul class="grid gap-2">
      <li v-for="(p, i) in parts" :key="p.name" class="flex items-center gap-2.5">
        <span class="h-3 w-3 rounded-sm" :style="{ background: colors[i % colors.length] }" />
        {{ p.name }}
        <span class="ml-auto font-semibold tabular-nums">{{ format(p.value) }}</span>
      </li>
    </ul>
  </div>
</template>

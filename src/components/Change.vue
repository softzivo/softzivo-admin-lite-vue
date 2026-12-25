<script setup lang="ts">
import { computed } from "vue";
import { ArrowDown, ArrowUp } from "@lucide/vue";

const { now, before, lessIsGood } = defineProps<{ now: number; before: number; lessIsGood?: boolean }>();

const change = computed(() => Math.round(((now - before) / before) * 100));
const good = computed(() => (lessIsGood ? change.value <= 0 : change.value >= 0));
const Arrow = computed(() => (change.value >= 0 ? ArrowUp : ArrowDown));
</script>

<template>
  <span class="inline-flex items-center gap-0.5 text-sm font-semibold" :class="good ? 'text-good' : 'text-bad'">
    <component :is="Arrow" aria-hidden="true" class="h-3.5 w-3.5" />
    <span class="sr-only">{{ change >= 0 ? "up" : "down" }}</span>
    {{ Math.abs(change) }}%
  </span>
</template>

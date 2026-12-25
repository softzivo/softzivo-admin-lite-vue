<script setup lang="ts">
import { computed } from "vue";

const { rows, format } = defineProps<{ rows: { name: string; value: number }[]; format: (n: number) => string }>();

const max = computed(() => Math.max(...rows.map((r) => r.value)));
</script>

<template>
  <ul class="grid gap-4">
    <li v-for="r in rows" :key="r.name">
      <div class="mb-1.5 flex justify-between gap-3">
        <span>{{ r.name }}</span>
        <span class="font-semibold tabular-nums">{{ format(r.value) }}</span>
      </div>
      <div aria-hidden="true" class="h-2.5 rounded-full bg-sunken">
        <div class="h-full rounded-full bg-chart-1" :style="{ width: `${(r.value / max) * 100}%` }" />
      </div>
    </li>
  </ul>
</template>

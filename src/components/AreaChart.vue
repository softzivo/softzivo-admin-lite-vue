<script setup lang="ts">
import { ref, computed } from "vue";

function niceTop(max: number) {
  const steps = [1, 2, 5].flatMap((n) => [1, 10, 100, 1000, 10000, 100000].map((m) => n * m)).sort((a, b) => a - b);
  const size = steps.find((s) => max / s <= 4) ?? max;
  return { top: Math.ceil(max / size) * size, size };
}

function curve(points: [number, number][]) {
  return points
    .map(([x, y], i) => {
      if (i === 0) return `M${x},${y}`;
      const [px, py] = points[i - 1];
      const bend = (x - px) / 2.4;
      return `C${px + bend},${py} ${x - bend},${y} ${x},${y}`;
    })
    .join("");
}

/** Two periods on one scale. Point at it to read a value; the table below it holds them all. */
const { caption, ticks, now, before, format } = defineProps<{
  caption: string;
  ticks: string[];
  now: number[];
  before: number[];
  format: (n: number) => string;
}>();

const at = ref<number | null>(null);
const scale = computed(() => niceTop(Math.max(...now, ...before)));
const lines = computed(() =>
  Array.from({ length: Math.round(scale.value.top / scale.value.size) + 1 }, (_, i) => i * scale.value.size),
);
const last = computed(() => now.length - 1);

const x = (i: number) => (i / last.value) * 100;

const y = (v: number) => 100 - (v / scale.value.top) * 100;

const path = (list: number[]) => curve(list.map((v, i) => [x(i), y(v)]));
const every = computed(() => Math.ceil(ticks.length / 7));

function point(e: PointerEvent) {
  const box = (e.currentTarget as HTMLElement).getBoundingClientRect();
  const i = Math.round(((e.clientX - box.left) / box.width) * last.value);
  at.value = Math.max(0, Math.min(last.value, i));
}
</script>

<template>
  <figure>
    <div class="flex gap-3" aria-hidden="true">
      <div class="relative h-60 w-10 shrink-0 text-right text-sm text-muted">
        <span
          v-for="v in lines"
          :key="v"
          class="absolute right-0 translate-y-1/2"
          :style="{ bottom: `${(v / scale.top) * 100}%` }"
        >
          {{ v >= 1000 ? `$${v / 1000}k` : `$${v}` }}
        </span>
      </div>
      <div class="min-w-0 flex-1 pr-3">
        <div class="relative h-60 touch-pan-y" @pointermove="point" @pointerleave="at = null">
          <div
            v-for="v in lines"
            :key="v"
            class="absolute inset-x-0 border-t border-line"
            :style="{ bottom: `${(v / scale.top) * 100}%` }"
          />
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            class="absolute inset-0 h-full w-full overflow-visible"
            fill="none"
          >
            <path :d="`${path(now)}L100,100L0,100Z`" fill="var(--chart-1)" opacity="0.13" />
            <path
              :d="path(before)"
              stroke="var(--past)"
              stroke-width="2"
              stroke-dasharray="5 5"
              vector-effect="non-scaling-stroke"
            />
            <path
              :d="path(now)"
              stroke="var(--chart-1)"
              stroke-width="3"
              stroke-linecap="round"
              vector-effect="non-scaling-stroke"
            />
          </svg>
          <template v-if="at !== null">
            <div class="absolute inset-y-0 border-l border-muted" :style="{ left: `${x(at)}%` }" />
            <div
              class="absolute h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-surface bg-chart-1"
              :style="{ left: `${x(at)}%`, top: `${y(now[at])}%` }"
            />
            <div
              class="pointer-events-none absolute top-0 z-1 rounded-lg bg-ink px-3 py-2 text-sm whitespace-nowrap text-canvas"
              :class="at > last / 2 ? '-translate-x-full -ml-3' : 'ml-3'"
              :style="{ left: `${x(at)}%` }"
            >
              <strong class="block">{{ ticks[at] }}: {{ format(now[at]) }}</strong>
              Before: {{ format(before[at]) }}
            </div>
          </template>
        </div>
        <div class="relative mt-3 h-5 text-sm text-muted">
          <template v-for="(t, i) in ticks" :key="i">
            <span
              v-if="i % every === 0"
              class="absolute -translate-x-1/2 whitespace-nowrap"
              :style="{ left: `${x(i)}%` }"
            >
              {{ t }}
            </span>
          </template>
        </div>
      </div>
    </div>
    <figcaption class="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted">
      <span class="flex items-center gap-2">
        <span class="h-3 w-3 rounded-sm bg-chart-1" />
        This period
      </span>
      <span class="flex items-center gap-2">
        <span class="h-3 w-3 rounded-sm bg-past" />
        The period before
      </span>
    </figcaption>
    <table class="sr-only">
      <caption>{{ caption }}</caption>
      <thead>
        <tr>
          <th scope="col">When</th>
          <th scope="col">This period</th>
          <th scope="col">Before</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(t, i) in ticks" :key="t">
          <th scope="row">{{ t }}</th>
          <td>{{ format(now[i]) }}</td>
          <td>{{ format(before[i]) }}</td>
        </tr>
      </tbody>
    </table>
  </figure>
</template>

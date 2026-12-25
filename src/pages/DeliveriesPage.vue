<script setup lang="ts">
import { Truck } from "@lucide/vue";
import PageTitle from "@/components/PageTitle.vue";
import Panel from "@/components/Panel.vue";
import { deliveries } from "@/lib/data";

const TODAY = 12;

const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

// March 2026 starts on a Sunday, so six empty days come first.

const EMPTY = 6;

const cells = Array.from({ length: 42 }, (_, i) => i - EMPTY + 1);

const next = deliveries.filter((d) => d.day >= TODAY).slice(0, 5);
</script>

<template>
  <PageTitle title="Deliveries" intro="March 2026" />
  <div class="grid gap-4 xl:grid-cols-[minmax(0,3fr)_minmax(0,1fr)] xl:gap-5">
    <section aria-label="Calendar" class="overflow-hidden rounded-2xl bg-surface">
      <div
        aria-hidden="true"
        class="grid grid-cols-7 border-b border-line text-center text-sm font-semibold text-muted"
      >
        <span v-for="d in weekdays" :key="d" class="py-2.5">{{ d }}</span>
      </div>
      <ol class="-mr-px -mb-px grid grid-cols-7">
        <li
          v-for="day in cells"
          :key="day"
          :aria-hidden="!(day >= 1 && day <= 31)"
          class="min-h-16 min-w-0 border-r border-b border-line p-1.5 sm:min-h-26"
          :class="day >= 1 && day <= 31 ? '' : 'bg-canvas/60'"
        >
          <template v-if="day >= 1 && day <= 31">
            <span
              class="grid h-7 w-7 place-items-center rounded-full text-sm"
              :class="day === TODAY ? 'bg-brand font-bold text-on-brand' : 'text-muted'"
            >
              {{ day }}
            </span>
            <span
              v-for="d in deliveries.filter((d) => d.day === day)"
              :key="d.route"
              :title="`${d.route}, ${d.stops} stops`"
              class="mt-1 block truncate rounded px-1.5 py-0.5 text-sm font-semibold"
              :class="day < TODAY ? 'bg-sunken text-muted' : 'bg-brand-soft text-brand-strong'"
            >
              {{ d.route }}
            </span>
          </template>
        </li>
      </ol>
    </section>
    <Panel title="Next vans">
      <ul class="grid gap-5">
        <li v-for="d in next" :key="d.day + d.route" class="flex items-center gap-3">
          <span class="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-brand-soft text-brand-strong">
            <Truck aria-hidden="true" class="h-5 w-5" />
          </span>
          <span class="leading-tight font-semibold">
            {{ d.route }}
            <span class="block text-sm font-normal text-muted">
              {{ d.day === TODAY ? "Today" : `Mar ${d.day}` }}, {{ d.stops }} {{ d.stops === 1 ? "stop" : "stops" }}
            </span>
          </span>
        </li>
      </ul>
    </Panel>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from "vue";
import { LayoutGrid, List } from "@lucide/vue";
import Segments from "@/components/Segments.vue";
import Button from "@/components/Button.vue";
import PartArt from "@/components/PartArt.vue";
import Status from "@/components/Status.vue";
import Meter from "@/components/Meter.vue";
import { formatMoney, stockLevel, type Product } from "@/lib/data";

const views = [
  { value: "cards", icon: LayoutGrid },
  { value: "rows", icon: List },
] as const;

const { products, find } = defineProps<{ products: Product[]; find: string }>();

const query = ref(find);
const category = ref("All");
const view = ref<"cards" | "rows">("cards");
const categories = computed(() =>
  ["All", ...new Set(products.map((p) => p.category))].map((c) => ({ value: c, label: c })),
);
const needle = computed(() => query.value.trim().toLowerCase());
const rows = computed(() =>
  products
    .filter((p) => category.value === "All" || p.category === category.value)
    .filter((p) => `${p.name} ${p.sku}`.toLowerCase().includes(needle.value)),
);
</script>

<template>
  <div class="mb-5 flex flex-wrap items-center gap-3">
    <input
      type="search"
      aria-label="Search parts"
      placeholder="Name or part number"
      v-model="query"
      class="min-h-10 w-full rounded-lg border border-line bg-surface px-3 placeholder:text-muted sm:w-64"
    />
    <Segments label="Category" :options="categories" v-model="category" />
    <div role="group" aria-label="View" class="ml-auto flex gap-1">
      <button
        v-for="v in views"
        :key="v.value"
        type="button"
        :aria-label="`Show as ${v.value}`"
        :aria-pressed="view === v.value"
        @click="view = v.value"
        class="grid h-10 w-10 place-items-center rounded-lg text-muted hover:bg-sunken aria-pressed:bg-brand-soft aria-pressed:text-brand-strong"
      >
        <component :is="v.icon" aria-hidden="true" class="h-5 w-5" />
      </button>
    </div>
  </div>
  <p role="status" class="sr-only">{{ rows.length }} parts</p>
  <div v-if="rows.length === 0" class="rounded-2xl bg-surface px-4 py-14 text-center">
    <p class="font-semibold">No parts match</p>
    <Button
      variant="quiet"
      class="mt-4"
      @click="
        query = '';
        category = 'All';
      "
    >
      Show all parts
    </Button>
  </div>
  <ul v-if="view === 'cards'" class="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4 xl:gap-5">
    <li v-for="p in rows" :key="p.sku" class="flex flex-col overflow-hidden rounded-2xl bg-surface">
      <PartArt :kind="p.kind" class="h-36 w-full" />
      <div class="flex flex-1 flex-col p-4">
        <p class="leading-tight font-semibold">{{ p.name }}</p>
        <p class="mt-0.5 text-sm text-muted">{{ p.sku }}</p>
        <p class="mt-auto flex flex-wrap items-center justify-between gap-2 pt-3 text-lg font-bold tabular-nums">
          {{ formatMoney(p.price) }}
          <Status :value="stockLevel(p)" />
        </p>
      </div>
    </li>
  </ul>
  <ul v-else class="divide-y divide-line rounded-2xl bg-surface px-4">
    <li v-for="p in rows" :key="p.sku" class="flex items-center gap-4 py-3">
      <PartArt :kind="p.kind" class="h-12 w-12 shrink-0 rounded-lg" />
      <span class="min-w-0 flex-1 leading-tight font-semibold">
        {{ p.name }}
        <span class="block text-sm font-normal text-muted">{{ p.sku }}</span>
      </span>
      <span class="hidden w-40 text-sm text-muted sm:block">
        {{ p.left }} of {{ p.usual }}
        <span class="mt-1.5 block">
          <Meter :value="p.left" :max="p.usual" :tone="stockLevel(p) === 'In stock' ? 'brand' : 'bad'" />
        </span>
      </span>
      <span class="w-20 text-center"><Status :value="stockLevel(p)" /></span>
      <span class="w-18 text-right font-semibold tabular-nums">{{ formatMoney(p.price) }}</span>
    </li>
  </ul>
</template>

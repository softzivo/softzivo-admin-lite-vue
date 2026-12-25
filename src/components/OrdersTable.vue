<script setup lang="ts">
import { ref, computed } from "vue";
import { RouterLink } from "vue-router";
import Button from "@/components/Button.vue";
import Avatar from "@/components/Avatar.vue";
import Status from "@/components/Status.vue";
import { formatDate, formatMoney, type OrderStatus, type Order } from "@/lib/data";

type SortKey = "id" | "customer" | "placed" | "total";

const columns: { key: SortKey; label: string; right?: boolean }[] = [
  { key: "id", label: "Order" },
  { key: "customer", label: "Customer" },
  { key: "placed", label: "Placed" },
  { key: "total", label: "Total", right: true },
];

const filters: ("All" | OrderStatus)[] = ["All", "New", "Packing", "Shipped", "Late"];

const PAGE_SIZE = 10;

const { orders } = defineProps<{ orders: Order[] }>();

const query = ref("");
const status = ref<(typeof filters)[number]>("All");
const sort = ref<{ key: SortKey; down: boolean }>({ key: "id", down: true });
const page = ref(1);
const needle = computed(() => query.value.trim().toLowerCase());
const matches = computed(() =>
  orders
    .filter((o) => status.value === "All" || o.status === status.value)
    .filter((o) => `${o.id} ${o.customer} ${o.city}`.toLowerCase().includes(needle.value))
    .sort((a, b) => {
      const x = a[sort.value.key];
      const y = b[sort.value.key];
      const order = typeof x === "number" && typeof y === "number" ? x - y : String(x).localeCompare(String(y));
      return sort.value.down ? -order : order;
    }),
);
const pages = computed(() => Math.max(1, Math.ceil(matches.value.length / PAGE_SIZE)));
const start = computed(() => (page.value - 1) * PAGE_SIZE);
const rows = computed(() => matches.value.slice(start.value, start.value + PAGE_SIZE));

function sortBy(key: SortKey) {
  sort.value = { key, down: sort.value.key === key ? !sort.value.down : false };
  page.value = 1;
}

function clear() {
  query.value = "";
  status.value = "All";
  page.value = 1;
}
</script>

<template>
  <div class="rounded-2xl bg-surface">
    <div class="flex flex-wrap items-center gap-3 p-4">
      <input
        type="search"
        aria-label="Search orders"
        placeholder="Order, customer or city"
        v-model="query"
        @input="page = 1"
        class="min-h-10 w-full rounded-md border border-line bg-canvas px-3 placeholder:text-muted sm:w-72"
      />
      <div role="group" aria-label="Filter by status" class="flex flex-wrap gap-1">
        <button
          v-for="f in filters"
          :key="f"
          type="button"
          :aria-pressed="status === f"
          @click="
            status = f;
            page = 1;
          "
          class="min-h-10 rounded-md px-3 font-semibold text-muted hover:bg-sunken aria-pressed:bg-brand-soft aria-pressed:text-brand-strong"
        >
          {{ f }}
        </button>
      </div>
    </div>
    <div v-if="rows.length === 0" class="border-t border-line px-4 py-14 text-center">
      <p class="font-semibold">No orders match these filters</p>
      <Button variant="quiet" class="mt-4" @click="clear">Clear filters</Button>
    </div>
    <div v-else class="overflow-x-auto" tabindex="0" role="region" aria-label="Orders">
      <table class="w-full min-w-2xl text-left">
        <thead>
          <tr class="border-y border-line">
            <th
              v-for="c in columns"
              :key="c.key"
              scope="col"
              :aria-sort="sort.key === c.key ? (sort.down ? 'descending' : 'ascending') : undefined"
              class="px-4 py-1"
              :class="c.right ? 'text-right' : ''"
            >
              <button type="button" @click="sortBy(c.key)" class="min-h-9 font-semibold text-muted hover:text-ink">
                {{ c.label }}
                <span aria-hidden="true" class="inline-block w-3">
                  {{ sort.key === c.key ? (sort.down ? "↓" : "↑") : "" }}
                </span>
              </button>
            </th>
            <th scope="col" class="px-4 py-1 font-semibold text-muted">Status</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-line">
          <tr v-for="o in rows" :key="o.id" class="hover:bg-canvas">
            <th scope="row" class="px-4 py-3 font-semibold tabular-nums">
              <RouterLink :to="`/orders/${o.id}`" class="text-brand underline-offset-4 hover:underline">
                {{ o.id }}
              </RouterLink>
            </th>
            <td class="px-4 py-3">
              <span class="flex items-center gap-3 leading-tight font-semibold">
                <Avatar :name="o.customer" />
                <span>
                  {{ o.customer }}
                  <span class="block text-sm font-normal text-muted">{{ o.city }}</span>
                </span>
              </span>
            </td>
            <td class="px-4 py-3 whitespace-nowrap">{{ formatDate(o.placed) }}</td>
            <td class="px-4 py-3 pr-9 text-right tabular-nums">{{ formatMoney(o.total) }}</td>
            <td class="px-4 py-3"><Status :value="o.status" /></td>
          </tr>
        </tbody>
      </table>
    </div>
    <div class="flex flex-wrap items-center justify-between gap-3 border-t border-line p-4">
      <p aria-live="polite" class="text-muted">
        {{ matches.length === 0 ? "0 orders" : `${start + 1}–${start + rows.length} of ${matches.length} orders` }}
      </p>
      <div class="flex gap-2">
        <Button variant="quiet" :disabled="page === 1" @click="page--">Previous</Button>
        <Button variant="quiet" :disabled="page === pages" @click="page++">Next</Button>
      </div>
    </div>
  </div>
</template>

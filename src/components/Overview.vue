<script setup lang="ts">
import { ref, computed } from "vue";
import { Package, TriangleAlert, Truck, UserRound } from "@lucide/vue";
import { RouterLink } from "vue-router";
import Segments from "@/components/Segments.vue";
import Change from "@/components/Change.vue";
import Sparkline from "@/components/Sparkline.vue";
import Panel from "@/components/Panel.vue";
import AreaChart from "@/components/AreaChart.vue";
import Donut from "@/components/Donut.vue";
import Avatar from "@/components/Avatar.vue";
import Status from "@/components/Status.vue";
import Meter from "@/components/Meter.vue";
import {
  lowStock,
  formatWholeMoney,
  categorySales,
  orders,
  formatDate,
  formatMoney,
  activity,
  periods,
  sum,
  customers,
  type PeriodKey,
} from "@/lib/data";

const choices = (Object.keys(periods) as PeriodKey[]).map((value) => ({ value, label: periods[value].label }));

const link = "font-semibold whitespace-nowrap text-brand underline-offset-4 hover:underline";

const activityLook = {
  shipped: { icon: Truck, style: "bg-good-soft text-good" },
  late: { icon: TriangleAlert, style: "bg-bad-soft text-bad" },
  stock: { icon: Package, style: "bg-warn-soft text-warn" },
  customer: { icon: UserRound, style: "bg-brand-soft text-brand-strong" },
};

const key = ref<PeriodKey>("week");
const p = computed(() => periods[key.value]);
const sales = computed(() => sum(p.value.sales));
const salesBefore = computed(() => sum(p.value.salesBefore));
const orderCount = computed(() => sum(p.value.orders));
const ordersBefore = computed(() => sum(p.value.ordersBefore));
const change = computed(() => Math.round(((sales.value - salesBefore.value) / salesBefore.value) * 100));
const late = orders.filter((o) => o.status === "Late").length;
const best = [...customers].sort((a, b) => b.spent - a.spent).slice(0, 4);
const figures = computed(() => [
  {
    label: "Sales",
    value: formatWholeMoney(sales.value),
    now: sales.value,
    before: salesBefore.value,
    line: p.value.sales,
  },
  {
    label: "Orders",
    value: orderCount.value.toLocaleString("en-US"),
    now: orderCount.value,
    before: ordersBefore.value,
    line: p.value.orders,
  },
  {
    label: "Average order",
    value: formatWholeMoney(sales.value / orderCount.value),
    now: sales.value / orderCount.value,
    before: salesBefore.value / ordersBefore.value,
    line: p.value.sales.map((v, i) => v / p.value.orders[i]),
  },
  {
    label: "Became late",
    value: String(sum(p.value.late)),
    now: sum(p.value.late),
    before: p.value.lateBefore,
    line: p.value.late,
    lessIsGood: true,
  },
]);
</script>

<template>
  <header class="mb-6 flex flex-wrap items-end justify-between gap-4">
    <div>
      <h1 class="text-3xl font-bold tracking-tight">Good morning, Mina</h1>
      <p class="mt-1 text-muted">
        Thursday, March 12. {{ late }} orders are late and {{ lowStock.length }} parts are running low.
      </p>
    </div>
    <Segments label="Period" :options="choices" v-model="key" />
  </header>
  <div class="grid gap-4 xl:gap-5">
    <dl class="grid grid-cols-2 gap-4 xl:grid-cols-4 xl:gap-5">
      <div v-for="f in figures" :key="f.label" class="rounded-2xl bg-surface p-4 sm:p-5">
        <dt class="flex flex-wrap items-center gap-x-2 text-muted">
          {{ f.label }}
          <Change :now="f.now" :before="f.before" :less-is-good="f.lessIsGood" />
        </dt>
        <dd
          class="mt-1 flex items-end justify-between gap-2 text-2xl leading-tight font-bold tracking-tight tabular-nums sm:text-[1.75rem]"
        >
          {{ f.value }}
          <span class="hidden sm:block">
            <Sparkline :values="f.line" :color="f.lessIsGood ? 'var(--chart-3)' : undefined" />
          </span>
        </dd>
      </div>
    </dl>
    <div class="grid gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] xl:gap-5">
      <Panel
        :title="`${formatWholeMoney(sales)} sold ${p.title}`"
        :note="`${Math.abs(change)}% ${change >= 0 ? 'more' : 'less'} than the period before`"
      >
        <AreaChart caption="Sales" :ticks="p.ticks" :now="p.sales" :before="p.salesBefore" :format="formatWholeMoney" />
      </Panel>
      <Panel title="Sales by category" note="Last 7 days">
        <Donut :parts="categorySales" total="$23.5k" :format="formatWholeMoney" />
      </Panel>
    </div>
    <Panel title="Latest orders">
      <template #action><RouterLink to="/orders" :class="link">All orders</RouterLink></template>
      <ul class="divide-y divide-line">
        <li
          v-for="o in orders.slice(0, 5)"
          :key="o.id"
          class="relative grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 py-3 hover:bg-canvas sm:grid-cols-[minmax(0,2fr)_1fr_1fr_6rem_7rem] sm:px-2"
        >
          <span class="flex items-center gap-3">
            <Avatar :name="o.customer" />
            <span class="leading-tight font-semibold">
              <RouterLink :to="`/orders/${o.id}`" class="after:absolute after:inset-0">{{ o.customer }}</RouterLink>
              <span class="block text-sm font-normal text-muted">{{ o.city }}</span>
            </span>
          </span>
          <span class="hidden text-muted tabular-nums sm:block">{{ o.id }}</span>
          <span class="hidden text-muted sm:block">{{ formatDate(o.placed) }}</span>
          <span class="order-last sm:order-none"><Status :value="o.status" /></span>
          <span class="text-right font-semibold tabular-nums">{{ formatMoney(o.total) }}</span>
        </li>
      </ul>
    </Panel>
    <div class="grid gap-4 lg:grid-cols-3 xl:gap-5">
      <Panel title="Running low">
        <template #action><RouterLink to="/products" :class="link">All parts</RouterLink></template>
        <ul class="grid gap-5">
          <li v-for="s in lowStock" :key="s.sku">
            <div class="mb-2 flex justify-between gap-3">
              <span>{{ s.name }}</span>
              <span class="font-semibold whitespace-nowrap tabular-nums">{{ s.left }} of {{ s.usual }}</span>
            </div>
            <Meter :value="s.left" :max="s.usual" :tone="s.left < s.usual / 10 ? 'bad' : 'warn'" />
          </li>
        </ul>
      </Panel>
      <Panel title="Best customers" note="Last 12 months">
        <ul class="grid gap-4">
          <li v-for="c in best" :key="c.name" class="flex items-center gap-3">
            <Avatar :name="c.name" />
            <span class="leading-tight font-semibold">
              {{ c.name }}
              <span class="block text-sm font-normal text-muted">{{ c.orders }} orders</span>
            </span>
            <span class="ml-auto font-semibold tabular-nums">{{ formatWholeMoney(c.spent) }}</span>
          </li>
        </ul>
      </Panel>
      <Panel title="Activity">
        <ul class="grid gap-4">
          <li v-for="a in activity" :key="a.text" class="flex items-center gap-3">
            <span class="grid h-9 w-9 shrink-0 place-items-center rounded-lg" :class="activityLook[a.kind].style">
              <component :is="activityLook[a.kind].icon" aria-hidden="true" class="h-5 w-5" />
            </span>
            <span class="leading-tight">
              {{ a.text }}
              <span class="block text-sm text-muted">{{ a.when }}</span>
            </span>
          </li>
        </ul>
      </Panel>
    </div>
  </div>
</template>

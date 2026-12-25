<script setup lang="ts">
import Panel from "@/components/Panel.vue";
import AreaChart from "@/components/AreaChart.vue";
import Columns from "@/components/Columns.vue";
import Donut from "@/components/Donut.vue";
import BarList from "@/components/BarList.vue";
import { categorySales, customers, formatWholeMoney, periods, sum } from "@/lib/data";

const { sales, salesBefore, orders, ticks } = periods.year;
const best = ticks[sales.indexOf(Math.max(...sales))];
const byCountry = [...customers].sort((a, b) => b.spent - a.spent).map((c) => ({ name: c.country, value: c.spent }));
</script>

<template>
  <div class="grid gap-4 lg:grid-cols-2 xl:gap-5">
    <Panel
      class="lg:col-span-2"
      :title="`${formatWholeMoney(sum(sales))} sold in 12 months`"
      :note="`${best} was the best month`"
    >
      <AreaChart
        caption="Sales per month"
        :ticks="ticks"
        :now="sales"
        :before="salesBefore"
        :format="formatWholeMoney"
      />
    </Panel>
    <div class="grid content-start gap-4 xl:gap-5">
      <Panel title="Orders per month" :note="`${sum(orders).toLocaleString('en-US')} in total`">
        <Columns :ticks="ticks" :values="orders" />
      </Panel>
      <Panel title="What sold last week">
        <Donut :parts="categorySales" total="$23.5k" :format="formatWholeMoney" />
      </Panel>
    </div>
    <div class="flex flex-col gap-4 xl:gap-5">
      <Panel :title="`${byCountry[0].name} buys the most`" note="Eight biggest customers, by country">
        <BarList :rows="byCountry" :format="formatWholeMoney" />
      </Panel>
      <Panel class="flex-1" title="In short">
        <ul class="grid list-disc gap-3 pl-5 text-lg marker:text-brand">
          <li>Sales grew {{ Math.round((sum(sales) / sum(salesBefore) - 1) * 100) }}% against the year before.</li>
          <li>An average order is worth {{ formatWholeMoney(sum(sales) / sum(orders)) }}.</li>
          <li>
            Drivetrain parts are
            {{ Math.round((categorySales[0].value / sum(categorySales.map((c) => c.value))) * 100) }}% of last week’s
            sales.
          </li>
        </ul>
      </Panel>
    </div>
  </div>
</template>

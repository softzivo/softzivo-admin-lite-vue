<script setup lang="ts">
import { RouterLink } from "vue-router";
import PageTitle from "@/components/PageTitle.vue";
import Status from "@/components/Status.vue";
import { formatMoney, invoices, formatDate, type Invoice, sum } from "@/lib/data";

const total = (status: Invoice["status"]) => sum(invoices.filter((i) => i.status === status).map((i) => i.order.total));
</script>

<template>
  <PageTitle title="Invoices" :intro="`${formatMoney(total('Open') + total('Overdue'))} is still to be paid`" />
  <dl class="mb-5 grid grid-cols-3 gap-3 sm:gap-5">
    <div v-for="s in ['Paid', 'Open', 'Overdue'] as const" :key="s" class="rounded-2xl bg-surface p-4 sm:p-5">
      <dt><Status :value="s" /></dt>
      <dd class="mt-2 text-lg font-bold tracking-tight tabular-nums sm:text-2xl">{{ formatMoney(total(s)) }}</dd>
    </div>
  </dl>
  <div class="overflow-x-auto rounded-2xl bg-surface p-2" tabindex="0" role="region" aria-label="Invoices">
    <table class="w-full min-w-xl text-left">
      <thead class="text-muted">
        <tr>
          <th
            v-for="h in ['Invoice', 'Customer', 'Due', 'Status']"
            :key="h"
            scope="col"
            class="px-3 py-2.5 font-semibold"
          >
            {{ h }}
          </th>
          <th scope="col" class="px-3 py-2.5 text-right font-semibold">Amount</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-line border-t border-line">
        <tr v-for="i in invoices" :key="i.id" class="hover:bg-canvas">
          <th scope="row" class="px-3 py-3">
            <RouterLink :to="`/invoices/${i.id}`" class="font-semibold text-brand underline-offset-4 hover:underline">
              {{ i.id }}
            </RouterLink>
          </th>
          <td class="px-3 py-3">{{ i.order.customer }}</td>
          <td class="px-3 py-3 whitespace-nowrap">{{ formatDate(i.due) }}</td>
          <td class="px-3 py-3"><Status :value="i.status" /></td>
          <td class="px-3 py-3 text-right tabular-nums">{{ formatMoney(i.order.total) }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

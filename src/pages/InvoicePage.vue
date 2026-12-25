<script setup lang="ts">
import { computed } from "vue";
import Status from "@/components/Status.vue";
import PrintButton from "@/components/PrintButton.vue";
import { formatMoney, formatDate, orderLines, invoices, customers } from "@/lib/data";

const { id } = defineProps<{ id: string }>();
// The router only opens this page for an invoice that exists.
const invoice = computed(() => invoices.find((i) => i.id === id)!);
const order = computed(() => invoice.value.order);
const customer = computed(() => customers.find((c) => c.name === order.value.customer)!);
</script>

<template>
  <div class="mx-auto max-w-3xl">
    <div class="no-print mb-5 flex items-center justify-between">
      <Status :value="invoice.status" />
      <PrintButton />
    </div>
    <article class="overflow-hidden rounded-2xl bg-surface">
      <header class="flex flex-wrap items-end justify-between gap-4 bg-side p-6 text-white sm:p-10">
        <div>
          <p class="text-side-text">Freewheel</p>
          <h1 class="text-3xl font-bold tracking-tight">Invoice {{ invoice.id }}</h1>
        </div>
        <p class="text-3xl font-bold tabular-nums">{{ formatMoney(order.total) }}</p>
      </header>
      <div class="p-6 sm:p-10">
        <dl class="grid gap-6 sm:grid-cols-3">
          <div>
            <dt class="text-muted">To</dt>
            <dd class="font-semibold">{{ customer.name }}</dd>
            <dd>{{ customer.city }}, {{ customer.country }}</dd>
          </div>
          <div>
            <dt class="text-muted">Order</dt>
            <dd class="font-semibold">{{ order.id }}</dd>
            <dd>{{ formatDate(order.placed) }}</dd>
          </div>
          <div>
            <dt class="text-muted">Pay before</dt>
            <dd class="font-semibold">{{ formatDate(invoice.due) }}</dd>
          </div>
        </dl>
        <table class="mt-10 w-full text-left">
          <thead>
            <tr class="border-b-2 border-ink">
              <th scope="col" class="py-2">Part</th>
              <th scope="col" class="py-2 text-right">Amount</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-line">
            <tr v-for="{ product, amount } in orderLines(order)" :key="product.sku">
              <td class="py-3">
                {{ product.name }}
                <span class="block text-sm text-muted">{{ product.sku }}</span>
              </td>
              <td class="py-3 text-right tabular-nums">{{ formatMoney(amount) }}</td>
            </tr>
          </tbody>
          <tfoot>
            <tr class="border-t-2 border-ink text-lg">
              <th scope="row" class="py-3">Total</th>
              <td class="py-3 text-right font-bold tabular-nums">{{ formatMoney(order.total) }}</td>
            </tr>
          </tfoot>
        </table>
      </div>
    </article>
  </div>
</template>

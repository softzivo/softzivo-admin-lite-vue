<script setup lang="ts">
import { computed } from "vue";
import { Check, Mail, MapPin } from "@lucide/vue";
import { RouterLink } from "vue-router";
import PageTitle from "@/components/PageTitle.vue";
import Status from "@/components/Status.vue";
import Panel from "@/components/Panel.vue";
import PartArt from "@/components/PartArt.vue";
import Avatar from "@/components/Avatar.vue";
import { formatDate, orderLines, formatMoney, orders, customers, invoices, type OrderStatus } from "@/lib/data";
import { buttonStyles } from "@/lib/ui";

const steps = ["Received", "Packed", "Shipped"];

const reached: Record<OrderStatus, number> = { New: 1, Late: 1, Packing: 1, Shipped: 3 };

const { id } = defineProps<{ id: string }>();
// The router only opens this page for an order that exists.
const order = computed(() => orders.find((o) => o.id === id)!);
const customer = computed(() => customers.find((c) => c.name === order.value.customer)!);
const invoice = computed(() => invoices.find((i) => i.order.id === id));
const done = computed(() => reached[order.value.status]);
</script>

<template>
  <PageTitle :title="`Order ${order.id}`" :intro="`Placed on ${formatDate(order.placed)}, ${order.items} items`">
    <div class="flex items-center gap-3">
      <Status :value="order.status" />
      <RouterLink v-if="invoice" :to="`/invoices/${invoice.id}`" :class="buttonStyles.quiet">Open invoice</RouterLink>
    </div>
  </PageTitle>
  <div class="grid gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] xl:gap-5">
    <Panel title="What to send">
      <ul class="divide-y divide-line">
        <li v-for="{ product, amount } in orderLines(order)" :key="product.sku" class="flex items-center gap-4 py-3">
          <PartArt :kind="product.kind" class="h-14 w-14 shrink-0 rounded-lg" />
          <span class="leading-tight font-semibold">
            {{ product.name }}
            <span class="block text-sm font-normal text-muted">{{ product.sku }}</span>
          </span>
          <span class="ml-auto tabular-nums">{{ formatMoney(amount) }}</span>
        </li>
      </ul>
      <p class="flex justify-between border-t border-line pt-4 text-lg font-bold">
        Total
        <span class="tabular-nums">{{ formatMoney(order.total) }}</span>
      </p>
    </Panel>
    <div class="grid content-start gap-4 xl:gap-5">
      <Panel title="Progress">
        <ol class="grid gap-4">
          <li
            v-for="(s, i) in steps"
            :key="s"
            class="flex items-center gap-3"
            :class="i < done ? 'font-semibold' : 'text-muted'"
          >
            <span
              class="grid h-7 w-7 place-items-center rounded-full"
              :class="i < done ? 'bg-brand text-on-brand' : 'border-2 border-line'"
            >
              <Check v-if="i < done" aria-hidden="true" class="h-4 w-4" />
            </span>
            {{ s }}
            <span class="sr-only">{{ i < done ? ", done" : ", not yet" }}</span>
          </li>
        </ol>
      </Panel>
      <Panel title="Customer">
        <p class="flex items-center gap-3 leading-tight font-semibold">
          <Avatar :name="customer.name" />
          <span>
            {{ customer.name }}
            <span class="block text-sm font-normal text-muted">{{ customer.contact }}</span>
          </span>
        </p>
        <p class="mt-4 flex items-center gap-3 text-muted">
          <MapPin aria-hidden="true" class="h-5 w-5" />
          {{ customer.city }}, {{ customer.country }}
        </p>
        <p class="mt-2 flex items-center gap-3 text-muted">
          <Mail aria-hidden="true" class="h-5 w-5" />
          {{ customer.email }}
        </p>
      </Panel>
    </div>
  </div>
</template>

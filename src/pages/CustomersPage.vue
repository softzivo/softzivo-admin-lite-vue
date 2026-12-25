<script setup lang="ts">
import { Mail } from "@lucide/vue";
import PageTitle from "@/components/PageTitle.vue";
import Avatar from "@/components/Avatar.vue";
import { formatWholeMoney, customers } from "@/lib/data";

const rows = [...customers].sort((a, b) => b.spent - a.spent);
</script>

<template>
  <PageTitle title="Customers" intro="Numbers are for the last 12 months" />
  <ul class="grid gap-4 md:grid-cols-2 xl:grid-cols-3 xl:gap-5">
    <li v-for="c in rows" :key="c.name" class="rounded-2xl bg-surface p-5">
      <p class="flex items-center gap-3 text-lg leading-tight font-semibold">
        <Avatar :name="c.name" />
        <span>
          {{ c.name }}
          <span class="block text-base font-normal text-muted">{{ c.city }}, {{ c.country }}</span>
        </span>
      </p>
      <dl class="mt-5 grid grid-cols-3 gap-3">
        <div
          v-for="[label, value] in [
            ['Bought', formatWholeMoney(c.spent)],
            ['Orders', c.orders],
            ['Since', c.since],
          ]"
          :key="label"
        >
          <dt class="text-sm text-muted">{{ label }}</dt>
          <dd class="text-lg font-bold tabular-nums">{{ value }}</dd>
        </div>
      </dl>
      <p class="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-4">
        {{ c.contact }}
        <a
          :href="`mailto:${c.email}`"
          class="inline-flex min-h-8 items-center gap-2 font-semibold text-brand hover:underline"
        >
          <Mail aria-hidden="true" class="h-4 w-4" />
          Write
        </a>
      </p>
    </li>
  </ul>
</template>

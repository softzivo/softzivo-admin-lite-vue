<script setup lang="ts">
import { RouterLink } from "vue-router";
import PageTitle from "@/components/PageTitle.vue";
import OrdersTable from "@/components/OrdersTable.vue";
import { buttonStyles } from "@/lib/ui";
import { orders } from "@/lib/data";
</script>

<template>
  <PageTitle title="Orders">
    <RouterLink to="/orders/new" :class="buttonStyles.primary">New order</RouterLink>
  </PageTitle>
  <OrdersTable :orders="orders" />
</template>

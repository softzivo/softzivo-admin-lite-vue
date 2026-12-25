<script setup lang="ts">
import { computed } from "vue";
import { useRoute } from "vue-router";
import PageTitle from "@/components/PageTitle.vue";
import ProductList from "@/components/ProductList.vue";
import { lowStock, products } from "@/lib/data";

/** The list starts with the part from the address, such as /products?find=BR-0310. */
const route = useRoute();
const find = computed(() => String(route.query.find ?? ""));
</script>

<template>
  <PageTitle title="Products" :intro="`${products.length} parts, ${lowStock.length} running low`" />
  <ProductList :key="find" :products="products" :find="find" />
</template>

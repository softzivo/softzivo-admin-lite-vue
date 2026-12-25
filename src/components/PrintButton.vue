<script setup lang="ts">
import { Printer } from "@lucide/vue";
import Button from "@/components/Button.vue";

const print = () => window.print();
</script>

<template>
  <Button variant="quiet" @click="print">
    <Printer aria-hidden="true" class="h-5 w-5" />
    Print or save as PDF
  </Button>
</template>

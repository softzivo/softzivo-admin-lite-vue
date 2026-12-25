<script setup lang="ts">
import Badge from "@/components/Badge.vue";
import { statusTones } from "@/lib/ui";

const { value } = defineProps<{ value: keyof typeof statusTones }>();
</script>

<template>
  <Badge :tone="statusTones[value]">{{ value }}</Badge>
</template>

<script setup lang="ts">
import { buttonStyles } from "@/lib/ui";

const { variant = "primary" } = defineProps<{ variant?: keyof typeof buttonStyles }>();
</script>

<template>
  <button :class="buttonStyles[variant]"><slot /></button>
</template>

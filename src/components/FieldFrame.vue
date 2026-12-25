<script setup lang="ts">
import type { FieldProps } from "@/lib/ui";

const { id, label, hint, error } = defineProps<FieldProps>();
</script>

<template>
  <div class="flex flex-col gap-1.5">
    <label :for="id" class="font-semibold">{{ label }}</label>
    <slot />
    <p v-if="error || hint" :id="`${id}-note`" :class="error ? 'text-sm text-bad' : 'text-sm text-muted'">
      {{ error ?? hint }}
    </p>
  </div>
</template>

<script setup lang="ts" generic="T extends string">
/** Buttons of which one is chosen, for filters and periods. */
const { label, options } = defineProps<{ label: string; options: { value: T; label: string }[] }>();
const value = defineModel<T>({ required: true });
</script>

<template>
  <div role="group" :aria-label="label" class="flex max-w-full overflow-x-auto rounded-lg bg-sunken p-1">
    <button
      v-for="o in options"
      :key="o.value"
      type="button"
      :aria-pressed="value === o.value"
      @click="value = o.value"
      class="min-h-8 rounded-md px-3 font-semibold whitespace-nowrap text-muted hover:text-ink aria-pressed:bg-surface aria-pressed:text-ink"
    >
      {{ o.label }}
    </button>
  </div>
</template>

<script setup lang="ts">
import FieldFrame from "@/components/FieldFrame.vue";
import { controlStyle, type FieldProps } from "@/lib/ui";

// Other attributes, such as name or autocomplete, go to the select.
defineOptions({ inheritAttrs: false });
const { id, label, hint, error } = defineProps<FieldProps>();
const model = defineModel<string>({ default: "" });
</script>

<template>
  <FieldFrame :id="id" :label="label" :hint="hint" :error="error">
    <select
      :id="id"
      v-model="model"
      :aria-invalid="error ? true : undefined"
      :aria-describedby="error || hint ? `${id}-note` : undefined"
      :class="controlStyle"
      v-bind="$attrs"
    >
      <slot />
    </select>
  </FieldFrame>
</template>

<script setup lang="ts">
import { watch } from "vue";
import { CircleCheck } from "@lucide/vue";

/** A short notice at the bottom of the screen. It leaves by itself. */
const message = defineModel<string>({ required: true });

watch(message, (text, _, onCleanup) => {
  if (!text) return;
  const timer = setTimeout(() => (message.value = ""), 3500);
  onCleanup(() => clearTimeout(timer));
});
</script>

<template>
  <div role="status" class="pointer-events-none fixed inset-x-4 bottom-6 z-30 flex justify-center">
    <p
      v-if="message"
      class="flex items-center gap-2.5 rounded-xl bg-ink px-5 py-3 font-semibold text-canvas shadow-2xl shadow-black/30"
    >
      <CircleCheck aria-hidden="true" class="h-5 w-5" />
      {{ message }}
    </p>
  </div>
</template>

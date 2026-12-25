<script setup lang="ts">
import { ref, useTemplateRef, watch } from "vue";

/** A button with a small panel under it. Closes on Escape, on a click outside and after a choice. */
defineOptions({ inheritAttrs: false });
const { label } = defineProps<{ label: string }>();
const open = ref(false);
const root = useTemplateRef("root");
const trigger = useTemplateRef("trigger");

watch(open, (isOpen, _, onCleanup) => {
  if (!isOpen) return;
  const outside = (e: PointerEvent) => {
    if (!root.value?.contains(e.target as Node)) open.value = false;
  };
  const key = (e: KeyboardEvent) => {
    if (e.key !== "Escape") return;
    open.value = false;
    trigger.value?.focus();
  };
  document.addEventListener("pointerdown", outside);
  document.addEventListener("keydown", key);
  onCleanup(() => {
    document.removeEventListener("pointerdown", outside);
    document.removeEventListener("keydown", key);
  });
});

function closeAfterChoice(e: MouseEvent) {
  if ((e.target as HTMLElement).closest("a, button")) open.value = false;
}
</script>

<template>
  <div ref="root" class="sm:relative">
    <button ref="trigger" type="button" :aria-label="label" :aria-expanded="open" @click="open = !open" v-bind="$attrs">
      <slot name="button" />
    </button>
    <div
      v-if="open"
      @click="closeAfterChoice"
      class="absolute inset-x-4 top-full z-10 mt-2 rounded-2xl border border-line bg-surface p-2 shadow-2xl shadow-black/20 sm:inset-x-auto sm:right-0 sm:w-80"
    >
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useId, useTemplateRef, watchEffect } from "vue";

const { title } = defineProps<{ title: string }>();
const open = defineModel<boolean>({ required: true });
const dialog = useTemplateRef("dialog");
const id = useId();

watchEffect(
  () => {
    if (open.value) dialog.value?.showModal();
    else dialog.value?.close();
  },
  { flush: "post" },
);
</script>

<template>
  <dialog
    ref="dialog"
    :aria-labelledby="id"
    @close="open = false"
    @click.self="open = false"
    class="m-auto w-[min(28rem,92vw)] rounded-2xl bg-surface text-ink backdrop:bg-black/50"
  >
    <div class="p-6">
      <h2 :id="id" class="text-xl font-bold">{{ title }}</h2>
      <div class="mt-2 text-muted"><slot /></div>
      <div class="mt-6 flex flex-wrap justify-end gap-3"><slot name="actions" /></div>
    </div>
  </dialog>
</template>

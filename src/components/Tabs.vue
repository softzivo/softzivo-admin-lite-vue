<script setup lang="ts">
import { ref, useId, useTemplateRef } from "vue";

const { label, tabs } = defineProps<{ label: string; tabs: { title: string; content: string }[] }>();
const at = ref(0);
const id = useId();
const list = useTemplateRef("list");

function move(step: number) {
  at.value = (at.value + step + tabs.length) % tabs.length;
  (list.value?.children[at.value] as HTMLElement).focus();
}
</script>

<template>
  <div
    ref="list"
    role="tablist"
    :aria-label="label"
    @keydown.right="move(1)"
    @keydown.left="move(-1)"
    class="flex gap-6 border-b border-line"
  >
    <button
      v-for="(t, i) in tabs"
      :key="t.title"
      type="button"
      role="tab"
      :id="`${id}-tab-${i}`"
      :aria-selected="i === at"
      :aria-controls="`${id}-panel`"
      :tabindex="i === at ? 0 : -1"
      @click="at = i"
      class="-mb-px min-h-10 border-b-2 border-transparent font-semibold text-muted hover:text-ink aria-selected:border-brand aria-selected:text-ink"
    >
      {{ t.title }}
    </button>
  </div>
  <div role="tabpanel" :id="`${id}-panel`" :aria-labelledby="`${id}-tab-${at}`" class="pt-4">
    {{ tabs[at]?.content }}
  </div>
</template>

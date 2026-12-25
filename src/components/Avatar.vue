<script setup lang="ts">
import { computed } from "vue";

const avatarColors = ["#0a6570", "#9a5b13", "#a8412d", "#456a80", "#5d5a8a", "#2d6b45"];

const { name } = defineProps<{ name: string }>();

const initials = computed(() =>
  name
    .split(" ")
    .filter((w) => /\p{L}/u.test(w))
    .map((w) => w[0])
    .slice(0, 2)
    .join(""),
);
const color = computed(() => avatarColors[(name.length * 5 + name.charCodeAt(0)) % avatarColors.length]);
</script>

<template>
  <span
    aria-hidden="true"
    :style="{ background: color }"
    class="grid h-9 w-9 shrink-0 place-items-center rounded-full text-[0.8125rem] font-bold text-white"
  >
    {{ initials }}
  </span>
</template>

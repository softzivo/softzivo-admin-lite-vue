<script setup lang="ts">
import { Moon, Sun } from "@lucide/vue";
import { setTheme } from "@/lib/theme";

/** Switches between light and dark. "Match device" is on the settings page. */
function toggle() {
  setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
}
</script>

<template>
  <button type="button" aria-label="Switch between light and dark" @click="toggle">
    <Moon aria-hidden="true" class="h-5 w-5 in-data-[theme=dark]:hidden" />
    <Sun aria-hidden="true" class="hidden h-5 w-5 in-data-[theme=dark]:block" />
  </button>
</template>

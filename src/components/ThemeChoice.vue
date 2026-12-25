<script setup lang="ts">
import { setTheme, theme, type ThemeChoice } from "@/lib/theme";

const choices: { value: ThemeChoice; label: string }[] = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "system", label: "Match device" },
];
</script>

<template>
  <div role="radiogroup" aria-label="Theme" class="flex rounded-md bg-sunken p-1">
    <label
      v-for="{ value, label } in choices"
      :key="value"
      class="flex-1 cursor-pointer rounded px-3 py-1.5 text-center text-sm font-semibold whitespace-nowrap text-muted has-checked:bg-surface has-checked:text-ink has-focus-visible:outline-2 has-focus-visible:outline-brand"
    >
      <input
        type="radio"
        name="theme"
        :value="value"
        :checked="theme === value"
        @change="setTheme(value)"
        class="sr-only"
      />
      {{ label }}
    </label>
  </div>
</template>

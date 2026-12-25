<script setup lang="ts">
import PageTitle from "@/components/PageTitle.vue";
import ThemeChoice from "@/components/ThemeChoice.vue";
import SettingsForm from "@/components/SettingsForm.vue";
</script>

<template>
  <PageTitle title="Settings" />
  <div class="max-w-2xl rounded-2xl bg-surface p-5 sm:p-7">
    <section aria-labelledby="look" class="mb-10">
      <h2 id="look" class="mb-4 text-lg font-semibold">Theme</h2>
      <ThemeChoice />
    </section>
    <SettingsForm />
  </div>
</template>

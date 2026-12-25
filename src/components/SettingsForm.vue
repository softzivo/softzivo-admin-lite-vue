<script setup lang="ts">
import { ref } from "vue";
import Field from "@/components/Field.vue";
import Button from "@/components/Button.vue";

const alerts = [
  { id: "late", label: "An order is late", on: true },
  { id: "stock", label: "A part is running low", on: true },
  { id: "summary", label: "Weekly sales summary", on: false },
];

const saved = ref(false);

function submit() {
  // Send the form to your API here.
  saved.value = true;
}
</script>

<template>
  <form @change="saved = false" @submit.prevent="submit" class="flex flex-col gap-10">
    <fieldset class="grid gap-5 sm:grid-cols-2">
      <legend class="mb-4 text-lg font-semibold">Your details</legend>
      <Field id="name" name="name" label="Name" autocomplete="name" model-value="Mina Aldous" required />
      <Field
        id="email"
        name="email"
        type="email"
        label="Email"
        autocomplete="email"
        model-value="mina@example.com"
        required
      />
    </fieldset>
    <fieldset>
      <legend class="mb-2 text-lg font-semibold">Email me when</legend>
      <label
        v-for="a in alerts"
        :key="a.id"
        class="flex cursor-pointer items-center justify-between gap-4 border-b border-line py-3"
      >
        {{ a.label }}
        <input type="checkbox" role="switch" :name="a.id" :checked="a.on" class="peer sr-only" />
        <span
          aria-hidden="true"
          class="h-6 w-11 shrink-0 rounded-full bg-muted p-0.5 transition-colors peer-checked:bg-brand peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand after:block after:h-5 after:w-5 after:rounded-full after:bg-surface after:transition-transform peer-checked:after:translate-x-5"
        />
      </label>
    </fieldset>
    <div class="flex items-center gap-4">
      <Button type="submit">Save settings</Button>
      <p role="status" class="font-semibold text-good">{{ saved ? "Settings saved" : "" }}</p>
    </div>
  </form>
</template>

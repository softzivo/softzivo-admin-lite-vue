<script setup lang="ts">
import { ref } from "vue";
import Field from "@/components/Field.vue";
import Button from "@/components/Button.vue";

const sent = ref(false);

function submit() {
  // Send the email from your server here.
  sent.value = true;
}
</script>

<template>
  <form @submit.prevent="submit" class="flex flex-col gap-5">
    <Field id="email" name="email" type="email" label="Email" autocomplete="email" required />
    <Button type="submit">Send link</Button>
    <p role="status" class="font-semibold text-good">{{ sent ? "This is where your server sends the email." : "" }}</p>
  </form>
</template>

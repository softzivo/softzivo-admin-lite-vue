<script setup lang="ts">
import { useRouter } from "vue-router";
import Field from "@/components/Field.vue";
import Button from "@/components/Button.vue";

const router = useRouter();

function submit() {
  // Create the account on your server here.
  router.push("/");
}
</script>

<template>
  <form @submit.prevent="submit" class="flex flex-col gap-5">
    <Field id="name" name="name" label="Name" autocomplete="name" required />
    <Field id="email" name="email" type="email" label="Email" autocomplete="email" required />
    <Field
      id="password"
      name="password"
      type="password"
      label="Password"
      hint="At least 8 characters"
      :minlength="8"
      autocomplete="new-password"
      required
    />
    <Button type="submit">Create account</Button>
  </form>
</template>

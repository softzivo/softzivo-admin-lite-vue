<script setup lang="ts">
import { useRouter } from "vue-router";
import Field from "@/components/Field.vue";
import Button from "@/components/Button.vue";

const router = useRouter();

function submit() {
  // This only opens the panel. Check the password on your server, and
  // protect the panel's pages there too, before you put it online.
  router.push("/");
}
</script>

<template>
  <form @submit.prevent="submit" class="flex flex-col gap-5">
    <Field id="email" name="email" type="email" label="Email" autocomplete="email" required />
    <Field id="password" name="password" type="password" label="Password" autocomplete="current-password" required />
    <Button type="submit">Sign in</Button>
  </form>
</template>

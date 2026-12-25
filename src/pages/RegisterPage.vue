<script setup lang="ts">
import { RouterLink } from "vue-router";
import AuthPage from "@/components/AuthPage.vue";
import RegisterForm from "@/components/RegisterForm.vue";
</script>

<template>
  <AuthPage title="Create an account" intro="Nothing is sent or saved in this demo.">
    <RegisterForm />
    <p class="mt-6">
      <RouterLink to="/login" class="font-semibold text-brand underline-offset-4 hover:underline">
        I already have an account
      </RouterLink>
    </p>
  </AuthPage>
</template>

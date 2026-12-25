<script setup lang="ts">
import { RouterLink } from "vue-router";
import AuthPage from "@/components/AuthPage.vue";
import ForgotForm from "@/components/ForgotForm.vue";
</script>

<template>
  <AuthPage title="Forgot your password?" intro="Enter your email and we send you a link to choose a new one.">
    <ForgotForm />
    <p class="mt-6">
      <RouterLink to="/login" class="font-semibold text-brand underline-offset-4 hover:underline">
        Back to sign in
      </RouterLink>
    </p>
  </AuthPage>
</template>

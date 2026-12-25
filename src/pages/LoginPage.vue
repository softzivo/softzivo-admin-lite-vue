<script setup lang="ts">
import { RouterLink } from "vue-router";
import AuthPage from "@/components/AuthPage.vue";
import LoginForm from "@/components/LoginForm.vue";
</script>

<template>
  <AuthPage title="Sign in to Freewheel" intro="Any email and password work in this demo.">
    <LoginForm />
    <p class="mt-6 flex flex-wrap justify-between gap-3">
      <RouterLink to="/register" class="font-semibold text-brand underline-offset-4 hover:underline">
        Create an account
      </RouterLink>
      <RouterLink to="/forgot-password" class="font-semibold text-brand underline-offset-4 hover:underline">
        Forgot password?
      </RouterLink>
    </p>
  </AuthPage>
</template>

<template>
  <div class="flex min-h-[40vh] items-center justify-center text-ink-700">
    Redirecting...
  </div>
</template>

<script setup lang="ts">
const auth = useAuthStore()
if (auth.isAuthenticated) {
  await navigateTo('/dashboard')
} else {
  await navigateTo('/login')
}
</script>

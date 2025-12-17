<template>
  <div class="h-100 d-flex align-center justify-center text-center flex-wrap gap-4 pa-3">
    <!-- 👉 Footer: content centered -->
    <span class="text-body-1">
      &copy; {{ new Date().getFullYear() }}
      <strong class="ms-1">GCM Soft</strong>
      <span class="mx-1">-</span>
      <span>Tous droits réservés</span>
    </span>
  </div>
</template>

<script setup lang="ts">
// Footer component for Lafaom-Mao administration panel
</script>

<style lang="scss" scoped>
a {
  text-decoration: none;
  transition: opacity 0.2s ease-in-out;

  &:hover {
    opacity: 0.8;
  }
}
</style>

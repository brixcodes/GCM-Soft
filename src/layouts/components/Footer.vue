<template>
  <div class="h-100 d-flex align-center justify-md-space-between justify-center flex-wrap gap-4">
    <!-- 👉 Footer: left content -->
    <span class="d-flex align-center text-body-1">
      &copy;
      {{ new Date().getFullYear() }}
      <span class="ms-1">
        <strong>GEC Soft</strong>
      </span>
      <span class="mx-1">-</span>
      <span>Tous droits réservés</span>
    </span>

    <!-- 👉 Footer: right content -->
    <span class="d-md-flex gap-x-4 text-primary d-none align-center">
      <a href="#" class="text-body-2 text-disabled" @click.prevent>
        Version 1.0.0
      </a>
      <VDivider vertical class="mx-2" />
      <a href="#" class="text-body-2 text-disabled" @click.prevent>
        Aide
      </a>
      <VDivider vertical class="mx-2" />
      <a href="#" class="text-body-2 text-disabled" @click.prevent>
        Contact
      </a>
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

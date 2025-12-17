<script setup lang="ts">
import VerticalNavLayout from '@layouts/components/VerticalNavLayout.vue'
import Footer from '@/layouts/components/Footer.vue'
import NavbarThemeSwitcher from '@/layouts/components/NavbarThemeSwitcher.vue'
import UserProfile from '@/layouts/components/UserProfile.vue'
</script>

<template>
  <VerticalNavLayout class="pa-1">
    <!-- Navbar -->
    <template #navbar="{ toggleVerticalOverlayNavActive }" class="pa-1">
      <VCard class="pa-3 rounded-0">
        <VCardText class="pa-0">
          <div class="d-flex h-100 align-center px-4">
            <!-- Menu burger mobile -->
            <IconBtn class="ms-n3 d-lg-none" @click="toggleVerticalOverlayNavActive(true)">
              <VIcon icon="ri-menu-line" />
            </IconBtn>

            <VSpacer />

            <!-- Actions droite -->
            <NavbarThemeSwitcher class="me-2" />
            <UserProfile />
          </div>
        </VCardText>
      </VCard>
    </template>

    <!-- Contenu principal -->
    <template #default>
      <slot />
    </template>

    <!-- Footer -->
    <!-- <template #footer>
      <Footer />
    </template> -->
  </VerticalNavLayout>
</template>

<style scoped>
.navbar-card {
  border-bottom: thin solid rgba(var(--v-border-color), var(--v-border-opacity));
}
</style>

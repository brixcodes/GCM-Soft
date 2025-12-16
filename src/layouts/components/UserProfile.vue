<script setup lang="ts">
import avatar1 from '@images/avatars/avatar-1.png'
</script>

<template>
  <VBadge dot location="bottom right" offset-x="3" offset-y="3" color="success" bordered>
    <VAvatar class="cursor-pointer" color="primary" variant="tonal">
      <VImg :src="avatar1" />

      <!-- SECTION Menu -->
      <VMenu activator="parent" width="230" location="bottom end" offset="14px">
        <VList>
          <!-- 👉 User Avatar & Name -->
          <VListItem>
            <template #prepend>
              <VListItemAction start>
                <VBadge dot location="bottom right" offset-x="3" offset-y="3" color="success">
                  <VAvatar color="primary" variant="tonal">
                    <VImg :src="avatar1" />
                  </VAvatar>
                </VBadge>
              </VListItemAction>
            </template>

            <VListItemTitle class="font-weight-semibold">
              John Doe
            </VListItemTitle>
            <VListItemSubtitle>Admin</VListItemSubtitle>
          </VListItem>
          <VDivider class="my-2" />

          <!-- 👉 Profile -->
          <VListItem link>
            <template #prepend>
              <VIcon class="me-2" icon="ri-dashboard-line" size="22" />
            </template>

            <VListItemTitle>Dashboard</VListItemTitle>
          </VListItem>

          <!-- 👉 Profile -->
          <VListItem link to="/consultations">
            <template #prepend>
              <VIcon class="me-2" icon="ri-service-line" size="22" />
            </template>

            <VListItemTitle>Consultations</VListItemTitle>
          </VListItem>

          <!-- 👉 Settings -->
          <VListItem link to="/ventes">
            <template #prepend>
              <VIcon class="me-2" icon="ri-hand-coin-line" size="22" />
            </template>

            <VListItemTitle>Ventes</VListItemTitle>
          </VListItem>

          <!-- 👉 Pricing -->
          <VListItem link to="/recettes">
            <template #prepend>
              <VIcon class="me-2" icon="ri-cash-fill" size="22" />
            </template>

            <VListItemTitle>Recettes</VListItemTitle>
          </VListItem>

          <!-- Divider -->
          <VDivider class="my-2" />

          <!-- 👉 Logout -->
          <VListItem to="/login">
            <template #prepend>
              <VIcon class="me-2" icon="ri-logout-box-r-line" color="error " size="22" />
            </template>

            <VListItemTitle class="text-error">Déconnexion</VListItemTitle>
          </VListItem>
        </VList>
      </VMenu>
      <!-- !SECTION -->
    </VAvatar>
  </VBadge>
</template>

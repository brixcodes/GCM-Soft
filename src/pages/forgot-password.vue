<script setup lang="ts">
import { ref, computed } from 'vue'
import { useTheme } from 'vuetify'
import AuthProvider from '@/views/pages/authentication/AuthProvider.vue'

import logo from '@images/logo.svg?raw'

// Formulaire
const form = ref({
  email: ''
})

// Thème Vuetify
const vuetifyTheme = useTheme()


// Affichage du mot de passe
const isPasswordVisible = ref(false)
</script>

<template>
  <div class="auth-wrapper d-flex align-center justify-center pa-4">
    <VCard class="auth-card pa-4 pt-7" max-width="430">
      <VCardItem class="justify-center">
        <RouterLink to="/" class="d-flex align-center gap-3">
          <!-- logo -->
          <!-- <div class="d-flex" v-html="logo" /> -->
          <h2 class="font-weight-medium text-2xl text-uppercase">
            GCM Soft
          </h2>
        </RouterLink>
      </VCardItem>

      <VCardText class="pt-2 text-center">
        <p class="mb-0">
          Mot de passe oublié ? Entrez votre email pour recevoir un lien de réinitialisation
        </p>
      </VCardText>

      <VCardText>
        <VForm @submit.prevent="() => { }">
          <VRow>
            <!-- login -->
            <VCol cols="12">
              <VTextField v-model="form.email" label="Email" type="email" prepend-inner-icon="ri-mail-line"
                variant="outlined" density="comfortable" :rules="[
                  v => !!v || 'L\'email est requis',
                  v => /.+@.+\..+/.test(v) || 'Email invalide'
                ]" required clearable autocomplete="off" />
            </VCol>

            <VCol cols="12">
              <VBtn block type="submit" color="primary">
                Réinitialiser 
              </VBtn>
            </VCol>
            
            <!-- Back to login -->
            <VCol cols="12" class="text-center">
              <RouterLink class="text-primary text-decoration-none" to="/login">
                <VIcon icon="ri-arrow-left-line" class="me-1" />
                Retour à la connexion
              </RouterLink>
            </VCol>
          </VRow>
        </VForm>
      </VCardText>
    </VCard>
  </div>
</template>

<style lang="scss">
@use "@core/scss/template/pages/page-auth";
</style>

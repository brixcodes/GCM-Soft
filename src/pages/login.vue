<script setup lang="ts">
import { ref, computed } from 'vue'
import { useTheme } from 'vuetify'
import AuthProvider from '@/views/pages/authentication/AuthProvider.vue'

import logo from '@images/logo.svg?raw'

// Formulaire
const form = ref({
  login: '',
  password: '',
  remember: false,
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
          Accéder à votre espace de gestion en un clic.
        </p>
      </VCardText>

      <VCardText>
        <VForm @submit.prevent="() => { }">
          <VRow>
            <!-- login -->
            <VCol cols="12">
              <VTextField v-model="form.login" label="Identifiant" placeholder="Entrez votre login" type="text"
                prepend-inner-icon="ri-user-line" clearable autocomplete="off" 
                :rules="[v => !!v || 'L\'identifiant est requis', v => (v && v.length >= 5) || 'Renseignez au moins 05 caractères']"/>
            </VCol>

            <!-- password -->
            <VCol cols="12">
              <VTextField v-model="form.password" label="Mot de passe" placeholder="············"
                :type="isPasswordVisible ? 'text' : 'password'" autocomplete="off"
                prepend-inner-icon="ri-lock-line"
                :append-inner-icon="isPasswordVisible ? 'ri-eye-off-line' : 'ri-eye-line'"
                @click:append-inner="isPasswordVisible = !isPasswordVisible" clearable 
                :rules="[v => !!v || 'Le mot de passe est requis', v => (v && v.length >= 6) || 'Renseignez au moins 06 caractères']"
                required/>

              <!-- remember me + forgot -->
              <div class="d-flex align-center justify-space-between flex-wrap my-6">
                <VCheckbox v-model="form.remember" label="Se souvenir de moi" />

                <RouterLink class="text-primary text-decoration-none" to="/forgot-password">
                  Mot de passe oublié ?
                </RouterLink>
              </div>

              <!-- login button -->
              <VBtn block type="submit" color="primary">
                Connexion
              </VBtn>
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

<script lang="ts" setup>
import { VerticalNavLink, VerticalNavSectionTitle } from '@layouts/components';
</script>

<template>
  <!-- 👉 Dashboard -->
  <VerticalNavLink :item="{
    title: 'Dashboard',
    icon: 'ri-dashboard-line',
    to: '/dashboard',
  }" />



  <VerticalNavLink :item="{
    title: 'Consultations',
    icon: 'ri-service-line',
    to: '/consultations',
  }" />

  <VerticalNavLink :item="{
    title: 'Ventes',
    icon: 'ri-hand-coin-line',
    to: '/ventes',
  }" />

  <VerticalNavLink :item="{
    title: 'Recettes',
    icon: 'ri-cash-line',
    to: '/recettes',
  }" />

  <!-- ======================================================================== -->
  <!-- PARAMÈTRES -->
  <!-- ======================================================================== -->
  <VerticalNavSectionTitle :item="{
    heading: 'Déconnexion',
  }" />

  <VerticalNavLink :item="{
    title: 'Déconnexion',
    icon: 'ri-logout-box-line',
    to: '/account-settings',
  }" />
</template>

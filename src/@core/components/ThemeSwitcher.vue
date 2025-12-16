<script setup lang="ts">
  import type { ThemeSwitcherTheme } from '@layouts/types';
  import { useTheme } from 'vuetify';
  
  const props = defineProps<{
    themes: ThemeSwitcherTheme[]
  }>()
  
  const { name: themeName, global: globalTheme } = useTheme()
  const { state: currentThemeName, next: getNextThemeName, index: currentThemeIndex } = useCycleList(props.themes.map(t => t.name), { initialValue: themeName })
  
  const changeTheme = () => {
    const newTheme = getNextThemeName()
    globalTheme.name.value = newTheme
  
    // Sauvegarder le thème dans localStorage
    if (typeof window !== 'undefined') {
      localStorage.setItem('vuetify-theme', newTheme)
    }
  }
  
  // Update icon if theme is changed from other sources
  watch(() => globalTheme.name.value, val => {
    currentThemeName.value = val
  
    // Sauvegarder le thème si il change depuis une autre source
    if (typeof window !== 'undefined') {
      localStorage.setItem('vuetify-theme', val)
    }
  })
  </script>
  
  <template>
    <IconBtn @click="changeTheme">
      <VIcon :icon="props.themes[currentThemeIndex].icon" />
      <VTooltip activator="parent" open-delay="1000" scroll-strategy="close">
        <span class="text-capitalize">{{ currentThemeName }}</span>
      </VTooltip>
    </IconBtn>
  </template>
  
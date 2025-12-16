import type { App } from 'vue'

import { createVuetify } from 'vuetify'
import { VBtn } from 'vuetify/components/VBtn'
import defaults from './defaults'
import { icons } from './icons'
import { themes } from './theme'

// Styles

import '@core/scss/template/libs/vuetify/index.scss'
import 'vuetify-sonner/style.css'
import 'vuetify/styles'

export default function (app: App) {
  // Fonction pour détecter le thème du navigateur
  const getSystemTheme = (): 'light' | 'dark' => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
    }
    return 'light'
  }

  // Récupérer le thème sauvegardé ou utiliser le thème du navigateur
  const getInitialTheme = (): string => {
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('vuetify-theme')
      if (savedTheme && (savedTheme === 'light' || savedTheme === 'dark')) {
        return savedTheme
      }
    }
    return getSystemTheme()
  }

  const initialTheme = getInitialTheme()

  const vuetify = createVuetify({
    aliases: {
      IconBtn: VBtn,
    },
    defaults,
    icons,
    theme: {
      defaultTheme: initialTheme,
      themes,
    },
  })

  app.use(vuetify)
}

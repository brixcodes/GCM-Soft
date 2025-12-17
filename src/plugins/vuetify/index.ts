import type { App } from 'vue'

import { createVuetify } from 'vuetify'
import { VBtn } from 'vuetify/components/VBtn'
import defaults from './defaults'
import { icons } from './icons'
import { themes } from './theme'

// Styles

import '@core/scss/template/libs/vuetify/index.scss'
// `vuetify-sonner` styles are optional. Import dynamically via CommonJS require
// to avoid Vite/Rollup failing the build when the package is not installed.
// To enable Sonner styles, install the package: `pnpm add vuetify-sonner`
try {
  // Use createRequire to be safe in ESM context
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const { createRequire } = await import('module')
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const require = createRequire(import.meta.url)
  try { require('vuetify-sonner/style.css') } catch (e) { /* ignore if not installed */ }
} catch (err) {
  // In environments where dynamic import is restricted, skip optional styles
}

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

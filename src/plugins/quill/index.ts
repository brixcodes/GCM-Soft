import type { App } from 'vue'
import { QuillEditor } from '@vueup/vue-quill'
import '@vueup/vue-quill/dist/vue-quill.snow.css'

export default function (app: App) {
  // Enregistrer le composant globalement
  app.component('QuillEditor', QuillEditor)
}


import DefaultTheme from 'vitepress/theme'
import { inBrowser } from 'vitepress'
import { setupPreviews } from './preview-client.js'
import Playground from './components/Playground.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('Playground', Playground)
    if (inBrowser) setupPreviews()
  }
}

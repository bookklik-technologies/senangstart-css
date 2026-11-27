import DefaultTheme from 'vitepress/theme'
import { inBrowser } from 'vitepress'
import { setupPreviews } from './preview-client.js'
import './custom.css'

export default {
  extends: DefaultTheme,
  enhanceApp() {
    if (inBrowser) setupPreviews()
  }
}

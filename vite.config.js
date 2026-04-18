import { defineConfig } from 'vite'
import nunjucks from 'nunjucks'
import fs from 'fs'

export default defineConfig({
  base: './',   // important for images

  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: 'index.html',
        about: 'about.html',
        contact: 'contact.html'
      }
    }
  },

  plugins: [
    {
      name: 'nunjucks-render',
      buildStart() {
        nunjucks.configure('src/templates', { autoescape: true })

        fs.writeFileSync('index.html', nunjucks.render('index.njk'))
        fs.writeFileSync('about.html', nunjucks.render('about.njk'))
        fs.writeFileSync('contact.html', nunjucks.render('contact.njk'))

        console.log('Pages rendered!')
      }
    }
  ]
})
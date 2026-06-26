// Optional Node/Express server for serving the production build.
//
// During development you don't need this — just run `npm run dev`.
// For production:  npm run build   then   npm run serve
//
// It serves the built site from /dist, exposes a small JSON API, and falls
// back to index.html so deep links like /recipe/lemon-tart work on refresh.

import express from 'express'
import { readFile, readdir } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = join(__dirname, '..')
const distDir = join(root, 'dist')

const app = express()
const PORT = process.env.PORT || 3000

// --- Small API: list all recipes (reads the single JSON file) ---
app.get('/api/recipes', async (req, res) => {
  try {
    const recipes = JSON.parse(
      await readFile(join(distDir, 'recipes.json'), 'utf-8'),
    )
    res.json(recipes)
  } catch (err) {
    res.status(500).json({ error: 'Could not read recipes.', detail: err.message })
  }
})

// --- Static files from the build ---
app.use(express.static(distDir))

// --- SPA fallback for client-side routes ---
app.get('*', (req, res) => {
  res.sendFile(join(distDir, 'index.html'))
})

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Lucy's Recipes is running at http://0.0.0.0:${PORT}`)
  readdir(distDir).catch(() => {
    console.warn('\n⚠  No /dist folder found. Run `npm run build` first.\n')
  })
})

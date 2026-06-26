// Loads recipe data from a single JSON file: public/recipes.json
//
// That file is an array of recipes, each shaped like:
//   { "id", "title", "category": "dinner" | "dessert" | "snacks",
//     "titleJa"?: "..." }
// The image and markdown filenames are derived from the id:
//   image          -> /images/<id>.jpg
//   markdown (en)  -> /recipes/<id>.md
//   markdown (ja)  -> /recipes-jp/<id>-jp.md
// (You can still override image/markdown by adding an "image"/"markdown" field.)
//
// To add a recipe: add an entry to recipes.json, then drop in <id>.jpg
// and <id>.md (plus <id>-jp.md for the Japanese version).

const base = import.meta.env.BASE_URL // respects Vite `base`, defaults to "/"

// Fill in the conventional filenames from the id.
function withFiles(recipe) {
  return {
    ...recipe,
    image: recipe.image ?? `${recipe.id}.jpg`,
    markdown: recipe.markdown ?? `${recipe.id}.md`,
  }
}

export async function getAllRecipes() {
  const res = await fetch(`${base}recipes.json`)
  if (!res.ok) throw new Error('Could not load the recipe list.')
  const recipes = await res.json()
  return recipes.map(withFiles)
}

export async function getRecipesByCategory(category) {
  const all = await getAllRecipes()
  return all.filter((r) => r.category === category)
}

export async function getRecipe(id) {
  const all = await getAllRecipes()
  const recipe = all.find((r) => r.id === id)
  if (!recipe) throw new Error(`Could not find recipe "${id}".`)
  return recipe
}

// Fetch a text file from /public, or null if it isn't really there.
async function fetchText(path) {
  let res
  try {
    res = await fetch(`${base}${path}`)
  } catch {
    return null
  }
  if (!res.ok) return null

  // A missing static file can fall through to the SPA's index.html (HTTP 200).
  // Treat that — or any HTML response — as "no file".
  const contentType = res.headers.get('content-type') || ''
  if (contentType.includes('text/html')) return null

  const text = await res.text()
  if (text.trim().startsWith('<!doctype html') || text.trim().startsWith('<html')) {
    return null
  }
  return text.trim() ? text : null
}

// Loads the recipe body markdown for the active language.
// Japanese lives in /recipes-jp/<id>-jp.md; English in /recipes/<id>.md.
// Falls back to English when a Japanese file isn't there yet.
// Returns null if no markdown exists at all.
export async function getRecipeMarkdown(recipe, lang = 'en') {
  if (lang === 'ja') {
    const ja = await fetchText(`recipes-jp/${recipe.id}-jp.md`)
    if (ja) return ja
  }
  return fetchText(`recipes/${recipe.markdown}`)
}

export function imageUrl(image) {
  return `${base}images/${image}`
}

// Loads recipe data from a single JSON file: public/recipes.json
//
// That file is an array of recipes, each shaped like:
//   { "id", "title", "category": "dinner" | "dessert" }
// The image and markdown filenames are derived from the id:
//   image    -> /images/<id>.jpg
//   markdown -> /recipes/<id>.md
// (You can still override either by adding an "image" / "markdown" field.)
//
// To add a recipe: add an entry to recipes.json, then drop in <id>.jpg
// and <id>.md.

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

export const MISSING_RECIPE_TEXT = 'The recipe for this meal is not yet available.'

export async function getRecipeMarkdown(markdownFile) {
  if (!markdownFile) return MISSING_RECIPE_TEXT

  let res
  try {
    res = await fetch(`${base}recipes/${markdownFile}`)
  } catch {
    return MISSING_RECIPE_TEXT
  }

  if (!res.ok) return MISSING_RECIPE_TEXT

  // A missing static file can fall through to the SPA's index.html (HTTP 200).
  // Treat that — or any HTML response — as "no recipe file".
  const contentType = res.headers.get('content-type') || ''
  if (contentType.includes('text/html')) return MISSING_RECIPE_TEXT

  const text = await res.text()
  if (text.trim().startsWith('<!doctype html') || text.trim().startsWith('<html')) {
    return MISSING_RECIPE_TEXT
  }

  return text.trim() ? text : MISSING_RECIPE_TEXT
}

export function imageUrl(image) {
  return `${base}images/${image}`
}

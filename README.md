# Lucy's Recipes

A website to keep track of the recipes made by Lucy. Built with **React** (Vite)
and an optional **Node/Express** server. Works on desktop, iPad, and iPhone.

## Pages

- **Home** (`/`) — short description + buttons to the Dinner and Dessert menus.
- **Dinner** (`/dinner`) — scroll through dinner photos, each with a title and a link.
- **Dessert** (`/dessert`) — scroll through dessert photos, each with a title and a link.
- **Recipe** (`/recipe/:id`) — food image on the left; title + markdown
  (ingredients & instructions) on the right.

---

## Prerequisites — install Node.js

This project needs **Node.js** (which includes `npm`). It isn't installed yet.

1. Download the **LTS** installer from <https://nodejs.org/> and run it
   (accept the defaults — keep "Add to PATH" checked).
2. **Close and reopen** your terminal so it picks up Node.
3. Verify:

   ```powershell
   node --version
   npm --version
   ```

   > Prefer a package manager? `winget install OpenJS.NodeJS.LTS`

---

## Run it

```powershell
# from the project folder: c:\Users\lucys\Documents\recipes
npm install      # one time — downloads dependencies
npm run dev      # starts the dev server and opens the browser
```

The site runs at <http://localhost:5173>.

### Production build (optional)

```powershell
npm run build    # creates the optimized site in /dist
npm run serve    # serves /dist with the Node/Express server on http://localhost:3000
```

---

## How recipes are stored

All recipe details live in one file, plus a markdown file and image per recipe:

```
public/
  recipes.json            <- one file listing every recipe's details
  recipes/
    <id>.md               <- ingredients & instructions (markdown)
  images/
    <id>.jpg              <- the food photo
```

`recipes.json` is an array of recipes, each shaped like:

```json
{
  "id": "lemon-tart",
  "title": "Lemon Tart",
  "category": "dessert"
}
```

The image and markdown filenames are derived from the `id`, so an `id` of
`lemon-tart` automatically uses `images/lemon-tart.jpg` and
`recipes/lemon-tart.md`. (You can override either by adding an `"image"` or
`"markdown"` field, e.g. for a `.png` photo.)

`category` must be either `"dinner"` or `"dessert"`.

### Add a new recipe

1. Add the photo to `public/images/` named after the id (e.g. `apple-pie.jpg`).
2. Add an entry to the array in `public/recipes.json` (see the shape above).
3. Create `public/recipes/apple-pie.md` with the ingredients and steps.

That's it — it appears automatically on the matching menu.

---

## Project layout

```
recipes/
  index.html              Vite entry
  vite.config.js
  server/index.js         Optional Node/Express production server + /api/recipes
  src/
    main.jsx, App.jsx      App + routing
    index.css              Styles (responsive)
    lib/recipes.js         Loads recipe data
    components/            Header, RecipeCard, MenuPage
    pages/                 Home, Dinner, Dessert, Recipe, NotFound
  public/
    recipes.json           All recipe details (one file)
    images/                Food images
    recipes/               *.md (ingredients & instructions)
```

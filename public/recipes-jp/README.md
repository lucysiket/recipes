# Japanese recipes

Japanese versions of the recipe instructions live here.

Naming convention: for a recipe with id `cinnamon-rolls`, the Japanese
markdown file is **`cinnamon-rolls-jp.md`** (i.e. `<id>-jp.md`).

The site loads this file when the language toggle is set to 日本語. If a
`<id>-jp.md` file doesn't exist yet, it falls back to the English version in
`../recipes/<id>.md`.

The Japanese recipe **title** is separate — add a `"titleJa"` field to the
recipe's entry in `../recipes.json`, e.g.

```json
{ "id": "cinnamon-rolls", "title": "Cinnamon Rolls", "category": "dessert", "titleJa": "シナモンロール" }
```

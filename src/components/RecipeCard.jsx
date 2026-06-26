import { Link } from 'react-router-dom'
import { imageUrl } from '../lib/recipes.js'
import { useLang, localizedTitle } from '../lib/i18n.jsx'

export default function RecipeCard({ recipe }) {
  const { lang, t } = useLang()
  const title = localizedTitle(recipe, lang)
  return (
    <Link to={`/recipe/${recipe.id}`} className="recipe-card">
      <div className="recipe-card-image">
        <img src={imageUrl(recipe.image)} alt={title} loading="lazy" />
      </div>
      <div className="recipe-card-body">
        <h2 className="recipe-card-title">{title}</h2>
        <span className="recipe-card-link">{t.viewRecipe}</span>
      </div>
    </Link>
  )
}

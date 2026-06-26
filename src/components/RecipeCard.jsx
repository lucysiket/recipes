import { Link } from 'react-router-dom'
import { imageUrl } from '../lib/recipes.js'

export default function RecipeCard({ recipe }) {
  return (
    <Link to={`/recipe/${recipe.id}`} className="recipe-card">
      <div className="recipe-card-image">
        <img src={imageUrl(recipe.image)} alt={recipe.title} loading="lazy" />
      </div>
      <div className="recipe-card-body">
        <h2 className="recipe-card-title">{recipe.title}</h2>
        <span className="recipe-card-link">View recipe</span>
      </div>
    </Link>
  )
}

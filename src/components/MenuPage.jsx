import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Header from './Header.jsx'
import RecipeCard from './RecipeCard.jsx'
import { getRecipesByCategory } from '../lib/recipes.js'
import { useLang } from '../lib/i18n.jsx'

const base = import.meta.env.BASE_URL

// Shared gallery used by the Dinner, Dessert and Snacks pages.
export default function MenuPage({ category, title, subtitle }) {
  const { t } = useLang()
  const [recipes, setRecipes] = useState([])
  const [status, setStatus] = useState('loading') // loading | ready | error
  const [error, setError] = useState(null)

  useEffect(() => {
    let active = true
    setStatus('loading')
    getRecipesByCategory(category)
      .then((data) => {
        if (!active) return
        setRecipes(data)
        setStatus('ready')
      })
      .catch((err) => {
        if (!active) return
        setError(err.message)
        setStatus('error')
      })
    return () => {
      active = false
    }
  }, [category])

  return (
    <div className="page">
      <Header subtitle={subtitle} />

      <p className="breadcrumb">
        <Link to="/">{t.breadcrumbRoot}</Link>
        <span className="sep">/</span>
        {t.categoryLabel[category] ?? category}
      </p>

      <nav className="back-nav">
        <Link to="/" className="back-link">{t.home}</Link>
      </nav>

      <div className="page-heading-row">
        <img
          className="page-heading-icon"
          src={`${base}icons/${category}.png`}
          alt=""
        />
        <h1 className="page-heading">{t.menuTitle[category] ?? title}</h1>
      </div>
      <hr className="page-heading-rule" />

      {status === 'loading' && <p className="status">{t.loadingList}</p>}
      {status === 'error' && <p className="status status-error">{error}</p>}
      {status === 'ready' && recipes.length === 0 && (
        <p className="status">{t.empty}</p>
      )}

      {status === 'ready' && recipes.length > 0 && (
        <div className="recipe-gallery">
          {recipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      )}
    </div>
  )
}

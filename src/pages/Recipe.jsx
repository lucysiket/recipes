import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import Header from '../components/Header.jsx'
import { getRecipe, getRecipeMarkdown, imageUrl } from '../lib/recipes.js'

// Render markdown headings inside the body as small uppercase sub-labels
// (e.g. "Cake" / "Frosting"), so the section titles stay the visual h3.
const SubHead = ({ children }) => <p className="recipe-subhead">{children}</p>
const bodyComponents = { h1: SubHead, h2: SubHead, h3: SubHead, h4: SubHead }

// Split the markdown into an intro plus Ingredients / Method sections.
// If it has no such headings (e.g. a short note), everything is the "body".
function parseRecipeBody(md) {
  const lines = md.split('\n')
  const sections = []
  let current = { title: null, lines: [] } // title === null -> intro

  for (const line of lines) {
    if (/^#\s+/.test(line)) continue // drop a leading H1 (title comes from JSON)
    const h2 = line.match(/^##\s+(.*)/)
    if (h2) {
      sections.push(current)
      current = { title: h2[1].trim(), lines: [] }
    } else {
      current.lines.push(line)
    }
  }
  sections.push(current)

  const text = (s) => (s ? s.lines.join('\n').trim() : '')
  const intro = text(sections.find((s) => s.title === null))
  const ingredients = text(
    sections.find((s) => /ingredient/i.test(s.title || '')),
  )
  const method = sections
    .filter((s) => /method|instruction|direction|step/i.test(s.title || ''))
    .map(text)
    .join('\n\n')

  const structured = Boolean(ingredients || method)
  return { intro, ingredients, method, structured }
}

export default function Recipe() {
  const { id } = useParams()
  const [recipe, setRecipe] = useState(null)
  const [body, setBody] = useState(null)
  const [status, setStatus] = useState('loading') // loading | ready | error
  const [error, setError] = useState(null)

  useEffect(() => {
    let active = true
    setStatus('loading')
    getRecipe(id)
      .then(async (data) => {
        const md = await getRecipeMarkdown(data.markdown)
        if (!active) return
        setRecipe(data)
        setBody(parseRecipeBody(md))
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
  }, [id])

  const backTo = recipe ? `/${recipe.category}` : '/'

  return (
    <div className="page recipe-page">
      <Header />

      {recipe && (
        <p className="breadcrumb">
          <Link to="/">recipes</Link>
          <span className="sep">/</span>
          <Link to={backTo}>{recipe.category}</Link>
          <span className="sep">/</span>
          {recipe.id}
        </p>
      )}

      <nav className="back-nav">
        <Link to={backTo} className="back-link">
          {recipe ? recipe.category + 's' : 'Back'}
        </Link>
      </nav>

      {status === 'loading' && <p className="status">Loading recipe</p>}
      {status === 'error' && <p className="status status-error">{error}</p>}

      {status === 'ready' && recipe && body && (
        <article className="recipe-layout">
          <aside className="recipe-photo-panel">
            <div className="recipe-photo-frame">
              <img src={imageUrl(recipe.image)} alt={recipe.title} />
            </div>
            {(recipe.time || recipe.serves) && (
              <p className="recipe-meta">
                {recipe.time}
                {recipe.time && recipe.serves && <span className="dot">·</span>}
                {recipe.serves && `Serves ${recipe.serves}`}
              </p>
            )}
          </aside>

          <div className="recipe-content">
            <span className="recipe-tag">{recipe.category}</span>
            <h1 className="recipe-title">{recipe.title}</h1>

            {body.intro && (
              <div className="recipe-intro">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {body.intro}
                </ReactMarkdown>
              </div>
            )}

            {body.structured && (
              <div className="recipe-body">
                {body.ingredients && (
                  <section className="recipe-ingredients">
                    <h3 className="recipe-section-title">Ingredients</h3>
                    <div className="recipe-markdown">
                      <ReactMarkdown
                        remarkPlugins={[remarkGfm]}
                        components={bodyComponents}
                      >
                        {body.ingredients}
                      </ReactMarkdown>
                    </div>
                  </section>
                )}
                {body.method && (
                  <section className="recipe-method">
                    <h3 className="recipe-section-title">Method</h3>
                    <div className="recipe-markdown">
                      <ReactMarkdown
                        remarkPlugins={[remarkGfm]}
                        components={bodyComponents}
                      >
                        {body.method}
                      </ReactMarkdown>
                    </div>
                  </section>
                )}
              </div>
            )}
          </div>
        </article>
      )}
    </div>
  )
}

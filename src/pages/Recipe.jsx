import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import Header from '../components/Header.jsx'
import { getRecipe, getRecipeMarkdown, imageUrl } from '../lib/recipes.js'
import { useLang, localizedTitle } from '../lib/i18n.jsx'

// Render markdown headings inside a section as small uppercase sub-labels
// (e.g. "Cake" / "Frosting"), so the section titles stay the visual h3.
const SubHead = ({ children }) => <p className="recipe-subhead">{children}</p>
const bodyComponents = { h1: SubHead, h2: SubHead, h3: SubHead, h4: SubHead }

// Split the markdown into an intro plus Ingredients / Method sections.
// `full` is the whole body (minus a leading H1) — used when there are no
// recognised English sections (short notes, or Japanese recipes).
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
  const full = md.replace(/^#\s+.*$/m, '').trim()
  return { intro, ingredients, method, structured, full }
}

export default function Recipe() {
  const { id } = useParams()
  const { lang, t } = useLang()
  const [recipe, setRecipe] = useState(null)
  const [markdown, setMarkdown] = useState(null) // string | null (not available)
  const [status, setStatus] = useState('loading') // loading | ready | error
  const [error, setError] = useState(null)

  useEffect(() => {
    let active = true
    setStatus('loading')
    getRecipe(id)
      .then(async (data) => {
        const md = await getRecipeMarkdown(data, lang)
        if (!active) return
        setRecipe(data)
        setMarkdown(md)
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
  }, [id, lang])

  const backTo = recipe ? `/${recipe.category}` : '/'
  const body = markdown != null ? parseRecipeBody(markdown) : null

  return (
    <div className="page recipe-page">
      <Header />

      {recipe && (
        <p className="breadcrumb">
          <Link to="/">{t.breadcrumbRoot}</Link>
          <span className="sep">/</span>
          <Link to={backTo}>{t.categoryLabel[recipe.category] ?? recipe.category}</Link>
          <span className="sep">/</span>
          {recipe.id}
        </p>
      )}

      <nav className="back-nav">
        <Link to={backTo} className="back-link">
          {recipe ? t.categoryLabel[recipe.category] ?? recipe.category : t.home}
        </Link>
      </nav>

      {status === 'loading' && <p className="status">{t.loadingRecipe}</p>}
      {status === 'error' && <p className="status status-error">{error}</p>}

      {status === 'ready' && recipe && (
        <article className="recipe-layout">
          <aside className="recipe-photo-panel">
            <div className="recipe-photo-frame">
              <img src={imageUrl(recipe.image)} alt={localizedTitle(recipe, lang)} />
            </div>
            {(recipe.time || recipe.serves) && (
              <p className="recipe-meta">
                {recipe.time}
                {recipe.time && recipe.serves && <span className="dot">·</span>}
                {recipe.serves && t.serves(recipe.serves)}
              </p>
            )}
          </aside>

          <div className="recipe-content">
            <span className="recipe-tag">
              {t.categoryLabel[recipe.category] ?? recipe.category}
            </span>
            <h1 className="recipe-title">{localizedTitle(recipe, lang)}</h1>

            {/* No markdown for this language yet */}
            {body == null && <div className="recipe-intro">{t.missingRecipe}</div>}

            {/* English recipes with Ingredients / Method sections */}
            {body?.structured && (
              <>
                {body.intro && (
                  <div className="recipe-intro">
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
                      {body.intro}
                    </ReactMarkdown>
                  </div>
                )}
                <div className="recipe-body">
                  {body.ingredients && (
                    <section className="recipe-ingredients">
                      <h3 className="recipe-section-title">{t.ingredients}</h3>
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
                      <h3 className="recipe-section-title">{t.method}</h3>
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
              </>
            )}

            {/* Notes / Japanese recipes: render the whole body as one block */}
            {body && !body.structured && (
              <div className="recipe-markdown recipe-body-single">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {body.full}
                </ReactMarkdown>
              </div>
            )}
          </div>
        </article>
      )}
    </div>
  )
}

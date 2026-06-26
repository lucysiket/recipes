import { useLang } from '../lib/i18n.jsx'

// Top-right EN / 日本語 toggle, shown on every page.
export default function LanguageToggle() {
  const { lang, setLang } = useLang()

  return (
    <button
      type="button"
      className="lang-toggle"
      onClick={() => setLang(lang === 'en' ? 'ja' : 'en')}
      aria-label="Toggle language between English and Japanese"
    >
      <span className={`lang-option ${lang === 'en' ? 'is-active' : ''}`}>EN</span>
      <span className="lang-divider" aria-hidden="true">|</span>
      <span className={`lang-option ${lang === 'ja' ? 'is-active' : ''}`}>日本語</span>
    </button>
  )
}

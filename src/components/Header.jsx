import { Link } from 'react-router-dom'
import { useLang } from '../lib/i18n.jsx'

const base = import.meta.env.BASE_URL

export default function Header({ subtitle }) {
  const { t } = useLang()
  return (
    <header className="site-header">
      <Link to="/" className="site-title">
        <img className="site-avatar" src={`${base}icons/lucy.png`} alt="Lucy" />
        {t.siteTitle}
      </Link>
      {subtitle && <p className="site-subtitle">{subtitle}</p>}
    </header>
  )
}

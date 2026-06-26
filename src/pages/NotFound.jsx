import { Link } from 'react-router-dom'
import Header from '../components/Header.jsx'
import { useLang } from '../lib/i18n.jsx'

export default function NotFound() {
  const { t } = useLang()
  return (
    <div className="page">
      <Header />
      <h1 className="page-heading">{t.notFoundTitle}</h1>
      <p className="status">{t.notFoundBody}</p>
      <nav className="back-nav">
        <Link to="/" className="back-link">{t.home}</Link>
      </nav>
    </div>
  )
}

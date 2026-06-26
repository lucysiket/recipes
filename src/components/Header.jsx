import { Link } from 'react-router-dom'

const base = import.meta.env.BASE_URL

export default function Header({ subtitle }) {
  return (
    <header className="site-header">
      <Link to="/" className="site-title">
        <span className="site-avatar-wrap">
          <img className="site-avatar" src={`${base}icons/lucy.png`} alt="Lucy" />
        </span>
        Lucy's Recipes
      </Link>
      {subtitle && <p className="site-subtitle">{subtitle}</p>}
    </header>
  )
}

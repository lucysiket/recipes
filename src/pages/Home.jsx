import { Link } from 'react-router-dom'
import Header from '../components/Header.jsx'
import RecipeCarousel from '../components/RecipeCarousel.jsx'
import { useLang } from '../lib/i18n.jsx'

const base = import.meta.env.BASE_URL

export default function Home() {
  const { t } = useLang()
  return (
    <div className="page home">
      <Header />

      <section className="home-intro">
        <p className="home-description">{t.homeDescription}</p>
      </section>

      <section className="home-buttons">
        <Link to="/dinner" className="menu-button menu-button-dinner">
          <img
            className="menu-button-icon"
            src={`${base}icons/dinner.png`}
            alt=""
          />
          <span className="menu-button-label">{t.categoryLabel.dinner}</span>
        </Link>
        <Link to="/dessert" className="menu-button menu-button-dessert">
          <img
            className="menu-button-icon"
            src={`${base}icons/dessert.png`}
            alt=""
          />
          <span className="menu-button-label">{t.categoryLabel.dessert}</span>
        </Link>
        <Link to="/snacks" className="menu-button menu-button-snacks">
          <img
            className="menu-button-icon"
            src={`${base}icons/snacks.png`}
            alt=""
          />
          <span className="menu-button-label">{t.categoryLabel.snacks}</span>
        </Link>
      </section>

      <div className="home-divider" role="separator">
        <span className="home-divider-line" />
        <img
          className="home-divider-icon"
          src={`${base}icons/flower.png`}
          alt=""
        />
        <span className="home-divider-line" />
      </div>

      <RecipeCarousel />
    </div>
  )
}

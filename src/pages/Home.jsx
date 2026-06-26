import { Link } from 'react-router-dom'
import Header from '../components/Header.jsx'
import RecipeCarousel from '../components/RecipeCarousel.jsx'

const base = import.meta.env.BASE_URL

export default function Home() {
  return (
    <div className="page home">
      <Header />

      <section className="home-intro">
        <p className="home-description">
          Explore the meals made by Lucy!
        </p>
      </section>

      <section className="home-buttons">
        <Link to="/dinner" className="menu-button menu-button-dinner">
          <img
            className="menu-button-icon"
            src={`${base}icons/dinner.png`}
            alt=""
          />
          <span className="menu-button-label">Dinner</span>
        </Link>
        <Link to="/dessert" className="menu-button menu-button-dessert">
          <img
            className="menu-button-icon"
            src={`${base}icons/dessert.png`}
            alt=""
          />
          <span className="menu-button-label">Dessert</span>
        </Link>
        <Link to="/snacks" className="menu-button menu-button-snacks">
          <img
            className="menu-button-icon"
            src={`${base}icons/snacks.png`}
            alt=""
          />
          <span className="menu-button-label">Snacks</span>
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

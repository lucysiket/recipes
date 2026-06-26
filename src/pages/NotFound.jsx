import { Link } from 'react-router-dom'
import Header from '../components/Header.jsx'

export default function NotFound() {
  return (
    <div className="page">
      <Header />
      <h1 className="page-heading">Page not found</h1>
      <p className="status">That recipe or page doesn't exist.</p>
      <nav className="back-nav">
        <Link to="/" className="back-link">Home</Link>
      </nav>
    </div>
  )
}

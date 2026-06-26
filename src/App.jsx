import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Dinner from './pages/Dinner.jsx'
import Dessert from './pages/Dessert.jsx'
import Snacks from './pages/Snacks.jsx'
import Recipe from './pages/Recipe.jsx'
import NotFound from './pages/NotFound.jsx'
import LanguageToggle from './components/LanguageToggle.jsx'

export default function App() {
  return (
    <>
      <LanguageToggle />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dinner" element={<Dinner />} />
        <Route path="/dessert" element={<Dessert />} />
        <Route path="/snacks" element={<Snacks />} />
        <Route path="/recipe/:id" element={<Recipe />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  )
}

import { useEffect, useState } from 'react'
import { getAllRecipes, imageUrl } from '../lib/recipes.js'

// A continuously scrolling strip of recipe photos.
// The list is rendered twice so the CSS animation can loop seamlessly.
export default function RecipeCarousel() {
  const [images, setImages] = useState([])

  useEffect(() => {
    let active = true
    getAllRecipes()
      .then((recipes) => {
        if (!active) return
        setImages(recipes.map((r) => imageUrl(r.image)))
      })
      .catch(() => {})
    return () => {
      active = false
    }
  }, [])

  if (images.length === 0) return null

  const loop = [...images, ...images]

  return (
    <div className="carousel" aria-hidden="true">
      <div className="carousel-track">
        {loop.map((src, i) => (
          <div className="carousel-item" key={i}>
            <img
              src={src}
              alt=""
              loading="lazy"
              onError={(e) => {
                // Hide any recipe that doesn't have a photo yet.
                e.currentTarget.parentElement.style.display = 'none'
              }}
            />
          </div>
        ))}
      </div>
    </div>
  )
}

import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

function CakeCard({ cake }) {
  return (
    <article className="cake-card">
      <Link
        className="cake-card__image-link"
        to={`/cake-studio?cake=${cake.id}`}
        aria-label={`Explore ${cake.name} in the Cake Studio`}
      >
        <img className="cake-card__image" src={cake.image} alt={cake.alt} loading="lazy" />
        <span className="cake-card__tag">{cake.category ?? cake.tag}</span>
        <span className="cake-card__arrow" aria-hidden="true">
          <ArrowUpRight size={18} strokeWidth={1.7} />
        </span>
      </Link>
      <div className="cake-card__details">
        <div>
          <h3>{cake.name}</h3>
          <p>{cake.description}</p>
        </div>
        <span className="cake-card__price">{cake.price}</span>
      </div>
    </article>
  )
}

export default CakeCard

import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link, useSearchParams } from 'react-router-dom'
import CakeCard from '../components/CakeCard.jsx'
import SiteFooter from '../components/SiteFooter.jsx'
import SiteHeader from '../components/SiteHeader.jsx'
import { featuredCakes } from '../data/home.js'

function CakeStudioPage() {
  const [searchParams] = useSearchParams()
  const cakeId = searchParams.get('cake')
  const selectedCake = featuredCakes.find((cake) => cake.id === cakeId) ?? featuredCakes[0]

  return (
    <>
      <div className="announcement-bar">
        <span>Handcrafted slowly. Loved endlessly.</span>
        <span className="announcement-bar__right">A little sweetness, made just for you <span aria-hidden="true">✳</span></span>
      </div>
      <SiteHeader />
      <main className="cake-studio-page">
        <div className="cake-studio-page__breadcrumb">
          <Link to="/"><ArrowLeft size={14} aria-hidden="true" /> Back to Sweet Crumbs</Link>
          <span aria-hidden="true">/</span>
          <span>Cake Studio</span>
        </div>
        <section className="cake-studio-feature" aria-labelledby="cake-studio-title">
          <div className="cake-studio-feature__image-wrap">
            <img className="cake-studio-feature__image" src={selectedCake.image} alt={selectedCake.alt} />
            <span className="cake-studio-feature__tag">{selectedCake.tag}</span>
          </div>
          <div className="cake-studio-feature__copy">
            <p className="eyebrow"><span className="eyebrow__line" /> A LITTLE INSPIRATION TO BEGIN</p>
            <h1 id="cake-studio-title">{selectedCake.name}</h1>
            <p className="cake-studio-feature__description">{selectedCake.description}</p>
            <p>
              Every celebration cake is finished by hand in our little bakery. This design is a starting point for your own special day.
            </p>
            <div className="cake-studio-feature__price">{selectedCake.price}</div>
            <div className="cake-studio-feature__note">
              <span aria-hidden="true">✳</span>
              Made to order, with your occasion in mind.
            </div>
            <Link className="button button--dark" to="/#celebrations">
              Plan a celebration <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <p className="cake-studio-feature__coming-soon">
              The full cake customizer is coming in the next build milestone.
            </p>
          </div>
        </section>

        <section className="cake-studio-collection" aria-labelledby="cake-studio-collection-title">
          <div>
            <p className="eyebrow">A FEW MORE STARTING POINTS</p>
            <h2 id="cake-studio-collection-title">Find your <em>kind of cake.</em></h2>
          </div>
          <div className="cake-grid">
            {featuredCakes.map((cake) => <CakeCard key={cake.id} cake={cake} />)}
          </div>
          <Link className="text-link text-link--underlined cake-studio-collection__back" to="/#cakes">
            Back to our favourites <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}

export default CakeStudioPage

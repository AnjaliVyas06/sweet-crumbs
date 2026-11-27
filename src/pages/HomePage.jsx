import { ArrowDown, ArrowRight, ArrowUpRight, Heart, Sparkles, Star } from 'lucide-react'
import heroCakeImage from '../assets/hero-chocolate-cream.jpg'
import CakeCard from '../components/CakeCard.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import SiteFooter from '../components/SiteFooter.jsx'
import SiteHeader from '../components/SiteHeader.jsx'
import { featuredCakes, testimonials } from '../data/home.js'
import { Link } from 'react-router-dom'

const photos = [
  {
    src: 'https://images.unsplash.com/photo-1557308536-ee471ef2c390?auto=format&fit=crop&w=850&q=85',
    alt: 'A hand-finished celebration cake decorated with soft pastel details',
    className: 'inspiration-photo inspiration-photo--tall',
  },
  {
    src: 'https://images.unsplash.com/photo-1550617931-e17a7b70dce2?auto=format&fit=crop&w=850&q=85',
    alt: 'Small iced treats arranged for a joyful celebration',
    className: 'inspiration-photo',
  },
  {
    src: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=850&q=85',
    alt: 'Freshly made desserts ready to share around the table',
    className: 'inspiration-photo',
  },
]

function HomePage() {
  return (
    <>
      <div className="announcement-bar">
        <span>Handcrafted slowly. Loved endlessly.</span>
        <span className="announcement-bar__right">A little sweetness, made just for you <span aria-hidden="true">✳</span></span>
      </div>
      <SiteHeader />

      <main className="w-full">
        <section className="hero-section">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow__line" /> SMALL-BATCH BAKERY, BIG-HEARTED MOMENTS</p>
            <h1>For the days<br />worth making<br /><em>a little sweeter.</em></h1>
            <p className="hero-copy__description">
              Thoughtful cakes and treats, baked by hand for the people and moments you never want to forget.
            </p>
            <div className="hero-actions">
              <a className="button button--dark" href="#cakes">
                Find your cake <ArrowRight size={16} aria-hidden="true" />
              </a>
              <a className="text-link" href="#story">
                A little about us <ArrowDown size={14} aria-hidden="true" />
              </a>
            </div>
            <div className="hero-note">
              <div className="hero-note__avatars" aria-hidden="true">
                <span>M</span><span>J</span><span>A</span>
              </div>
              <p><strong>Made for your kind of special.</strong><br />One tiny batch at a time.</p>
            </div>
          </div>

          <div className="hero-visual">
            <Link
              className="hero-visual__image-link"
              to={`/cake-studio?cake=${featuredCakes[0].id}`}
              aria-label={`Explore ${featuredCakes[0].name} in the Cake Studio`}
            >
              <img
                className="hero-visual__image"
                src={heroCakeImage}
                alt="Premium ivory celebration cake with glossy chocolate ganache drip and chocolate shavings"
                fetchPriority="high"
              />
              <span className="hero-visual__link-label">Explore this cake <ArrowUpRight size={14} aria-hidden="true" /></span>
            </Link>
            <div className="hero-sticker" aria-label="Made with love and real butter">
              <span className="hero-sticker__sparkle" aria-hidden="true">✳</span>
              <span>REAL BUTTER<br />ALWAYS</span>
            </div>
            <p className="hero-visual__caption">A little beauty for the big day <span>— est. with love</span></p>
          </div>

          <span className="hero-decoration hero-decoration--two" aria-hidden="true">✿</span>
        </section>

        <div className="values-strip" aria-label="Our bakery values">
          <span>Made by hand</span><i aria-hidden="true">✳</i>
          <span>Seasonal ingredients</span><i aria-hidden="true">✳</i>
          <span>Always a little personal</span><i aria-hidden="true">✳</i>
          <span>Baked with the good butter</span>
        </div>

        <section className="story-section section-pad" id="story">
          <div className="story-photo-wrap">
            <img
              className="story-photo"
              src="https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1100&q=85"
              alt="Freshly baked bread and pastries arranged in a warm bakery"
              loading="lazy"
            />
            <div className="story-photo-note"><Heart size={15} fill="currentColor" /> A little love in every layer</div>
          </div>
          <div className="story-copy">
            <p className="eyebrow">A BAKERY WITH A SOFT SPOT</p>
            <h2>Some things are<br />just better <em>shared.</em></h2>
            <p>
              Sweet Crumbs began with a well-loved recipe book, a tiny kitchen, and the belief that the best celebrations don&apos;t need to be grand — just yours.
            </p>
            <p>
              These days, we still bake in small batches, use the good ingredients, and make every order feel like it has a story.
            </p>
            <a className="text-link text-link--underlined" href="#story">
              Get to know our little bakery <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <span className="story-signature">With love, the Sweet Crumbs team</span>
          </div>
        </section>

        <section className="cakes-section section-pad" id="cakes">
          <div className="cakes-section__top">
            <SectionHeading
              eyebrow="A FEW OF OUR FAVOURITES"
              title={<>The cake that<br /><em>feels like you.</em></>}
              description="A little inspiration from our kitchen. Every cake can be made just the way you imagine it."
            />
            <a className="text-link text-link--underlined" href="#celebrations">
              Tell us what you&apos;re dreaming of <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
          <div className="cake-grid">
            {featuredCakes.map((cake) => <CakeCard key={cake.name} cake={cake} />)}
          </div>
        </section>

        <section className="seasonal-section" id="seasonal">
          <div className="seasonal-copy">
            <p className="eyebrow"><Sparkles size={14} aria-hidden="true" /> JUST FOR THIS SEASON</p>
            <h2>Summer looks<br />good <em>on you.</em></h2>
            <p>
              Sun-ripened berries, cloud-soft cream, and the kind of cake that makes the whole table lean in for a closer look.
            </p>
            <a className="button button--light" href="#cakes">
              Meet the summer collection <ArrowRight size={16} aria-hidden="true" />
            </a>
            <span className="seasonal-copy__note">Here for a little while, made with what&apos;s lovely right now.</span>
          </div>
          <div className="seasonal-image-wrap">
            <img
              src="https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=1250&q=85"
              alt="A bright summer cake finished with fresh fruit and delicate frosting"
              loading="lazy"
            />
            <div className="seasonal-image__label"><span>01</span> THE BERRY PICNIC CAKE</div>
          </div>
          <span className="seasonal-flower" aria-hidden="true">✿</span>
        </section>

        <section className="kind-words-section section-pad" aria-labelledby="kind-words-title">
          <SectionHeading
            id="kind-words-title"
            eyebrow="KIND WORDS, FROM FULL HEARTS"
            title={<>The sweetest part<br />is <em>hearing from you.</em></>}
            centered
          />
          <div className="testimonial-grid">
            {testimonials.map((testimonial) => (
              <figure className="testimonial-card" key={testimonial.name}>
                <div className="testimonial-card__stars" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }, (_, index) => <Star key={index} size={13} fill="currentColor" strokeWidth={1} />)}
                </div>
                <blockquote>“{testimonial.quote}”</blockquote>
                <figcaption>
                  <strong>{testimonial.name}</strong>
                  <span>{testimonial.occasion}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="inspiration-section section-pad" id="inspiration">
          <div className="inspiration-heading">
            <SectionHeading
              eyebrow="A LITTLE EYE CANDY"
              title={<>Made for the<br /><em>memory books.</em></>}
            />
            <p>Little details, happy tables, and the lovely things that happen when everyone gathers close.</p>
            <a className="text-link text-link--underlined" href="https://www.instagram.com/" target="_blank" rel="noreferrer">
              Follow our little world <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
          <div className="inspiration-gallery">
            {photos.map((photo) => (
              <a
                href="https://www.instagram.com/"
                className={photo.className}
                key={photo.src}
                target="_blank"
                rel="noreferrer"
                aria-label={`${photo.alt}. Visit Sweet Crumbs inspiration on Instagram.`}
              >
                <img src={photo.src} alt={photo.alt} loading="lazy" />
                <span className="inspiration-photo__icon"><ArrowUpRight size={18} aria-hidden="true" /></span>
              </a>
            ))}
          </div>
        </section>

        <section className="celebration-section" id="celebrations">
          <div className="celebration-section__ornament celebration-section__ornament--left" aria-hidden="true">✳</div>
          <div className="celebration-section__content">
            <p className="eyebrow">YOUR MOMENT, YOUR KIND OF MAGIC</p>
            <h2>Have a little<br /><em>something</em> coming up?</h2>
            <p>Tell us what you&apos;re celebrating. We&apos;ll bring the cake, the good plates are up to you.</p>
            <Link className="button button--dark" to="/cake-studio">
              Let&apos;s make it sweet <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <span className="celebration-section__footnote">Big days, small days, and all the in-between ones.</span>
          </div>
          <div className="celebration-section__ornament celebration-section__ornament--right" aria-hidden="true">✿</div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}

export default HomePage

import { ArrowUpRight, Camera } from 'lucide-react'
import { Link } from 'react-router-dom'

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__main">
        <div className="site-footer__brand">
          <Link className="brand brand--footer" to="/">
            <span className="brand__mark" aria-hidden="true">s</span>
            <span className="brand__name">sweet crumbs</span>
            <span className="brand__descriptor">BAKERY & CELEBRATIONS</span>
          </Link>
          <p>A little sweetness for the moments that mean the most.</p>
        </div>
        <div className="site-footer__links">
          <div>
            <p className="eyebrow">Explore</p>
            <Link to="/#cakes">Our cakes</Link>
            <Link to="/#story">Our story</Link>
            <Link to="/#inspiration">Inspiration</Link>
          </div>
          <div>
            <p className="eyebrow">Say hello</p>
            <a href="mailto:hello@sweetcrumbs.com">hello@sweetcrumbs.com</a>
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">
              <Camera size={15} aria-hidden="true" />
              Follow along
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
      <div className="site-footer__bottom">
        <span>© 2026 Sweet Crumbs Bakery</span>
        <span>Made slowly, with a little extra love.</span>
      </div>
    </footer>
  )
}

export default SiteFooter

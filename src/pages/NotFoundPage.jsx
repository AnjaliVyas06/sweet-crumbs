import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <main className="not-found-page">
      <p className="eyebrow">A LITTLE OFF THE RECIPE</p>
      <h1>We can&apos;t find that page.</h1>
      <p>But there&apos;s always a way back to something sweet.</p>
      <Link className="button button--dark" to="/">Back to Sweet Crumbs</Link>
    </main>
  )
}

export default NotFoundPage

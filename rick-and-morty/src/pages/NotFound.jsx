import { Link } from 'react-router'

function NotFound() {
  return (
    <section className="py-16 text-center">
      <h1>404: Wrong dimension</h1>
      <p>This page does not exist.</p>
      <Link to="/">Portal back home</Link>
    </section>
  )
}

export default NotFound
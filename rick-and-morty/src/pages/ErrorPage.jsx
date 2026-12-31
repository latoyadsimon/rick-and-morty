import Card from 'react-bootstrap/Card'
import { isRouteErrorResponse, Link, useRouteError } from 'react-router'

function ErrorPage() {
  const error = useRouteError()
  const message = isRouteErrorResponse(error)
    ? `${error.status} ${error.statusText}`
    : error.message

  return (
    <Card body>
      <h1>Something went wrong</h1>
      <p>{message}</p>
      <Link to="/">Portal back home</Link>
    </Card>
  )
}

export default ErrorPage
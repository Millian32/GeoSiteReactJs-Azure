import { Link } from 'react-router'

export default function NotFound() {
  return (
    <>
      <title>Page not found</title>
      <h2>Page not found</h2>
      <p>
        <Link to="/">Return to the home page</Link>
      </p>
    </>
  )
}

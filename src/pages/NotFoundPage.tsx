
import { Link } from 'react-router'

const NotFoundPage = () => {
  return (
    <div>
        <h1>404</h1>
        <p>this page not found</p>
        <Link to="/">Back to Home</Link>
    </div>
  )
}

export default NotFoundPage
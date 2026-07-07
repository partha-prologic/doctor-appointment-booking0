import { Link } from 'react-router-dom'
import { EmptyState } from '../components/EmptyState'
import './NotFoundPage.css'

export function NotFoundPage() {
  return (
    <div className="container not-found-page">
      <EmptyState
        icon="🩺"
        title="Page not found"
        description="The doctor or page you're looking for doesn't exist."
        action={
          <Link to="/" className="btn btn-primary">
            Back to search
          </Link>
        }
      />
    </div>
  )
}

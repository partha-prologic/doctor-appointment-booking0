import './RatingStars.css'

interface RatingStarsProps {
  rating: number
  reviewCount?: number
}

export function RatingStars({ rating, reviewCount }: RatingStarsProps) {
  return (
    <div className="rating-stars" aria-label={`Rated ${rating} out of 5`}>
      <span className="rating-star" aria-hidden="true">
        ★
      </span>
      <span className="rating-value">{rating.toFixed(1)}</span>
      {reviewCount !== undefined && (
        <span className="rating-count">({reviewCount})</span>
      )}
    </div>
  )
}

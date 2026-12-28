import { Star } from 'lucide-react'
import { useTranslation } from 'react-i18next'

const STARS = [1, 2, 3, 4, 5]

interface RatingProps {
  rating: number
  reviewCount?: number
}

function Rating({ rating, reviewCount = 0 }: RatingProps) {
  const { t } = useTranslation()

  return (
    <div className="flex items-center gap-2 text-xs text-gray-600">
      <span className="sr-only">{t('rating.label', { rating, count: reviewCount })}</span>

      {/* Gold stars on top of gray ones, cut off at the exact rating */}
      <span aria-hidden="true" className="relative inline-flex text-gray-300">
        {STARS.map((star) => (
          <Star key={star} size={14} fill="currentColor" className="shrink-0" />
        ))}

        <span
          className="absolute inset-y-0 start-0 flex overflow-hidden text-brand-gold"
          style={{ width: `${(rating / 5) * 100}%` }}
        >
          {STARS.map((star) => (
            <Star key={star} size={14} fill="currentColor" className="shrink-0" />
          ))}
        </span>
      </span>

      <span aria-hidden="true">
        {rating.toFixed(1)} <bdi>({reviewCount})</bdi>
      </span>
    </div>
  )
}

export default Rating

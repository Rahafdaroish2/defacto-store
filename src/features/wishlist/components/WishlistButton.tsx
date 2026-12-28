import { Heart } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useWishlistStore } from '../store/wishlistStore'

interface WishlistButtonProps {
  productId: string
  productName: string
  className?: string
  iconSize?: number
}

function WishlistButton({
  productId,
  productName,
  className = '',
  iconSize = 18,
}: WishlistButtonProps) {
  const { t } = useTranslation()

  // Returns a boolean, so only the button whose status changed re-renders.
  const isInWishlist = useWishlistStore((state) => state.productIds.includes(productId))
  const toggleWishlist = useWishlistStore((state) => state.toggleWishlist)

  return (
    <button
      type="button"
      onClick={() => toggleWishlist(productId)}
      aria-label={t(isInWishlist ? 'wishlistPage.removeProduct' : 'wishlistPage.addProduct', {
        name: productName,
      })}
      className={className}
    >
      <Heart size={iconSize} className={isInWishlist ? 'fill-red-600 text-red-600' : ''} />
    </button>
  )
}

export default WishlistButton

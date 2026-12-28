import { useRef, useState } from 'react'
import { Link, useLocation, useSearchParams } from 'react-router'
import { useTranslation } from 'react-i18next'
import { Search, UserRound, Heart, ShoppingBag } from 'lucide-react'
import SearchForm from '../../features/products/components/SearchForm'
import { useAuthStore } from '../../features/auth/store/authStore'
import { useCartStore } from '../../features/cart/store/cartStore'
import { useWishlistStore } from '../../features/wishlist/store/wishlistStore'

const navItems = [
  { to: '/', label: 'home' },
  { to: '/products?department=women', label: 'departments.women' },
  { to: '/products?department=men', label: 'departments.men' },
  { to: '/products?department=kids', label: 'departments.kids' },
  { to: '/products?department=accessories', label: 'departments.accessories' },
  { to: '/products?department=perfumes', label: 'departments.perfumes' },
  { to: '/products', label: 'shop' },
]

function Header() {
  const { t, i18n } = useTranslation()

  // NavLink ignores the query string, so it would mark every department as the current one
  const { pathname } = useLocation()
  const [searchParams] = useSearchParams()
  const department = searchParams.get('department')
  const currentPath = department ? `${pathname}?department=${department}` : pathname

  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const searchButtonRef = useRef<HTMLButtonElement>(null)

  const userName = useAuthStore((state) => state.user?.name)

  const cartCount = useCartStore((state) =>
    state.items.reduce((total, item) => total + item.quantity, 0),
  )

  const wishlistCount = useWishlistStore((state) => state.productIds.length)

  const isArabic = i18n.language === 'ar'

  const toggleLanguage = () => {
    void i18n.changeLanguage(isArabic ? 'en' : 'ar')
  }

  return (
    <header>
      {/* Announcement Bar */}
      <div className="bg-brand-black px-3 py-2 text-center text-xs text-brand-white sm:text-sm">
        {t('announcement')}
      </div>

      {/* Main Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-200 px-4 py-4 sm:px-6">
        <Link to="/" className="text-xl font-bold text-brand-black sm:text-2xl">
          DeFacto
        </Link>

        <nav className="order-3 flex w-full items-center flex-wrap justify-center gap-x-5 gap-y-2 border-t border-gray-200 pt-3 lg:order-none lg:w-auto lg:border-0 lg:pt-0">
          {navItems.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              aria-current={to === currentPath ? 'page' : undefined}
              className="hover:underline aria-[current=page]:font-semibold aria-[current=page]:underline aria-[current=page]:underline-offset-8"
            >
              {t(label)}
            </Link>
          ))}
        </nav>

        {/* 40px targets are easy to tap; the negative margin keeps the icons aligned with the page */}
        <div className="-me-2.5 flex items-center">
          <button
            ref={searchButtonRef}
            type="button"
            aria-label={t('search')}
            aria-expanded={isSearchOpen}
            onClick={() => setIsSearchOpen((previous) => !previous)}
            className="flex size-10 items-center justify-center"
          >
            <Search size={20} />
          </button>

          {/* ProtectedRoute sends guests from here to the login page */}
          <Link
            to="/account"
            aria-label={userName ? `${t('account')}: ${userName}` : t('auth.login.title')}
            className="flex size-10 items-center justify-center"
          >
            <UserRound size={20} className={userName ? 'fill-current' : undefined} />
          </Link>

          <Link
            to="/wishlist"
            aria-label={`${t('wishlist')}: ${wishlistCount}`}
            className="relative flex size-10 items-center justify-center"
          >
            <Heart size={20} />

            {wishlistCount > 0 && (
              <span className="absolute end-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-brand-cyan px-1 text-[10px] font-bold text-brand-black">
                {wishlistCount}
              </span>
            )}
          </Link>

          <Link
            to="/cart"
            aria-label={`${t('cart')}: ${cartCount}`}
            className="relative flex size-10 items-center justify-center"
          >
            <ShoppingBag size={20} />

            {cartCount > 0 && (
              <span className="absolute end-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-brand-cyan px-1 text-[10px] font-bold text-brand-black">
                {cartCount}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={toggleLanguage}
            className="flex size-10 items-center justify-center text-sm font-semibold"
            aria-label={isArabic ? 'Switch to English' : 'التبديل إلى العربية'}
          >
            {isArabic ? 'EN' : 'AR'}
          </button>
        </div>
      </div>

      {/* Search Bar */}
      {isSearchOpen && (
        <div
          className="border-b border-gray-200 px-4 py-4 sm:px-6"
          onKeyDown={(event) => {
            if (event.key === 'Escape') {
              setIsSearchOpen(false)
              searchButtonRef.current?.focus()
            }
          }}
        >
          <SearchForm autoFocus onSearch={() => setIsSearchOpen(false)} />
        </div>
      )}
    </header>
  )
}

export default Header

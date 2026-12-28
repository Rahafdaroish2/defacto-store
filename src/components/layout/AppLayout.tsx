import { Suspense, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Outlet, useLocation, useNavigationType } from 'react-router'
import ErrorBoundary from '../ui/ErrorBoundary'
import Header from './Header'
import Footer from './Footer'

function AppLayout() {
  const { t } = useTranslation()
  const { pathname, search } = useLocation()
  const navigationType = useNavigationType()

  // Start new pages at the top. Back/Forward (POP) keeps the browser's position,
  // and filter changes (REPLACE) must not move the user.
  useEffect(() => {
    if (navigationType === 'PUSH') {
      window.scrollTo(0, 0)
    }
  }, [pathname, search, navigationType])

  return (
    <div className="flex min-h-screen flex-col">
      {/* Hidden until focused, so keyboard users can jump over the header */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-4 focus:z-10 focus:bg-brand-white focus:px-4 focus:py-3 focus:text-brand-black"
      >
        {t('skipToContent')}
      </a>

      <Header />

      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        <Suspense
          fallback={
            <p role="status" className="min-h-[60vh] px-4 py-20 text-center text-gray-500">
              {t('request.loading')}
            </p>
          }
        >
          {/* The key clears an error when the user opens another page */}
          <ErrorBoundary key={pathname}>
            <Outlet />
          </ErrorBoundary>
        </Suspense>
      </main>

      <Footer />
    </div>
  )
}

export default AppLayout

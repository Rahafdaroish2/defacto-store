
import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Outlet, useLocation, useNavigationType } from 'react-router'
import Header from './Header'
import Footer from './Footer'

function AppLayout() {
  const { i18n } = useTranslation()
  const { pathname, search } = useLocation()
  const navigationType = useNavigationType()

  // Start new pages at the top. Back/Forward (POP) keeps the browser's position,
  // and filter changes (REPLACE) must not move the user.
  useEffect(() => {
    if (navigationType === 'PUSH') {
      window.scrollTo(0, 0)
    }
  }, [pathname, search, navigationType])

  useEffect(() => {
    const direction = i18n.language === 'ar' ? 'rtl' : 'ltr'

    document.documentElement.dir = direction
    document.documentElement.lang = i18n.language
  }, [i18n.language])

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        <Outlet />
      </main>

      <Footer />
    </div>
  )
}

export default AppLayout

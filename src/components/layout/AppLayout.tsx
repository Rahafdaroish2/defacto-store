
import { useEffect } from 'react'
import { Outlet, useLocation, useNavigationType } from 'react-router'
import Header from './Header'
import Footer from './Footer'

function AppLayout() {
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
      <Header />

      <main className="flex-1">
        <Outlet />
      </main>

      <Footer />
    </div>
  )
}

export default AppLayout

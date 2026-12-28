
import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Outlet } from 'react-router'
import Header from './Header'
import Footer from './Footer'

function AppLayout() {
  const { i18n } = useTranslation()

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

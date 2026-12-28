
import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'

function Footer() {
  const { t } = useTranslation()

  return (
    <footer className="border-t border-gray-200 bg-white px-6 py-10">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3">
        {/* Brand Information */}
        <div>
          <Link to="/" className="text-2xl font-bold text-brand-black">
            DeFacto
          </Link>

          <p className="mt-3 max-w-xs text-sm text-gray-600">
            {t('footer.description')}
          </p>
        </div>

        {/* Plain text until these pages exist */}

        {/* Customer Service */}
        <div>
          <h3 className="mb-4 font-semibold text-brand-black">
            {t('footer.customerService')}
          </h3>

          <ul className="space-y-3 text-sm text-gray-600">
            <li>{t('footer.contactUs')}</li>
            <li>{t('footer.faq')}</li>
            <li>{t('footer.shippingReturns')}</li>
          </ul>
        </div>

        {/* About Us */}
        <div>
          <h3 className="mb-4 font-semibold text-brand-black">
            {t('footer.aboutUs')}
          </h3>

          <ul className="space-y-3 text-sm text-gray-600">
            <li>{t('footer.ourStory')}</li>
            <li>{t('footer.careers')}</li>
            <li>{t('footer.privacyPolicy')}</li>
          </ul>
        </div>
      </div>

      {/* Copyright */}
      <div className="mx-auto mt-10 max-w-7xl border-t border-gray-200 pt-6 text-center text-sm text-gray-500">
        {t('footer.copyright')}
      </div>
    </footer>
  )
}

export default Footer

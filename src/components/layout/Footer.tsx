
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

        {/* Customer Service */}
        <div>
          <h3 className="mb-4 font-semibold text-brand-black">
            {t('footer.customerService')}
          </h3>

          <ul className="space-y-3 text-sm text-gray-600">
            <li>
              <a href="#contact">{t('footer.contactUs')}</a>
            </li>
            <li>
              <a href="#faq">{t('footer.faq')}</a>
            </li>
            <li>
              <a href="#shipping">{t('footer.shippingReturns')}</a>
            </li>
          </ul>
        </div>

        {/* About Us */}
        <div>
          <h3 className="mb-4 font-semibold text-brand-black">
            {t('footer.aboutUs')}
          </h3>

          <ul className="space-y-3 text-sm text-gray-600">
            <li>
              <a href="#story">{t('footer.ourStory')}</a>
            </li>
            <li>
              <a href="#careers">{t('footer.careers')}</a>
            </li>
            <li>
              <a href="#privacy">{t('footer.privacyPolicy')}</a>
            </li>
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

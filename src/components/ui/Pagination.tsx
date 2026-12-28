import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'

interface PaginationProps {
  page: number
  totalPages: number
  getPageHref: (page: number) => string
}

const linkClass = 'border border-gray-300 px-4 py-2 text-sm hover:border-brand-black'

function Pagination({ page, totalPages, getPageHref }: PaginationProps) {
  const { t } = useTranslation()

  if (totalPages <= 1) {
    return null
  }

  const pages = Array.from({ length: totalPages }, (_, index) => index + 1)

  return (
    <nav
      aria-label={t('pagination.label')}
      className="mt-12 flex flex-wrap items-center justify-center gap-2"
    >
      {page > 1 && (
        <Link to={getPageHref(page - 1)} className={linkClass}>
          {t('pagination.previous')}
        </Link>
      )}

      {pages.map((pageNumber) => (
        <Link
          key={pageNumber}
          to={getPageHref(pageNumber)}
          aria-label={t('pagination.page', { page: pageNumber })}
          aria-current={pageNumber === page ? 'page' : undefined}
          className={
            pageNumber === page
              ? 'border border-brand-black bg-brand-black px-4 py-2 text-sm text-white'
              : linkClass
          }
        >
          {pageNumber}
        </Link>
      ))}

      {page < totalPages && (
        <Link to={getPageHref(page + 1)} className={linkClass}>
          {t('pagination.next')}
        </Link>
      )}
    </nav>
  )
}

export default Pagination

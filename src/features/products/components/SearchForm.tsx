import { useState } from 'react'
import { useNavigate } from 'react-router'
import { useTranslation } from 'react-i18next'

interface SearchFormProps {
  initialQuery?: string
  autoFocus?: boolean
  onSearch?: () => void
}

function SearchForm({ initialQuery = '', autoFocus = false, onSearch }: SearchFormProps) {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const [query, setQuery] = useState(initialQuery)

  const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()

    const trimmedQuery = query.trim()

    if (!trimmedQuery) {
      return
    }

    void navigate(`/search?q=${encodeURIComponent(trimmedQuery)}`)
    onSearch?.()
  }

  return (
    <form role="search" onSubmit={handleSubmit} className="mx-auto flex w-full max-w-2xl">
      <input
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        autoFocus={autoFocus}
        aria-label={t('searchPage.label')}
        placeholder={t('searchPage.placeholder')}
        className="min-w-0 flex-1 border border-gray-300 px-4 py-3 text-sm"
      />

      <button
        type="submit"
        className="bg-brand-black px-6 py-3 text-sm font-semibold text-white hover:bg-gray-800"
      >
        {t('search')}
      </button>
    </form>
  )
}

export default SearchForm

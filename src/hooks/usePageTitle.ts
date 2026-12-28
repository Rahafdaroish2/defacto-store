import { useEffect } from 'react'

const STORE_NAME = 'DeFacto Store'

// Without a title (home page, or still loading) the tab shows only the store name
export function usePageTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} | ${STORE_NAME}` : STORE_NAME
  }, [title])
}

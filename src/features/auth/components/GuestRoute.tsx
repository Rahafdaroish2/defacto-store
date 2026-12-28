import { Navigate, Outlet, useLocation } from 'react-router'
import type { Location } from 'react-router'
import { useAuthStore } from '../store/authStore'

// For login and register. As soon as there is a user, it sends them where they were going.
function GuestRoute() {
  const user = useAuthStore((state) => state.user)
  const location = useLocation()
  const state = location.state as { from?: Location } | null

  return user ? <Navigate to={state?.from ?? '/account'} replace /> : <Outlet />
}

export default GuestRoute

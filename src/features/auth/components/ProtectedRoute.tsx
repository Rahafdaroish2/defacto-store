import { Navigate, Outlet, useLocation } from 'react-router'
import { useAuthStore } from '../store/authStore'

// For signed-in users only. Remembers the requested page, so GuestRoute can return to it.
function ProtectedRoute() {
  const user = useAuthStore((state) => state.user)
  const location = useLocation()

  return user ? <Outlet /> : <Navigate to="/login" replace state={{ from: location }} />
}

export default ProtectedRoute

import { Navigate, useLocation } from "react-router-dom"
import { useAdminAuth } from "../../context/AdminAuthContext"

export default function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAdminAuth()
  const location = useLocation()

  if (loading) {
    return (
      <div
        data-no-cursor
        className="relative z-10 flex min-h-screen items-center justify-center text-sm tracking-wider text-slate-400"
      >
        Memeriksa sesi admin...
      </div>
    )
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  return children
}
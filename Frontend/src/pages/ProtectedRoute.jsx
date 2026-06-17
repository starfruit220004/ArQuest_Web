import { useAuth } from '../context/AuthContext'
import AuthLayout from '../layout/AuthLayout'
import Login from '../auth/Login'

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FFF0F3]">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 rounded-full border-2 border-[#DC143C] border-t-transparent animate-spin" />
          <p className="text-sm text-[#DC143C] font-medium">Loading...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return (
      <AuthLayout>
        <Login />
      </AuthLayout>
    )
  }

  return children
}
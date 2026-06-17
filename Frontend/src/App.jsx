import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { CategoryProvider } from './context/CategoryContext'
import ProtectedRoute from './pages/ProtectedRoute'

// Layouts
import AppLayout from './layout/AppLayout'
import AuthLayout from './layout/AuthLayout'

// Pages
import Login from './auth/Login'
import Dashboard from './pages/Dashboard'
import Buildings from './pages/Buildings'
import Users from './pages/Users'
import Media from './pages/Media'
import Geofences from './pages/Geofences'
import Trivia from './pages/Trivia'
import CMS from './pages/ContentManagementSystem'
import Settings from './pages/Settings'
import Landing from './landing/Landing'
import Blank from './pages/Blank'

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CategoryProvider>
          <Routes>
            {/* Landing Page */}
            <Route path="/" element={<Landing />} />
            <Route path="/blank" element={<Blank />} />

            {/* Auth Routes */}
            <Route element={<AuthLayout />}>
              <Route path="/login" element={<Login />} />
            </Route>

            {/* Protected App Routes */}
            <Route
              element={
                <ProtectedRoute>
                  <AppLayout />
                </ProtectedRoute>
              }
            >
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/buildings" element={<Buildings />} />
              <Route path="/users" element={<Users />} />
              <Route path="/media" element={<Media />} />
              <Route path="/geofences" element={<Geofences />} />
              <Route path="/trivia" element={<Trivia />} />
              <Route path="/cms" element={<CMS />} />
              <Route path="/settings" element={<Settings />} />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </CategoryProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}
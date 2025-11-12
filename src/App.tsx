import { Routes, Route, Navigate } from 'react-router-dom'
import type { ReactElement } from 'react'
import AuthPage from './pages/AuthPage'
import SuccessPage from './pages/SuccessPage'
import DashboardPage from './pages/DashboardPage'
import './App.css'

function App() {
  function ProtectedRoute({ children }: { children: ReactElement }) {
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null
    return token ? children : <Navigate to="/" replace />
  }

  return (
    <Routes>
      <Route path="/" element={<AuthPage />} />
      <Route path="/success" element={<SuccessPage />} />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardPage />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App

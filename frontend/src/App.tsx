import type { ReactNode } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import AppLayout from './layouts/AppLayout'
import Dashboard from './pages/Dashboard'
import Landing from './pages/auth/Landing'
import Login from './pages/auth/Login'
import Signup from './pages/auth/Signup'
import Onboarding from './pages/onboarding/Onboarding'
import { useAuth } from './context/AuthContext'

function ProtectedRoute({ children }: { children: ReactNode }) {
  const { isAuthenticated } = useAuth()

  return isAuthenticated ? children : <Navigate to="/login" replace />
}

function PlaceholderPage({ title }: { title: string }) {
  return (
    <div className="mx-auto max-w-[1500px] px-5 py-10 md:px-8">
      <p className="text-xs uppercase tracking-[0.14em] text-zinc-600">
        CampusOne
      </p>
      <h1 className="mt-2 text-2xl font-semibold text-white">{title}</h1>
      <p className="mt-2 text-sm text-zinc-500">
        This module is part of the CampusOne platform and will be implemented
        in the next development phase.
      </p>
    </div>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      <Route
        path="/onboarding"
        element={
          <ProtectedRoute>
            <Onboarding />
          </ProtectedRoute>
        }
      />

      <Route
        element={
          <ProtectedRoute>
            <AppLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/campus" element={<PlaceholderPage title="Campus" />} />
        <Route
          path="/announcements"
          element={<PlaceholderPage title="Announcements" />}
        />
        <Route path="/events" element={<PlaceholderPage title="Events" />} />
        <Route
          path="/opportunities"
          element={<PlaceholderPage title="Opportunities" />}
        />
        <Route
          path="/lost-found"
          element={<PlaceholderPage title="Lost & Found" />}
        />
        <Route
          path="/skills"
          element={<PlaceholderPage title="Skill Exchange" />}
        />
        <Route path="/queue" element={<PlaceholderPage title="Queue" />} />
        <Route path="/safety" element={<PlaceholderPage title="Safety" />} />
        <Route
          path="/resources"
          element={<PlaceholderPage title="Resources" />}
        />
        <Route
          path="/marketplace"
          element={<PlaceholderPage title="Marketplace" />}
        />
        <Route
          path="/study-planner"
          element={<PlaceholderPage title="Study Planner" />}
        />
        <Route path="/search" element={<PlaceholderPage title="Search" />} />
        <Route
          path="/notifications"
          element={<PlaceholderPage title="Notifications" />}
        />
        <Route path="/profile" element={<PlaceholderPage title="Profile" />} />
        <Route
          path="/settings"
          element={<PlaceholderPage title="Settings" />}
        />
        <Route
          path="/help-desk"
          element={<PlaceholderPage title="Help Desk" />}
        />
        <Route path="/admin" element={<PlaceholderPage title="Admin" />} />
        <Route
          path="/analytics"
          element={<PlaceholderPage title="Analytics" />}
        />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

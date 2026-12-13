
import { useEffect } from 'react'
import {
  Navigate,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom'

import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'

import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx'
import Signup from './pages/Signup.jsx'
import Candidates from './pages/Candidates.jsx'
import Vote from './pages/Vote.jsx'
import Results from './pages/Results.jsx'

import { useElection } from './context/ElectionContext.jsx'

const titles = {
  '/': 'Online Voting System',
  '/signup': 'Voter Sign Up',
  '/login': 'Voter Login',
  '/candidates': 'Candidate List',
  '/vote': 'Cast Your Vote',
  '/results': 'Election Results',
}

// ROUTE PROTECTION
function ProtectedRoute({ children }) {
  const { voter } = useElection()
  const location = useLocation()

  if (!voter) {
    return (
      <Navigate
        to="/signup"
        replace
        state={{ from: location.pathname }}
      />
    )
  }

  return children
}

export default function App() {
  const { pathname } = useLocation()

  useEffect(() => {
    document.title = `${titles[pathname] || 'Online Voting System'} | E-Vote India`
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="app-shell">
      <Navbar />

      <main className="flex-grow-1">
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/signup" element={<Signup />} />

          <Route path="/login" element={<Login />} />

          <Route
            path="/candidates"
            element={
              <ProtectedRoute>
                <Candidates />
              </ProtectedRoute>
            }
          />

          <Route path="/vote" element={<Vote />} />

          <Route
            path="/results"
            element={
              <ProtectedRoute>
                <Results />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer showTagline={pathname === '/'} />
    </div>
  )
}

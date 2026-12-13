
import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useElection } from '../context/ElectionContext.jsx'

const allowedPages = ['/candidates', '/results', '/vote']

function getRedirectPage(from) {
  return allowedPages.includes(from) ? from : '/vote'
}

export default function Login() {
  const { login, voter } = useElection()
  const navigate = useNavigate()
  const location = useLocation()

  const redirectTo = getRedirectPage(location.state?.from)
  const registeredId = location.state?.registeredId

  const [voterId, setVoterId] = useState(registeredId || '')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!/^[A-Z]{3}[0-9]{7}$/.test(voterId.trim().toUpperCase())) { 
      setError('Voter ID must contain 3 letters followed by 7 numbers.')
      return
    }

    if (!password) {
      setError('Please enter your password.')
      return
    }

    setError('')
    setSubmitting(true)

    try {
      const result = await login(voterId, password)

      if (!result.ok) {
        setError(result.error)
        return
      }

      navigate(redirectTo, { replace: true })
    } catch {
      setError('Unable to log in. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  const requestedPageName =
    redirectTo === '/candidates'
      ? 'view candidates'
      : redirectTo === '/results'
        ? 'view election results'
        : 'cast your vote'

  return (
    <section className="login-section">
      <div className="login-box">

        <div className="text-center mb-3">
          <i
            className="bi bi-person-circle login-icon"
            aria-hidden="true"
          ></i>
        </div>

        <h2>Voter Login</h2>

        {voter ? (
          <div className="text-center">

            <p className="text-secondary">
              You are logged in as <strong>{voter.id}</strong>.
            </p>

            <Link to={redirectTo} className="btn-main w-100">
              Continue{' '}
              <i className="bi bi-arrow-right" aria-hidden="true"></i>
            </Link>

          </div>
        ) : (
          <>
            <p className="text-center text-secondary">
              Welcome! Enter your details below.
            </p>

            {registeredId && (
              <div className="alert alert-success py-2 text-center" role="status">
                <i className="bi bi-check-circle" aria-hidden="true"></i>{' '}
                Account created for <strong>{registeredId}</strong>. Please log in.
              </div>
            )}

            {location.state?.from && (
              <div className="demo-notice text-center" role="status">
                <i className="bi bi-info-circle" aria-hidden="true"></i>{' '}
                Please log in to {requestedPageName}.
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>

              {/* VOTER ID */}
              <div className="mb-3">
                <label className="form-label" htmlFor="voterId">
                  Voter ID
                </label>

                <input
                  id="voterId"
                  type="text"
                  className="form-control"
                  placeholder="Enter your Voter ID"
                  autoComplete="username"
                  value={voterId}
                  onChange={(e) => setVoterId(e.target.value)}
                  required
                />
              </div>

              {/* PASSWORD */}
              <div className="mb-3">
                <label className="form-label" htmlFor="password">
                  Password
                </label>

                <div className="input-group">
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    className="form-control"
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />

                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    aria-label={
                      showPassword ? 'Hide password' : 'Show password'
                    }
                    onClick={() => setShowPassword((s) => !s)}
                  >
                    <i
                      className={`bi ${showPassword ? 'bi-eye-slash' : 'bi-eye'
                        }`}
                      aria-hidden="true"
                    ></i>
                  </button>
                </div>
              </div>

              {/* REMEMBER ME */}
              <div className="mb-3 form-check">
                <input
                  type="checkbox"
                  className="form-check-input"
                  id="remember"
                />

                <label className="form-check-label" htmlFor="remember">
                  Remember me (Demo)
                </label>
              </div>

              {/* ERROR MESSAGE */}
              {error && (
                <div className="alert alert-danger py-2" role="alert">
                  {error}
                </div>
              )}

              {/* LOGIN BUTTON */}
              <button
                type="submit"
                className="btn-main w-100"
                disabled={submitting}
              >
                {submitting ? 'Logging in...' : 'Login'}{' '}
                <i
                  className="bi bi-box-arrow-in-right"
                  aria-hidden="true"
                ></i>
              </button>

            </form>

            <p className="text-center mt-4 mb-0">
              New voter?{' '}
              <Link to="/signup" state={{ from: redirectTo }}>
                Create an account
              </Link>
            </p>
          </>
        )}

        <p className="text-center mt-4 mb-0">
          <Link to="/">Back to Home</Link>
        </p>

      </div>
    </section>
  )
}


import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useElection } from '../context/ElectionContext.jsx'

const emptyForm = {
  name: '',
  voterId: '',
  age: '',
  password: '',
  confirm: '',
}

const allowedPages = ['/candidates', '/results', '/vote']

function getRedirectPage(from) {
  return allowedPages.includes(from) ? from : '/vote'
}

function validate(form) {
  if (form.name.trim().length < 3) {
    return 'Please enter your full name (at least 3 letters).'
  }

  if (!/^[A-Z]{3}[0-9]{7}$/.test(form.voterId.trim().toUpperCase())) {
    return 'Voter ID must contain 3 letters followed by 7 numbers.'
  }

  const age = Number(form.age)

  if (!Number.isInteger(age) || age < 18 || age > 120) {
    return 'You must be 18 or older to register as a voter.'
  }

  const passwordPattern =
    /^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[^A-Za-z0-9\s])\S{8,}$/

  if (!passwordPattern.test(form.password)) {
    return 'Password must have at least 8 characters, one uppercase letter, one lowercase letter, one number and one special character.'
  }

  if (form.password !== form.confirm) {
    return 'Passwords do not match.'
  }

  return ''
}

export default function Signup() {
  const { register, voter } = useElection()
  const navigate = useNavigate()
  const location = useLocation()

  const redirectTo = getRedirectPage(location.state?.from)

  const [form, setForm] = useState(emptyForm)
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const update = (field) => (e) =>
    setForm((f) => ({ ...f, [field]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()

    const problem = validate(form)

    if (problem) {
      setError(problem)
      return
    }

    setError('')
    setSubmitting(true)

    try {
      const result = await register(form)

      if (!result.ok) {
        setError(result.error)
        return
      }

      navigate('/login', {
        state: {
          from: redirectTo,
          registeredId: form.voterId.trim().toUpperCase(),
        },
      })
    } catch {
      setError('Unable to create your account. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="login-section">
      <div className="login-box">

        <div className="text-center mb-3">
          <i
            className="bi bi-person-plus login-icon"
            aria-hidden="true"
          ></i>
        </div>

        <h2>Voter Sign Up</h2>

        {voter ? (
          <div className="text-center">

            <p className="text-secondary">
              You are already logged in as{' '}
              <strong>{voter.name || voter.id}</strong>.
            </p>

            <Link to={redirectTo} className="btn-main w-100">
              Continue{' '}
              <i className="bi bi-arrow-right" aria-hidden="true"></i>
            </Link>

          </div>
        ) : (
          <>
            <p className="text-center text-secondary">
              Create your voter account to take part in the election.
            </p>

            <form onSubmit={handleSubmit} noValidate>

              {/* FULL NAME */}
              <div className="mb-3">
                <label className="form-label" htmlFor="name">
                  Full Name
                </label>

                <input
                  id="name"
                  type="text"
                  className="form-control"
                    placeholder="e.g.Indira"
                  autoComplete="name"
                  value={form.name}
                  onChange={update('name')}
                  required
                />
              </div>

              {/* VOTER ID AND AGE */}
              <div className="row g-3 mb-3">

                <div className="col-12 col-sm-7">
                  <label className="form-label" htmlFor="voterId">
                    Voter ID
                  </label>

                  <input
                    id="voterId"
                    type="text"
                    className="form-control"
                    placeholder="e.g.HLT1234567"
                    autoComplete="username"
                    value={form.voterId}
                    onChange={update('voterId')}
                    required
                  />

                    <small className="text-muted">
                      Enter 3 letters followed by 7 numbers (10 characters).
                    </small>
                </div>

                <div className="col-12 col-sm-5">
                  <label className="form-label" htmlFor="age">
                    Age
                  </label>

                  <input
                    id="age"
                    type="number"
                    inputMode="numeric"
                    min="18"
                    max="120"
                    className="form-control"
                    placeholder="18+"
                    value={form.age}
                    onChange={update('age')}
                    required
                  />
                </div>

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
                    placeholder="Create a strong password"
                    autoComplete="new-password"
                    value={form.password}
                    onChange={update('password')}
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

                <small className="text-secondary">
                  Minimum 8 characters with uppercase, lowercase, number and special character.
                </small>
              </div>

              {/* CONFIRM PASSWORD */}
              <div className="mb-3">
                <label className="form-label" htmlFor="confirm">
                  Confirm Password
                </label>

                <input
                  id="confirm"
                  type={showPassword ? 'text' : 'password'}
                  className="form-control"
                  placeholder="Re-enter password"
                  autoComplete="new-password"
                  value={form.confirm}
                  onChange={update('confirm')}
                  required
                />
              </div>

              {/* ERROR MESSAGE */}
              {error && (
                <div className="alert alert-danger py-2" role="alert">
                  {error}
                </div>
              )}

              {/* SUBMIT BUTTON */}
              <button
                type="submit"
                className="btn-main w-100"
                disabled={submitting}
              >
                {submitting ? 'Creating account...' : 'Create Account'}{' '}
                <i
                  className="bi bi-person-check"
                  aria-hidden="true"
                ></i>
              </button>

            </form>

            <p className="text-center mt-4 mb-0">
              Already registered?{' '}
              <Link to="/login" state={{ from: redirectTo }}>
                Log in here
              </Link>
            </p>
          </>
        )}

      </div>
    </section>
  )
}

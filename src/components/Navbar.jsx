import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useElection } from '../context/ElectionContext.jsx'

const links = [
  { to: '/', label: 'Home' },
  { to: '/signup', label: 'Sign Up' },
  { to: '/login', label: 'Voter Login' },
  { to: '/candidates', label: 'Candidates' },
  { to: '/vote', label: 'Vote' },
  { to: '/results', label: 'Results' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { voter, logout } = useElection()
  const close = () => setOpen(false)

  return (
    <nav className="navbar navbar-expand-lg navbar-dark">
      <div className="container">
        <Link className="navbar-brand" to="/" onClick={close}>
          <i className="bi bi-check2-square" aria-hidden="true"></i> E-Vote
          <span> India</span>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          aria-controls="navbarNav"
          aria-expanded={open}
          aria-label="Toggle navigation"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className={`collapse navbar-collapse${open ? ' show' : ''}`} id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-lg-center">
            {links
              .filter((l) => !(voter && (l.to === '/login' || l.to === '/signup')))
              .map((l) => (
                <li className="nav-item" key={l.to}>
                  <NavLink className="nav-link" to={l.to} end onClick={close}>
                    {l.label}
                  </NavLink>
                </li>
              ))}
            {voter && (
              <li className="nav-item d-flex align-items-center gap-2 ms-lg-3 mt-2 mt-lg-0">
                <span className="voter-chip">
                  <i className="bi bi-person-check" aria-hidden="true"></i> {voter.name || voter.id}
                </span>
                <button
                  type="button"
                  className="btn btn-sm btn-outline-light"
                  onClick={() => {
                    logout()
                    close()
                  }}
                >
                  Logout
                </button>
              </li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  )
}

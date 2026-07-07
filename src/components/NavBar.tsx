import { NavLink, useNavigate } from 'react-router-dom'
import { signOut, useSession } from '../lib/auth-client'
import './NavBar.css'

export function NavBar() {
  const { data: session } = useSession()
  const navigate = useNavigate()

  async function handleSignOut() {
    await signOut()
    navigate('/')
  }

  return (
    <header className="nav-bar">
      <div className="container nav-bar-inner">
        <NavLink to="/" className="nav-brand">
          <span className="nav-brand-icon" aria-hidden="true">
            +
          </span>
          <span className="nav-brand-text">MediBook</span>
        </NavLink>

        <nav className="nav-links" aria-label="Primary">
          <NavLink
            to="/"
            end
            className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
          >
            Departments
          </NavLink>
          <NavLink
            to="/doctors"
            className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
          >
            Find Doctors
          </NavLink>
          {session && (
            <NavLink
              to="/appointments"
              className={({ isActive }) => `nav-link ${isActive ? 'is-active' : ''}`}
            >
              My Appointments
            </NavLink>
          )}
        </nav>

        <div className="nav-auth">
          {session ? (
            <>
              <span className="nav-user" title={session.user.email}>
                {session.user.name}
              </span>
              <button type="button" className="btn btn-secondary btn-sm" onClick={handleSignOut}>
                Sign out
              </button>
            </>
          ) : (
            <NavLink to="/login" className="btn btn-primary btn-sm">
              Sign in
            </NavLink>
          )}
        </div>
      </div>
    </header>
  )
}

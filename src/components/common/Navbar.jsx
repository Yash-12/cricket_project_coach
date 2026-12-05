import { NavLink } from 'react-router-dom'
import { Home, Calendar, Zap, Users, User } from 'lucide-react'

const Navbar = () => {
  return (
    <div className="navbar-container">
      <div className="navbar-content">
        <NavLink to="/home" className="nav-link">
          {({ isActive }) => (
            <>
              <div className={`nav-highlight ${isActive ? 'active' : ''}`}></div>
              <Home className={`nav-icon ${isActive ? 'active' : ''}`} />
            </>
          )}
        </NavLink>

        <NavLink to="/classes" className="nav-link">
          {({ isActive }) => (
            <>
              <div className={`nav-highlight ${isActive ? 'active' : ''}`}></div>
              <Calendar className={`nav-icon ${isActive ? 'active' : ''}`} />
            </>
          )}
        </NavLink>

        <NavLink to="/quick-matches" className="nav-link">
          {({ isActive }) => (
            <>
              <div className={`nav-highlight ${isActive ? 'active' : ''}`}></div>
              <Zap className={`nav-icon ${isActive ? 'active' : ''}`} />
            </>
          )}
        </NavLink>

        <NavLink to="/join-requests" className="nav-link">
          {({ isActive }) => (
            <>
              <div className={`nav-highlight ${isActive ? 'active' : ''}`}></div>
              <Users className={`nav-icon ${isActive ? 'active' : ''}`} />
            </>
          )}
        </NavLink>

        <NavLink to="/profile" className="nav-link">
          {({ isActive }) => (
            <>
              <div className={`nav-highlight ${isActive ? 'active' : ''}`}></div>
              <User className={`nav-icon ${isActive ? 'active' : ''}`} />
            </>
          )}
        </NavLink>
      </div>
    </div>
  )
}

export default Navbar
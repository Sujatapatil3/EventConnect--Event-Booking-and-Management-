
import { useState, useEffect } from "react";
import {
  Link,
  NavLink,
  useNavigate,
  useLocation
} from "react-router-dom";
import { CalendarDays } from "lucide-react";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  // Get logged-in user
  const [currentUser, setCurrentUser] = useState(() =>
    JSON.parse(localStorage.getItem("currentUser") || "null")
  );

  // Refresh user information after navigation
  useEffect(() => {
    setCurrentUser(
      JSON.parse(localStorage.getItem("currentUser") || "null")
    );
  }, [location.pathname]);

  // Logout function
  function handleLogout() {
    const isAdmin = currentUser?.role === "ADMIN";

    // Remove active user session
    localStorage.removeItem("currentUser");

    setCurrentUser(null);

    alert("Logged out successfully!");

    // Redirect according to user role
    if (isAdmin) {
      navigate("/login");
    } else {
      navigate("/");
    }
  }

  const isAdmin = currentUser?.role === "ADMIN";

  // Get first letter of user's name
  const avatarLetter = currentUser?.name
    ? currentUser.name.charAt(0).toUpperCase()
    : "U";

  return (
    <nav className={isAdmin ? "navbar admin-navbar" : "navbar"}>

      {/* Logo */}
      <Link to={isAdmin ? "/admin" : "/"} className="logo">
        <CalendarDays size={28} />
        <span>EventConnect</span>

        {isAdmin && (
          <span className="admin-badge">ADMIN</span>
        )}
      </Link>

      {/* Navigation links */}
      <div className="nav-links">

        {isAdmin ? (
          <>
            <NavLink to="/admin">Dashboard</NavLink>
            <NavLink to="/admin/events">Manage Events</NavLink>
            <NavLink to="/admin/bookings">Manage Bookings</NavLink>
            <NavLink to="/admin/users">Manage Users</NavLink>
            <Link to="/">View Website</Link>
          </>
        ) : (
          <>
            <NavLink to="/">Home</NavLink>
            <NavLink to="/events">Events</NavLink>

            {currentUser && (
              <>
                <NavLink to="/user-dashboard">Dashboard</NavLink>
                <NavLink to="/my-bookings">My Bookings</NavLink>
                <NavLink to="/booking-history">Booking History</NavLink>
              </>
            )}

            <NavLink to="/about">About</NavLink>
            <NavLink to="/contact">Contact</NavLink>
          </>
        )}

      </div>

      {/* Login, signup and logout buttons */}
      <div className="nav-buttons">

        {currentUser ? (
          <>
            <div className="admin-profile">
              <span className="admin-avatar">
                {avatarLetter}
              </span>

              <span>{currentUser.name}</span>
            </div>

            <button
              className="logout-btn"
              onClick={handleLogout}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="login-btn">
              Login
            </Link>

            <Link to="/register" className="signup-btn">
              Sign Up
            </Link>
          </>
        )}

      </div>

    </nav>
  );
}

export default Navbar;

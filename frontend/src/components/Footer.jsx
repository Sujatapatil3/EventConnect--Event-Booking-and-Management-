
import { CalendarDays, Mail, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="main-footer">

      <div className="footer-container">

        {/* Website information */}
        <div className="footer-about">
          <Link to="/" className="footer-logo">
            <CalendarDays size={27} />
            EventConnect
          </Link>

          <p>
            Discover exciting events, connect with people,
            and create unforgettable memories with EventConnect.
          </p>
        </div>

        {/* Quick links */}
        <div className="footer-links">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/events">Explore Events</Link>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact Us</Link>
        </div>

        {/* Account links */}
        <div className="footer-links">
          <h3>My Account</h3>
          <Link to="/login">Login</Link>
          <Link to="/register">Create Account</Link>
          <Link to="/my-bookings">My Bookings</Link>
        </div>

        {/* Contact information */}
        <div className="footer-contact">
          <h3>Contact Us</h3>

          <p><Mail size={17} /> support@eventconnect.com</p>
          <p><Phone size={17} /> +91 90005 40000</p>
          <p><MapPin size={17} /> Maharashtra, India</p>
        </div>

      </div>

      {/* Copyright */}
      <div className="footer-bottom">
        <p>© 2026 EventConnect. All rights reserved.</p>
        <p>Made with ♥ for event lovers.</p>
      </div>

    </footer>
  );
}

export default Footer;

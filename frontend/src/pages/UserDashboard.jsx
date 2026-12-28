
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Ticket,
  CheckCircle,
  XCircle,
  IndianRupee,
  CalendarDays,
  MapPin,
  ArrowRight,
  Compass
} from "lucide-react";

function UserDashboard() {

  // Get bookings saved in browser storage
  const [bookings] = useState(() =>
    JSON.parse(localStorage.getItem("bookings") || "[]")
  );

  // Get current logged-in user
  const currentUser = JSON.parse(
    localStorage.getItem("currentUser") || "null"
  );

  // Show only bookings belonging to the logged-in user
  const userBookings = bookings.filter(
    (booking) =>
      booking.email?.toLowerCase() ===
      currentUser?.email?.toLowerCase()
  );

  // Calculate dashboard statistics
  const totalBookings = userBookings.length;

  const confirmedBookings = userBookings.filter(
    (booking) => booking.status === "Confirmed"
  ).length;

  const cancelledBookings = userBookings.filter(
    (booking) => booking.status === "Cancelled"
  ).length;

  // Calculate amount from confirmed bookings only
  const totalAmount = userBookings
    .filter((booking) => booking.status === "Confirmed")
    .reduce(
      (total, booking) => total + Number(booking.totalPrice || 0),
      0
    );

  // Show latest five bookings
  const recentBookings = [...userBookings]
    .sort((a, b) =>
      b.bookingId.localeCompare(a.bookingId)
    )
    .slice(0, 5);

  return (
    <div className="user-dashboard">

      {/* Dashboard heading */}
      <div className="user-dashboard-heading">
        <span className="eyebrow">EVENTCONNECT</span>

        <h1>
          Welcome, {currentUser?.name || "User"}!
        </h1>

        <p>
          Manage your event bookings and explore upcoming experiences.
        </p>
      </div>

      {/* Dashboard statistics */}
      <div className="user-stats-grid">

        <div className="user-stat-card">
          <div className="user-stat-icon">
            <Ticket />
          </div>
          <h3>Total Bookings</h3>
          <h2>{totalBookings}</h2>
        </div>

        <div className="user-stat-card">
          <div className="user-stat-icon">
            <CheckCircle />
          </div>
          <h3>Confirmed</h3>
          <h2>{confirmedBookings}</h2>
        </div>

        <div className="user-stat-card">
          <div className="user-stat-icon">
            <XCircle />
          </div>
          <h3>Cancelled</h3>
          <h2>{cancelledBookings}</h2>
        </div>

        <div className="user-stat-card">
          <div className="user-stat-icon">
            <IndianRupee />
          </div>
          <h3>Booking Amount</h3>
          <h2>₹{totalAmount}</h2>
        </div>

      </div>

      {/* Quick action links */}
      <div className="user-quick-actions">

        <Link to="/events" className="user-action-card">
          <Compass size={22} />
          <div>
            <h3>Explore Events</h3>
            <p>Discover your next experience.</p>
          </div>
          <ArrowRight size={20} />
        </Link>

        <Link to="/my-bookings" className="user-action-card">
          <Ticket size={22} />
          <div>
            <h3>My Bookings</h3>
            <p>View and manage your tickets.</p>
          </div>
          <ArrowRight size={20} />
        </Link>

      </div>

      {/* Recent bookings */}
      <div className="user-recent-bookings">

        <div className="user-section-heading">
          <div>
            <h2>Recent Bookings</h2>
            <p>Your latest event reservations.</p>
          </div>

          <Link to="/booking-history">
            View All <ArrowRight size={16} />
          </Link>
        </div>

        {recentBookings.length === 0 ? (

          <div className="user-empty-bookings">
            <Ticket size={40} />
            <h3>No bookings yet</h3>
            <p>Explore events and book your first ticket!</p>
            <Link to="/events">Explore Events</Link>
          </div>

        ) : (

          <div className="user-booking-list">

            {recentBookings.map((booking) => (

              <div className="user-booking-item" key={booking.bookingId}>

                <div className="user-booking-icon">
                  <CalendarDays size={22} />
                </div>

                <div className="user-booking-info">
                  <h3>{booking.eventName}</h3>

                  <p>
                    <MapPin size={15} />
                    {booking.location}
                  </p>

                  <span>
                    Booking ID: {booking.bookingId}
                  </span>
                </div>

                <div className="user-booking-right">
                  <strong>₹{booking.totalPrice}</strong>

                  <span className={
                    booking.status === "Confirmed"
                      ? "booking-status-confirmed"
                      : "booking-status-cancelled"
                  }>
                    {booking.status}
                  </span>

                  <Link to={`/booking-details/${booking.bookingId}`}>
                    Details
                  </Link>
                </div>

              </div>

            ))}

          </div>

        )}

      </div>

    </div>
  );
}

export default UserDashboard;

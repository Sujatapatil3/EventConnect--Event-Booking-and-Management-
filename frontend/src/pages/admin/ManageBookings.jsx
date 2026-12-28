
import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  Users,
  CalendarDays,
  Ticket,
  LayoutDashboard,
  Globe,
  LogOut,
  XCircle
} from "lucide-react";

// Import shared cancellation function
import { cancelBooking } from "../../data/bookingStorage";

export default function ManageBookings() {
  const navigate = useNavigate();

  // Load all bookings
  const [bookings, setBookings] = useState(() =>
    JSON.parse(localStorage.getItem("bookings") || "[]")
  );

  // Cancel a booking
  function handleCancel(bookingId) {

    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this booking?"
    );

    if (!confirmCancel) return;

    // Cancel booking and restore seats
    const result = cancelBooking(bookingId);

    if (result) {
      // Reload bookings from browser storage
      const updatedBookings = JSON.parse(
        localStorage.getItem("bookings") || "[]"
      );

      setBookings(updatedBookings);

      alert("Booking cancelled successfully. Seats have been restored.");
    }
  }

  // Admin logout
  function handleAdminLogout() {
    localStorage.removeItem("currentUser");
    navigate("/login");
  }

  return (
    <section className="admin-layout">

      {/* Admin Sidebar */}
      <aside className="admin-sidebar">

        <div className="admin-sidebar-profile">
          <div className="admin-profile-avatar">
            <Users size={24} />
          </div>

          <div>
            <h4>Administrator</h4>
            <span>ADMIN</span>
          </div>
        </div>

        <div className="sidebar-heading">ADMIN MENU</div>

        <NavLink to="/admin" end className="sidebar-link">
          <LayoutDashboard size={19} />
          Dashboard
        </NavLink>

        <NavLink to="/admin/events" className="sidebar-link">
          <CalendarDays size={19} />
          Manage Events
        </NavLink>

        <NavLink to="/admin/bookings" className="sidebar-link">
          <Ticket size={19} />
          Manage Bookings
        </NavLink>

        <NavLink to="/admin/users" className="sidebar-link">
          <Users size={19} />
          Manage Users
        </NavLink>

        <div className="sidebar-divider"></div>

        <Link to="/" className="sidebar-link">
          <Globe size={19} />
          View Website
        </Link>

        <button
          className="sidebar-link sidebar-logout"
          onClick={handleAdminLogout}
        >
          <LogOut size={19} />
          Logout
        </button>

      </aside>

      {/* Main Content */}
      <div className="admin-main-content">

        <div className="manage-events-heading">
          <div>
            <span>EVENTCONNECT ADMIN</span>
            <h1>Manage Bookings</h1>
            <p>View and manage all customer bookings.</p>
          </div>
        </div>

        {/* Booking Summary */}
        <div className="admin-booking-summary">
          <div>
            <p>Total Bookings</p>
            <h2>{bookings.length}</h2>
          </div>

          <div>
            <p>Confirmed</p>
            <h2>
              {bookings.filter(
                (b) => b.status === "Confirmed"
              ).length}
            </h2>
          </div>

          <div>
            <p>Cancelled</p>
            <h2>
              {bookings.filter(
                (b) => b.status === "Cancelled"
              ).length}
            </h2>
          </div>
        </div>

        {/* Booking List */}
        <div className="manage-bookings-container">
          <h2>All Customer Bookings</h2>

          {bookings.length > 0 ? (
            <div className="booking-table-wrapper">
              <table className="admin-booking-table">
                <thead>
                  <tr>
                    <th>Booking ID</th>
                    <th>Customer</th>
                    <th>Event</th>
                    <th>Tickets</th>
                    <th>Amount</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {bookings.map((booking) => (
                    <tr key={booking.bookingId}>
                      <td>{booking.bookingId}</td>

                      <td>
                        <strong>{booking.customerName}</strong>
                        <small>{booking.email}</small>
                      </td>

                      <td>{booking.eventName}</td>
                      <td>{booking.quantity}</td>
                      <td>₹{booking.totalPrice}</td>

                      <td>
                        <span className={
                          booking.status === "Cancelled"
                            ? "admin-status cancelled"
                            : "admin-status confirmed"
                        }>
                          {booking.status}
                        </span>
                      </td>

                      <td>
                        {booking.status !== "Cancelled" ? (
                          <button
                            className="admin-cancel-btn"
                            onClick={() =>
                              handleCancel(booking.bookingId)
                            }
                          >
                            <XCircle size={15} />
                            Cancel
                          </button>
                        ) : (
                          <span className="already-cancelled">
                            Cancelled
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="empty-bookings">
              <Ticket size={45} />
              <h2>No Bookings Yet</h2>
              <p>Customer bookings will appear here.</p>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}

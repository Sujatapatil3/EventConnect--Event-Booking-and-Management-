
import { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";

import {
  LogOut,
  Users,
  CalendarDays,
  Ticket,
  CheckCircle,
  XCircle,
  LayoutDashboard,
  Globe,
  MessageSquare,
  Clock,
  ArrowRight
} from "lucide-react";

import API from "../../services/api";
import { getEvents } from "../../data/eventStorage";

export default function AdminDashboard() {
  const [bookings, setBookings] = useState([]);
  const [totalUsers, setTotalUsers] = useState(0);
  const [totalEvents, setTotalEvents] = useState(0);
  const [inquiries, setInquiries] = useState([]);

  const navigate = useNavigate();

  // Admin logout
  function handleAdminLogout() {
    localStorage.removeItem("currentUser");
    localStorage.removeItem("token");
    navigate("/login");
  }

  // Load dashboard data
useEffect(() => {
  fetchBookings();
  fetchInquiries();
  fetchTotalUsers();
  fetchTotalEvents();
}, []);

  // Fetch all bookings from backend
  async function fetchBookings() {
    try {
      const response = await API.get("/bookings/admin/all");
      setBookings(response.data);
    } catch (error) {
      console.error("Error loading bookings:", error);
    }
  }

  // Fetch inquiries from backend
  async function fetchInquiries() {
    try {
      const response = await API.get("/inquiries/admin/all");
      setInquiries(response.data);
    } catch (error) {
      console.error("Error loading inquiries:", error);
    }
  }

  // Fetch registered users from backend
async function fetchTotalUsers() {
  try {
    const response = await API.get("/users/admin/all");
    setTotalUsers(response.data.length);
  } catch (error) {
    console.error("Error loading users:", error);
  }
}

// Fetch all events, including inactive events
async function fetchTotalEvents() {
  try {
    const response = await API.get("/events/admin/all");
    setTotalEvents(response.data.length);
  } catch (error) {
    console.error("Error loading events:", error);
  }
}

  // Calculate booking statistics
  const totalBookings = bookings.length;

  const confirmedBookings = bookings.filter(
    (booking) => booking.status?.toUpperCase() === "CONFIRMED"
  ).length;

  const cancelledBookings = bookings.filter(
    (booking) => booking.status?.toUpperCase() === "CANCELLED"
  ).length;

  // Calculate revenue from confirmed bookings only
  const totalRevenue = bookings
    .filter(
      (booking) => booking.status?.toUpperCase() === "CONFIRMED"
    )
    .reduce(
      (total, booking) => total + Number(booking.totalPrice || 0),
      0
    );

  // Inquiry statistics
  const pendingInquiries = inquiries.filter(
    (inquiry) => inquiry.status?.toUpperCase() !== "RESOLVED"
  ).length;

  const totalInquiries = inquiries.length;

  // Format date as DD-MM-YYYY and time as 12-hour AM/PM
  function formatBookingDate(dateValue) {
    if (!dateValue) return "Date not available";

    return new Date(dateValue).toLocaleString("en-IN", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true
    });
  }

  // Dashboard cards
  const stats = [
    { title: "Total Users", value: totalUsers, icon: Users },
    { title: "Total Events", value: totalEvents, icon: CalendarDays },
    { title: "Total Bookings", value: totalBookings, icon: Ticket },
    { title: "Confirmed", value: confirmedBookings, icon: CheckCircle },
    { title: "Cancelled", value: cancelledBookings, icon: XCircle },
    { title: "Booking Amount", value: `₹${totalRevenue}`, icon: Ticket }
  ];

  // Show latest five bookings
  const recentBookings = [...bookings]
    .sort(
      (a, b) =>
        new Date(b.bookingDate || 0) - new Date(a.bookingDate || 0)
    )
    .slice(0, 5);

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

        <div className="sidebar-heading">
          <span>ADMIN MENU</span>
        </div>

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

        <NavLink to="/admin/inquiries" className="sidebar-link">
          <MessageSquare size={19} />
          Manage Inquiries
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

      {/* Main Dashboard Content */}
      <div className="admin-main-content">

        <div className="admin-heading">
          <span>EVENTCONNECT ADMIN</span>
          <h1>Dashboard Overview</h1>
          <p>Monitor your event booking activity.</p>
        </div>

        {/* Statistics Cards */}
        <div className="admin-stats-grid">
          {stats.map((item, index) => {
            const Icon = item.icon;

            return (
              <div className="admin-stat-card" key={index}>
                <div className="admin-stat-icon">
                  <Icon size={25} />
                </div>

                <p>{item.title}</p>
                <h2>{item.value}</h2>
              </div>
            );
          })}
        </div>

        {/* Manage Inquiries Dashboard Card */}
        <Link
          to="/admin/inquiries"
          className="admin-inquiry-dashboard-card"
        >
          <div className="admin-inquiry-icon">
            <MessageSquare size={28} />
          </div>

          <div className="admin-inquiry-info">
            <h2>Manage Inquiries</h2>
            <p>View and manage messages submitted through Contact Us.</p>

            <span>{totalInquiries} Total Inquiries</span>
          </div>

          <div className="admin-inquiry-pending">
            <Clock size={19} />
            <strong>{pendingInquiries} Pending</strong>
          </div>

          <ArrowRight size={22} />
        </Link>

        {/* Recent Bookings */}
        <div className="admin-recent-bookings">
          <h2>Recent Bookings</h2>

          {recentBookings.length > 0 ? (
            recentBookings.map((booking) => (
              <div className="admin-booking-row" key={booking.id}>
                <div>
                  <h4>{booking.bookingReference}</h4>

                  <p>
                    Event ID: {booking.eventId} · User ID: {booking.userId}
                  </p>

                  <small>
                    {formatBookingDate(booking.bookingDate)}
                  </small>
                </div>

                <span>{booking.status}</span>

                <strong>₹{booking.totalPrice}</strong>
              </div>
            ))
          ) : (
            <p>No bookings available yet.</p>
          )}
        </div>

      </div>
    </section>
  );
}


import { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  MessageSquare, LayoutDashboard, CalendarDays,
  Ticket, Users, Globe, LogOut, Trash2,
  CheckCircle, Clock, Mail
} from "lucide-react";

import API from "../../services/api";

// Format date and time for display
function formatDateTime(dateValue) {
  if (!dateValue) return "Not available";

  const date = new Date(dateValue);

  return date.toLocaleString("en-IN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true
  });
}

export default function ManageInquiries() {
  const navigate = useNavigate();

  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load inquiries from backend
  useEffect(() => {
    fetchInquiries();
  }, []);

  async function fetchInquiries() {
    try {
      setLoading(true);

      const response = await API.get("/inquiries/admin/all");
      setInquiries(response.data);

    } catch (error) {
      console.error("Error loading inquiries:", error);
      alert("Unable to load inquiries. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  // Change inquiry status
  async function handleStatusChange(id, status) {
    try {
      await API.patch(`/inquiries/admin/${id}/status`, {
        status: status
      });

      alert(`Inquiry marked as ${status.toLowerCase()}!`);

      await fetchInquiries();

    } catch (error) {
      console.error("Error updating inquiry:", error);

      alert(
        error.response?.data?.message ||
        "Unable to update inquiry status."
      );
    }
  }

  // Delete inquiry
  async function handleDelete(id) {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this inquiry?"
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/inquiries/admin/${id}`);

      alert("Inquiry deleted successfully!");

      await fetchInquiries();

    } catch (error) {
      console.error("Error deleting inquiry:", error);
      alert("Unable to delete inquiry.");
    }
  }

  // Admin logout
  function handleAdminLogout() {
    localStorage.removeItem("currentUser");
    localStorage.removeItem("token");
    navigate("/login");
  }

  // Count pending inquiries
  const pendingCount = inquiries.filter(
    (item) => item.status !== "RESOLVED"
  ).length;

  const resolvedCount = inquiries.filter(
    (item) => item.status === "RESOLVED"
  ).length;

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

      {/* Manage Inquiries Content */}
      <div className="admin-main-content">

        <div className="manage-events-heading">
          <div>
            <span>EVENTCONNECT ADMIN</span>
            <h1>Manage Inquiries</h1>
            <p>View and manage messages submitted through Contact Us.</p>
          </div>
        </div>

        {/* Inquiry Summary */}
        <div className="inquiry-summary">

          <div className="inquiry-summary-card">
            <MessageSquare size={24} />
            <div>
              <h3>{inquiries.length}</h3>
              <p>Total Inquiries</p>
            </div>
          </div>

          <div className="inquiry-summary-card">
            <Clock size={24} />
            <div>
              <h3>{pendingCount}</h3>
              <p>Pending</p>
            </div>
          </div>

          <div className="inquiry-summary-card">
            <CheckCircle size={24} />
            <div>
              <h3>{resolvedCount}</h3>
              <p>Resolved</p>
            </div>
          </div>

        </div>

        {/* Inquiry List */}
        <div className="admin-events-list">

          {loading ? (
            <p>Loading inquiries...</p>
          ) : inquiries.length === 0 ? (
            <div className="no-inquiries">
              <MessageSquare size={40} />
              <h3>No Inquiries Yet</h3>
              <p>Contact form submissions will appear here.</p>
            </div>
          ) : (

            inquiries.map((inquiry) => {

              const isResolved = inquiry.status === "RESOLVED";

              return (
                <div className="admin-inquiry-card" key={inquiry.id}>

                  <div className="inquiry-card-top">

                    <div>
                      <span className="event-category-label">
                        Inquiry #{inquiry.id}
                      </span>

                      <span className={
                        isResolved
                          ? "event-active-badge"
                          : "event-inactive-badge"
                      }>
                        {isResolved ? "Resolved" : "Pending"}
                      </span>
                    </div>

                    <small>
                      {formatDateTime(inquiry.submittedAt)}
                    </small>

                  </div>

                  <h3>{inquiry.subject}</h3>

                  <p className="inquiry-sender">
                    <Users size={16} />
                    {inquiry.name}
                  </p>

                  <p className="inquiry-email">
                    <Mail size={16} />
                    {inquiry.email}
                  </p>

                  <div className="inquiry-message">
                    {inquiry.message}
                  </div>

                  <div className="inquiry-actions">

                    <button
                      className="event-status-btn"
                      disabled={isResolved}
                      onClick={() =>
                        handleStatusChange(inquiry.id, "RESOLVED")
                      }
                    >
                      <CheckCircle size={16} />
                      {isResolved ? "Resolved" : "Mark Resolved"}
                    </button>

                    <button
                      className="inquiry-delete-btn"
                      onClick={() => handleDelete(inquiry.id)}
                    >
                      <Trash2 size={16} />
                      Delete
                    </button>

                  </div>

                </div>
              );
            })
          )}

        </div>

      </div>
    </section>
  );
}

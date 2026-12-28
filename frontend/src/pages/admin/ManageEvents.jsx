
import { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  Plus, Pencil, Trash2, CalendarDays, MapPin, Users,
  LayoutDashboard, Ticket, Globe, LogOut
} from "lucide-react";

import API from "../../services/api";

// Convert YYYY-MM-DD into DD-MM-YYYY
function formatDate(date) {
  if (!date) return "";

  const [year, month, day] = date.substring(0, 10).split("-");
  return `${day}-${month}-${year}`;
}

// Convert backend time into AM/PM format
function formatTime(time) {
  if (!time) return "Not specified";

  const [hour, minute] = time.split(":");
  const date = new Date();
  date.setHours(Number(hour), Number(minute), 0);

  return date.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true
  });
}

// Generate time options in 30-minute intervals
const timeOptions = [];

for (let hour = 0; hour < 24; hour++) {
  for (let minute of [0, 30]) {
    const value =
      String(hour).padStart(2, "0") + ":" +
      String(minute).padStart(2, "0");

    timeOptions.push({
      value,
      label: formatTime(value)
    });
  }
}

export default function ManageEvents() {
  const navigate = useNavigate();

  const [events, setEvents] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Empty form values
  const emptyForm = {
    name: "",
    category: "Music",
    date: "",
    location: "",
    price: "",
    seats: "",
    time: "18:00",
    description: "",
    image: "",
    isActive: true
  };

  const [formData, setFormData] = useState(emptyForm);

  // Load all events from backend
  useEffect(() => {
    fetchEvents();
  }, []);

  async function fetchEvents() {
    try {
      setLoading(true);

      const response = await API.get("/events/admin/all");
      setEvents(response.data);
    } catch (error) {
      console.error("Error loading events:", error);
      alert("Unable to load events. Please check the backend.");
    } finally {
      setLoading(false);
    }
  }

  // Update form fields
  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value
    }));
  }

  // Open add form
  function handleAdd() {
    setEditId(null);
    setFormData(emptyForm);
    setShowForm(true);
  }

  // Open edit form
  function handleEdit(event) {
    setEditId(event.id);

    setFormData({
      name: event.name || "",
      category: event.category || "Music",
      date: event.date || "",
      location: event.location || "",
      price: event.price ?? "",
      seats: event.capacity ?? event.seats ?? "",
      time: event.time ? event.time.substring(0, 5) : "18:00",
      description: event.description || "",
      image: event.image || "",
      isActive: event.active ?? event.isActive ?? true
    });

    setShowForm(true);
  }

  // Save new or edited event
  async function handleSubmit(e) {
    e.preventDefault();

    try {
      setSaving(true);

      const eventData = {
        name: formData.name.trim(),
        category: formData.category,
        date: formData.date,
        time: `${formData.time}:00`,
        location: formData.location.trim(),
        description: formData.description.trim(),
        price: Number(formData.price),
        capacity: Number(formData.seats),
        image: formData.image.trim() ||
          "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=700",
        active: formData.isActive
      };

      if (editId !== null) {
        await API.put(`/events/${editId}`, eventData);
        alert("Event updated successfully!");
      } else {
        await API.post("/events", eventData);
        alert("Event added successfully!");
      }

      setShowForm(false);
      setEditId(null);
      setFormData(emptyForm);

      await fetchEvents();

    } catch (error) {
      console.error("Error saving event:", error);

      alert(
        error.response?.data?.message ||
        "Unable to save event. Please try again."
      );
    } finally {
      setSaving(false);
    }
  }

  // Delete event
  async function handleDelete(id) {
    if (!window.confirm("Are you sure you want to delete this event?")) {
      return;
    }

    try {
      await API.delete(`/events/${id}`);
      alert("Event deleted successfully!");
      await fetchEvents();
    } catch (error) {
      console.error("Error deleting event:", error);
      alert("Unable to delete event. Please try again.");
    }
  }

  // Activate or deactivate event
  async function handleToggleStatus(event) {
    const newStatus = !(event.active ?? event.isActive);

    try {
      await API.patch(`/events/${event.id}/status`, null, {
        params: {
          active: newStatus
        }
      });

      await fetchEvents();
    } catch (error) {
      console.error("Error updating event status:", error);
      alert("Unable to update event status. Please try again.");
    }
  }

  // Admin logout
  function handleAdminLogout() {
    localStorage.removeItem("currentUser");
    localStorage.removeItem("token");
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

      {/* Manage Events Content */}
      <div className="admin-main-content">

        <div className="manage-events-heading">
          <div>
            <span>EVENTCONNECT ADMIN</span>
            <h1>Manage Events</h1>
            <p>Create, update and manage platform events.</p>
          </div>

          <button className="add-event-btn" onClick={handleAdd}>
            <Plus size={18} />
            Add Event
          </button>
        </div>

        {/* Add / Edit Event Form */}
        {showForm && (
          <form className="admin-event-form" onSubmit={handleSubmit}>
            <h2>{editId !== null ? "Edit Event" : "Add New Event"}</h2>

            <label>Event Name</label>
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter event name"
              required
            />

            <label>Category</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
            >
              <option>Music</option>
              <option>Technology</option>
              <option>Arts</option>
              <option>Sports</option>
              <option>Business</option>
              <option>Lifestyle</option>
            </select>

            <label>Date</label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
            />

            <label>Location</label>
            <input
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="Enter city"
              required
            />

            <label>Ticket Price (₹)</label>
            <input
              type="number"
              name="price"
              min="0"
              value={formData.price}
              onChange={handleChange}
              required
            />

            <label>Available Seats</label>
            <input
              type="number"
              name="seats"
              min="1"
              value={formData.seats}
              onChange={handleChange}
              required
            />

            <label>Event Time (AM / PM)</label>
            <select
              name="time"
              value={formData.time}
              onChange={handleChange}
              required
            >
              {timeOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>

            <label>Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe your event"
              required
            />

            <label>Image URL (optional)</label>
            <input
              name="image"
              value={formData.image}
              onChange={handleChange}
              placeholder="Paste image URL"
            />

            <button
              type="submit"
              className="add-event-btn"
              disabled={saving}
            >
              {saving
                ? "Saving..."
                : editId !== null
                  ? "Update Event"
                  : "Save Event"}
            </button>

            <button
              type="button"
              className="cancel-form-btn"
              onClick={() => {
                setShowForm(false);
                setEditId(null);
                setFormData(emptyForm);
              }}
            >
              Cancel
            </button>
          </form>
        )}

        {/* Event List */}
        <div className="admin-events-list">

          {loading ? (
            <p>Loading events...</p>
          ) : events.length === 0 ? (
            <p>No events found. Click Add Event to create one.</p>
          ) : (
            events.map((event) => {
              const isActive = event.active ?? event.isActive ?? true;
              const seats = event.capacity ?? event.seats;

              return (
                <div className="admin-event-card" key={event.id}>

                  <div>
                    <span className="event-category-label">
                      {event.category}
                    </span>

                    <span
                      className={
                        !isActive
                          ? "event-inactive-badge"
                          : "event-active-badge"
                      }
                    >
                      {isActive ? "Active" : "Inactive"}
                    </span>

                    <h3>{event.name}</h3>

                    <p>
                      <CalendarDays size={16} />
                      {formatDate(event.date)}
                    </p>

                    <p>
                      <MapPin size={16} />
                      {event.location}
                    </p>

                    <p>
                      Event Time: {formatTime(event.time)}
                    </p>

                    <strong>
                      ₹{event.price} · {seats} seats
                    </strong>
                  </div>

                  <div className="admin-event-actions">

                    <button
                      className="event-status-btn"
                      onClick={() => handleToggleStatus(event)}
                    >
                      {isActive ? "Deactivate" : "Activate"}
                    </button>

                    <button onClick={() => handleEdit(event)}>
                      <Pencil size={17} /> Edit
                    </button>

                    <button onClick={() => handleDelete(event.id)}>
                      <Trash2 size={17} /> Delete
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


import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  Users,
  CalendarDays,
  Ticket,
  LayoutDashboard,
  Globe,
  LogOut,
  Trash2,
  Search
} from "lucide-react";

export default function ManageUsers() {
  const navigate = useNavigate();

  // Load registered users
  const [users, setUsers] = useState(() =>
    JSON.parse(localStorage.getItem("users") || "[]")
  );

  const [search, setSearch] = useState("");

  // Delete a user
  function handleDelete(id) {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this user?"
    );

    if (!confirmDelete) return;

    const updatedUsers = users.filter((user) => user.id !== id);

    setUsers(updatedUsers);
    localStorage.setItem("users", JSON.stringify(updatedUsers));
  }

  // Search users by name or email
  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase()) ||
    user.email.toLowerCase().includes(search.toLowerCase())
  );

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

      {/* Manage Users Content */}
      <div className="admin-main-content">

        <div className="admin-heading">
          <span>EVENTCONNECT ADMIN</span>
          <h1>Manage Users</h1>
          <p>View and manage registered users.</p>
        </div>

        {/* Total Users */}
        <div className="users-count">
          <Users size={25} />
          <div>
            <p>Total Registered Users</p>
            <h2>{users.length}</h2>
          </div>
        </div>

        {/* Search Users */}
        <div className="users-search">
          <Search size={20} />
          <input
            type="text"
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Users Table */}
        {filteredUsers.length > 0 ? (
          <div className="users-table">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Role</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredUsers.map((user) => (
                  <tr key={user.id}>
                    <td><strong>{user.name}</strong></td>
                    <td>{user.email}</td>
                    <td>{user.phone}</td>
                    <td>
                      <span className="user-role-badge">
                        {user.role || "USER"}
                      </span>
                    </td>
                    <td>
                      <button
                        className="delete-user-btn"
                        onClick={() => handleDelete(user.id)}
                      >
                        <Trash2 size={16} />
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="no-users">
            <Users size={40} />
            <h3>No users found</h3>
            <p>Try another search or register a new user.</p>
          </div>
        )}

      </div>
    </section>
  );
}

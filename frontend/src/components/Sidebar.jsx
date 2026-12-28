import { NavLink } from 'react-router-dom'

export default function Sidebar({ admin = false }) {
  return (
    <aside className="sidebar">
      <h3>{admin ? 'Admin panel' : 'My account'}</h3>
      {(admin
        ? [['/admin', 'Dashboard'], ['/admin/events', 'Manage events'], ['/admin/bookings', 'Manage bookings'], ['/admin/users', 'Users']]
        : [['/dashboard', 'Dashboard'], ['/my-bookings', 'My bookings'], ['/booking-history', 'Booking history']]
      ).map(([to, label]) => <NavLink key={to} to={to}>{label}</NavLink>)}
    </aside>
  )
}

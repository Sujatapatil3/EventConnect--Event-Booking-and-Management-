 
// import { Navigate, Route, Routes } from 'react-router-dom'

import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ProtectedRoute from './components/ProtectedRoute'

import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Events from './pages/Events'
import EventDetails from './pages/EventDetails'
import Register from './pages/Register'
import Login from './pages/Login'
import Booking from './pages/Booking'
import BookingConfirmation from './pages/BookingConfirmation'
import MyBookings from './pages/MyBookings'
import BookingHistory from './pages/BookingHistory'
import UserDashboard from './pages/UserDashboard'
import BookingDetails from './pages/BookingDetails'

import AdminDashboard from './pages/admin/AdminDashboard'
import ManageEvents from './pages/admin/ManageEvents'
import EventForm from './pages/admin/EventForm'
import ManageBookings from './pages/admin/ManageBookings'
import ManageUsers from './pages/admin/ManageUsers'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import ManageInquiries from "./pages/admin/ManageInquiries.jsx";


export default function App() {

   const location = useLocation();
  const isAdminPage = location.pathname.startsWith("/admin");

  return (
    
    <>
      {!isAdminPage && <Navbar />}

      <main className="page-container">
        <Routes>
          {/* Public Pages */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/events" element={<Events />} />
          <Route path="/events/:id" element={<EventDetails />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />

          {/* User Pages */}
          <Route path="/booking/:eventId" element={
            <ProtectedRoute>
              <Booking />
            </ProtectedRoute>
          } />

          <Route path="/booking-confirmation" element={
            <ProtectedRoute>
              <BookingConfirmation />
            </ProtectedRoute>
          } />

          <Route path="/my-bookings" element={
            <ProtectedRoute>
              <MyBookings />
            </ProtectedRoute>
          } />

          <Route path="/booking-history" element={
            <ProtectedRoute>
              <BookingHistory />
            </ProtectedRoute>
          } />

          <Route path="/booking-details/:bookingId" element={
            <ProtectedRoute>
              <BookingDetails />
            </ProtectedRoute>
          } />

          <Route path="/dashboard" element={
            <ProtectedRoute>
              <UserDashboard />
            </ProtectedRoute>
          } />

          {/* Admin Pages */}
          <Route path="/admin" element={
            <ProtectedRoute requiredRole="ADMIN">
              <AdminDashboard />
            </ProtectedRoute>
          } />

          <Route path="/admin/events" element={
            <ProtectedRoute requiredRole="ADMIN">
              <ManageEvents />
            </ProtectedRoute>
          } />

          <Route path="/admin/events/new" element={
            <ProtectedRoute requiredRole="ADMIN">
              <EventForm />
            </ProtectedRoute>
          } />

          <Route path="/admin/events/:id/edit" element={
            <ProtectedRoute requiredRole="ADMIN">
              <EventForm />
            </ProtectedRoute>
          } />

          <Route path="/admin/bookings" element={
            <ProtectedRoute requiredRole="ADMIN">
              <ManageBookings />
            </ProtectedRoute>
          } />

          <Route path="/admin/users" element={
            <ProtectedRoute requiredRole="ADMIN">
              <ManageUsers />
            </ProtectedRoute>
          } />

          <Route path="/admin/inquiries" element={<ManageInquiries />} />

          {/* Unknown Page */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer />
    </>
  )
}

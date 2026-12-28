
import { Link, useParams } from "react-router-dom";
import { CalendarDays, MapPin, Ticket } from "lucide-react";

function BookingDetails() {
  const { bookingId } = useParams();

  const bookings = JSON.parse(localStorage.getItem("bookings") || "[]");

  const booking = bookings.find(
    (item) => item.bookingId === bookingId
  );

  if (!booking) {
    return <h2 className="booking-error">Booking not found!</h2>;
  }

  return (
    <div className="my-bookings-page">
      <div className="my-bookings-heading">
        <span>BOOKING INFORMATION</span>
        <h1>Booking Details</h1>
      </div>

      <div className="my-booking-card">
        <div className="my-booking-top">
          <h2>{booking.eventName}</h2>
          <span className="booking-status">{booking.status}</span>
        </div>

        <div className="my-booking-details">
          <p><Ticket size={18} /> Booking ID: {booking.bookingId}</p>
          <p><CalendarDays size={18} /> {booking.date}</p>
          <p><MapPin size={18} /> {booking.location}</p>
        </div>

        <hr />

        <h3>Customer Information</h3>
        <p>Name: {booking.customerName}</p>
        <p>Email: {booking.email}</p>
        <p>Phone: {booking.phone}</p>

        <hr />

        <p>Tickets: {booking.quantity}</p>
        <h2>Total Amount: ₹{booking.totalPrice}</h2>

        <Link to="/booking-history" className="explore-booking-btn">
          Back to Booking History
        </Link>
      </div>
    </div>
  );
}

export default BookingDetails;

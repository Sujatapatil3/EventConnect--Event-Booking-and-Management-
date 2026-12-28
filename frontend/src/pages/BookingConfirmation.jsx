
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  CheckCircle,
  CalendarDays,
  MapPin,
  Ticket
} from "lucide-react";

import API from "../services/api";

// Format date as DD-MM-YYYY
function formatDate(dateValue) {
  if (!dateValue) return "Date not available";

  const [year, month, day] = dateValue.substring(0, 10).split("-");
  return `${day}-${month}-${year}`;
}

// Format time as 12-hour AM/PM
function formatTime(timeValue) {
  if (!timeValue) return "Time not available";

  const [hours, minutes] = timeValue.split(":").map(Number);
  const date = new Date();
  date.setHours(hours, minutes, 0, 0);

  return date.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true
  });
}

function BookingConfirmation() {
  const [booking, setBooking] = useState(null);
  const [event, setEvent] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const currentUser = JSON.parse(
    localStorage.getItem("currentUser") || "null"
  );

  // Load actual booking details from MySQL
  useEffect(() => {
    async function fetchBookingDetails() {
      try {
        const savedBooking = JSON.parse(
          localStorage.getItem("latestBooking") || "null"
        );

        if (!savedBooking?.id) {
          setError("No booking details found.");
          return;
        }

        // Fetch booking from backend
        const bookingResponse = await API.get(
          `/bookings/${savedBooking.id}`
        );

        setBooking(bookingResponse.data);

        // Fetch associated event details
        const eventResponse = await API.get(
          `/events/${bookingResponse.data.eventId}`
        );

        setEvent(eventResponse.data);

      } catch (err) {
        console.error("Error loading confirmation:", err);
        setError(
          "Unable to load booking details. Please try again."
        );
      } finally {
        setIsLoading(false);
      }
    }

    fetchBookingDetails();
  }, []);

  // Loading screen
  if (isLoading) {
    return (
      <div className="confirmation-page">
        <h2>Loading booking confirmation...</h2>
      </div>
    );
  }

  // Error screen
  if (error || !booking) {
    return (
      <div className="confirmation-page">
        <h2>{error || "No booking details found."}</h2>
        <Link to="/my-bookings">View My Bookings</Link>
      </div>
    );
  }

  return (
    <div className="confirmation-page">

      <div className="confirmation-card">

        <CheckCircle size={65} className="success-icon" />

        <h1>Booking Confirmed!</h1>

        <p className="success-message">
          Thank you, {currentUser?.name || "Customer"}!
          Your booking was successful.
        </p>

        {/* Display actual backend booking reference */}
        <div className="booking-id">
          Booking ID:{" "}
          <strong>
            {booking.bookingReference || booking.id}
          </strong>
        </div>

        <div className="confirmation-details">

          <h2>Booking Details</h2>

          <p>
            <Ticket size={18} />
            <strong>Event:</strong> {event?.name || "Not available"}
          </p>

          <p>
            <CalendarDays size={18} />
            <strong>Date:</strong> {formatDate(event?.date)}
          </p>

          <p>
            <CalendarDays size={18} />
            <strong>Time:</strong> {formatTime(event?.time)}
          </p>

          <p>
            <MapPin size={18} />
            <strong>Location:</strong> {event?.location || "Not available"}
          </p>

          <p>
            <strong>Customer:</strong> {currentUser?.name || "Not available"}
          </p>

          <p>
            <strong>Tickets:</strong> {booking.quantity}
          </p>

          <p>
            <strong>Email:</strong> {currentUser?.email || "Not available"}
          </p>

          <p>
            <strong>Status:</strong> {booking.status}
          </p>

          <div className="confirmation-total">
            Booking Amount: ₹{booking.totalPrice}
          </div>

        </div>

        <Link to="/my-bookings" className="my-bookings-btn">
          View My Bookings
        </Link>

        <Link to="/" className="home-link">
          Back to Home
        </Link>

      </div>

    </div>
  );
}

export default BookingConfirmation;

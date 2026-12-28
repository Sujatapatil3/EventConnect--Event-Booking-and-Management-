
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { CalendarDays, MapPin, Ticket, XCircle } from "lucide-react";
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

function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  // Get logged-in user's details
  const currentUser = JSON.parse(
    localStorage.getItem("currentUser") || "null"
  );

  // Fetch bookings from MySQL through the backend
  async function fetchBookings() {
    try {
      setIsLoading(true);
      setError("");

      const response = await API.get("/bookings/my");

      // Fetch event details for every booking
      const updatedBookings = await Promise.all(
        response.data.map(async (booking) => {
          try {
            const eventResponse = await API.get(
              `/events/${booking.eventId}`
            );

            return {
              ...booking,
              event: eventResponse.data
            };
          } catch (eventError) {
            console.error("Could not load event details:", eventError);

            return {
              ...booking,
              event: null
            };
          }
        })
      );

      setBookings(updatedBookings);

    } catch (err) {
      console.error("Error loading bookings:", err);
      setError("Unable to load your bookings. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    fetchBookings();
  }, []);

  // Hide cancelled bookings from My Bookings
  const activeBookings = bookings.filter(
    (booking) =>
      booking.status?.toUpperCase() !== "CANCELLED"
  );

  // Cancel booking through the backend
  async function handleCancel(bookingId) {
    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this booking?"
    );

    if (!confirmCancel) return;

    try {
      await API.patch(`/bookings/${bookingId}/cancel`);

      alert("Booking cancelled successfully.");

      // Refresh bookings from MySQL
      fetchBookings();

    } catch (err) {
      console.error("Cancellation error:", err);

      alert(
        err.response?.data?.message ||
        "Unable to cancel booking. Please try again."
      );
    }
  }

  return (
    <div className="my-bookings-page">

      <div className="my-bookings-heading">
        <span>YOUR EVENTS</span>
        <h1>My Bookings</h1>
        <p>View and manage your event bookings.</p>
      </div>

      {isLoading ? (
        <div className="empty-bookings">
          <h2>Loading your bookings...</h2>
        </div>
      ) : error ? (
        <div className="empty-bookings">
          <h2>{error}</h2>
          <button onClick={fetchBookings} className="explore-booking-btn">
            Try Again
          </button>
        </div>
      ) : activeBookings.length > 0 ? (

        activeBookings.map((booking) => (
          <div className="my-booking-card" key={booking.id}>

            <div className="my-booking-top">
              <div>
                <span className="booking-status">
                  {booking.status || "CONFIRMED"}
                </span>

                <h2>
                  {booking.event?.name || "Event details unavailable"}
                </h2>
              </div>

              <h3>₹{booking.totalPrice}</h3>
            </div>

            <div className="my-booking-details">
              <p>
                <CalendarDays size={18} />
                {formatDate(booking.event?.date)}
              </p>

              <p>
                <CalendarDays size={18} />
                {formatTime(booking.event?.time)}
              </p>

              <p>
                <MapPin size={18} />
                {booking.event?.location || "Location unavailable"}
              </p>

              <p>
                <Ticket size={18} />
                {booking.quantity} Ticket(s)
              </p>
            </div>

            <div className="my-booking-bottom">
              <p>
                Booking ID:{" "}
                <strong>
                  {booking.bookingReference || booking.id}
                </strong>
              </p>

              <p>
                Booked by: <strong>{currentUser?.name || "User"}</strong>
              </p>

              <p>Email: {currentUser?.email || "Not available"}</p>
            </div>

            <button
              className="cancel-booking-btn"
              onClick={() => handleCancel(booking.id)}
            >
              <XCircle size={18} />
              Cancel Booking
            </button>

          </div>
        ))

      ) : (

        <div className="empty-bookings">
          <Ticket size={55} />
          <h2>No Active Bookings</h2>
          <p>You don't have any active bookings right now.</p>

          <Link to="/events" className="explore-booking-btn">
            Explore Events
          </Link>
        </div>

      )}

    </div>
  );
}

export default MyBookings;

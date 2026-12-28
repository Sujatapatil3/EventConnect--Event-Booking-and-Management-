
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { CalendarDays, MapPin, Ticket } from "lucide-react";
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

function BookingHistory() {
  const [bookings, setBookings] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const currentUser = JSON.parse(
    localStorage.getItem("currentUser") || "null"
  );

  // Fetch all bookings belonging to the logged-in user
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
      console.error("Error loading booking history:", err);
      setError("Unable to load booking history. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    fetchBookings();
  }, []);

  return (
    <div className="my-bookings-page">

      <div className="my-bookings-heading">
        <span>YOUR ACTIVITY</span>
        <h1>Booking History</h1>
        <p>View all your confirmed and cancelled bookings.</p>
      </div>

      {isLoading ? (
        <div className="empty-bookings">
          <h2>Loading booking history...</h2>
        </div>
      ) : error ? (
        <div className="empty-bookings">
          <h2>{error}</h2>
          <button onClick={fetchBookings} className="explore-booking-btn">
            Try Again
          </button>
        </div>
      ) : bookings.length > 0 ? (

        bookings.map((booking) => (
          <div className="my-booking-card" key={booking.id}>

            <div className="my-booking-top">
              <div>

                <span
                  className={
                    booking.status?.toUpperCase() === "CANCELLED"
                      ? "booking-status cancelled-status"
                      : "booking-status"
                  }
                >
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

            <Link
              to={`/booking-details/${booking.id}`}
              className="explore-booking-btn"
            >
              View Details
            </Link>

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

          </div>
        ))

      ) : (

        <div className="empty-bookings">
          <Ticket size={55} />
          <h2>No Booking History</h2>
          <p>Your bookings will appear here.</p>

          <Link to="/events" className="explore-booking-btn">
            Explore Events
          </Link>
        </div>

      )}

    </div>
  );
}

export default BookingHistory;

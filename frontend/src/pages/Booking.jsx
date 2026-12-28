
import { useState, useEffect, useRef } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { CalendarDays, MapPin, Ticket } from "lucide-react";
import API from "../services/api";

// Convert YYYY-MM-DD into DD-MM-YYYY
function formatDate(dateValue) {
  if (!dateValue) return "Date not available";

  const [year, month, day] = dateValue.substring(0, 10).split("-");
  return `${day}-${month}-${year}`;
}

// Convert backend time into 12-hour AM/PM format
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

// Check whether event date has passed
function isPastEvent(dateValue) {
  if (!dateValue) return true;

  const [year, month, day] = dateValue.substring(0, 10).split("-").map(Number);
  const eventDate = new Date(year, month - 1, day);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return eventDate < today;
}

function Booking() {
  const { eventId } = useParams();
  const navigate = useNavigate();

  // Prevent duplicate booking submissions
  const isSubmitting = useRef(false);

  const [event, setEvent] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [isBooking, setIsBooking] = useState(false);

  // Get logged-in user's details
  const currentUser = JSON.parse(
    localStorage.getItem("currentUser") || "null"
  );

  // Fetch selected event from backend
  useEffect(() => {
    async function fetchEvent() {
      try {
        const response = await API.get(`/events/${eventId}`);
        setEvent(response.data);
      } catch (error) {
        console.error("Error loading event:", error);
        setEvent(null);
      } finally {
        setIsLoading(false);
      }
    }

    fetchEvent();
  }, [eventId]);

  // Get actual remaining seats from backend
  const availableSeats = event
    ? Number(event.availableSeats ?? event.capacity ?? 0)
    : 0;

  // Calculate total amount
  const totalPrice = event ? Number(event.price) * quantity : 0;

  // Check whether booking is available
  const eventUnavailable =
    !event ||
    event.active === false ||
    isPastEvent(event.date);

  // Submit booking to backend
  async function handleBooking(e) {
    e.preventDefault();

    if (isSubmitting.current) return;

    // User must be logged in
    if (!localStorage.getItem("token")) {
      alert("Please login before booking an event.");
      navigate("/login");
      return;
    }

    if (!Number.isInteger(quantity) || quantity < 1) {
      alert("Please select at least one ticket.");
      return;
    }

    // Check available seats before booking
    if (quantity > availableSeats || availableSeats <= 0) {
      alert("Not enough seats available. Please refresh and try again.");
      return;
    }

    if (eventUnavailable) {
      alert("This event is not available for booking.");
      navigate("/events");
      return;
    }

    isSubmitting.current = true;
    setIsBooking(true);

    try {
      // Send booking details to Spring Boot
      const response = await API.post("/bookings", {
        eventId: Number(eventId),
        quantity: quantity
      });

      // Get booking saved in MySQL
      const savedBooking = response.data;

      // Prepare details for confirmation page
      const bookingDetails = {
        ...savedBooking,
        bookingId: savedBooking.bookingReference || savedBooking.id,
        bookingReference: savedBooking.bookingReference,
        eventId: event.id,
        eventName: event.name,
        date: event.date,
        time: event.time,
        location: event.location,
        customerName: currentUser?.name || "",
        email: currentUser?.email || "",
        quantity: savedBooking.quantity,
        totalPrice: savedBooking.totalPrice,
        status: savedBooking.status
      };

      // Temporary storage for confirmation page
      // Actual booking data is saved in MySQL
      localStorage.setItem(
        "latestBooking",
        JSON.stringify(bookingDetails)
      );

      alert("Your booking was successful!");

      navigate("/booking-confirmation");

    } catch (error) {
      console.error("Booking error:", error);

      const errorMessage =
        error.response?.data?.message ||
        error.response?.data ||
        "Booking failed. Please try again.";

      alert(
        typeof errorMessage === "string"
          ? errorMessage
          : "Booking failed. Please try again."
      );

    } finally {
      isSubmitting.current = false;
      setIsBooking(false);
    }
  }

  // Loading screen
  if (isLoading) {
    return (
      <div className="booking-error">
        <h2>Loading event details...</h2>
      </div>
    );
  }

  // Event not found
  if (!event) {
    return (
      <div className="booking-error">
        <h2>Event not found!</h2>
        <Link to="/events">Explore Events</Link>
      </div>
    );
  }

  // Past or inactive event
  if (eventUnavailable) {
    return (
      <div className="booking-error">
        <h2>Booking Not Available</h2>

        <p>
          {event.active === false
            ? "This event is currently inactive."
            : "This event has already taken place."}
        </p>

        <Link to="/events" className="explore-booking-btn">
          Explore Other Events
        </Link>
      </div>
    );
  }

  // Sold-out event
  if (availableSeats <= 0) {
    return (
      <div className="booking-error">
        <h2>Sold Out!</h2>
        <p>Sorry, all tickets for this event have been booked.</p>

        <Link to="/events" className="explore-booking-btn">
          Explore Other Events
        </Link>
      </div>
    );
  }

  return (
    <div className="booking-page">

      <div className="booking-heading">
        <span>COMPLETE YOUR BOOKING</span>
        <h1>Book Your Tickets</h1>
        <p>Just a few details and your event experience is confirmed.</p>
      </div>

      <div className="booking-container">

        {/* Event summary */}
        <div className="booking-summary">
          <h2>Event Summary</h2>
          <h3>{event.name}</h3>

          <p>
            <CalendarDays size={18} />
            {formatDate(event.date)}
          </p>

          <p>
            <CalendarDays size={18} />
            {formatTime(event.time)}
          </p>

          <p>
            <MapPin size={18} />
            {event.location}, Maharashtra
          </p>

          <p>
            <Ticket size={18} />
            ₹{event.price} per ticket
          </p>

          {/* Show remaining seats */}
          <p>
            <Ticket size={18} />
            {availableSeats} seats available
          </p>

          <div className="summary-total">
            <span>Total Amount</span>
            <h2>₹{totalPrice}</h2>
          </div>
        </div>

        {/* Booking form */}
        <form className="booking-form" onSubmit={handleBooking}>
          <h2>Your Booking</h2>

          <p>
            Booking under:{" "}
            <strong>
              {currentUser?.name || currentUser?.email || "Logged-in user"}
            </strong>
          </p>

          <label>Number of Tickets</label>

          <select
            value={quantity}
            onChange={(e) => setQuantity(Number(e.target.value))}
            disabled={isBooking}
          >
            {Array.from(
              { length: Math.min(10, availableSeats) },
              (_, index) => index + 1
            ).map((number) => (
              <option key={number} value={number}>
                {number} Ticket{number > 1 ? "s" : ""}
              </option>
            ))}
          </select>

          <div className="form-total">
            Total Amount: ₹{totalPrice}
          </div>

          <button
            type="submit"
            className="confirm-booking-btn"
            disabled={isBooking || availableSeats <= 0}
          >
            {isBooking ? "Processing..." : "Confirm Booking"}
          </button>

        </form>

      </div>
    </div>
  );
}

export default Booking;

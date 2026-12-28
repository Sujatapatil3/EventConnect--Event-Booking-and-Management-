
import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import {
  CalendarDays,
  MapPin,
  Ticket,
  ArrowLeft,
  Image
} from "lucide-react";

import API from "../services/api";

function EventDetails() {

  // Get event ID from URL
  const { id } = useParams();

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch selected event from Spring Boot backend
  useEffect(() => {

    async function fetchEvent() {
      try {
        const response = await API.get(`/events/${id}`);
        setEvent(response.data);

      } catch (err) {
        console.error("Error loading event:", err);
        setError("Event not found or unable to load.");

      } finally {
        setLoading(false);
      }
    }

    fetchEvent();

  }, [id]);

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

  // Show loading message
  if (loading) {
    return (
      <div className="event-not-found">
        Loading event details...
      </div>
    );
  }

  // Show error if event is unavailable
  if (error || !event) {
    return (
      <div className="event-not-found">
        <h2>Event Not Found</h2>
        <p>{error}</p>
        <Link to="/events">Back to Events</Link>
      </div>
    );
  }

  // Get remaining seats calculated by backend
  const seats = event.availableSeats ?? event.capacity;

  return (
    <div className="event-details-page">

      <Link to="/events" className="back-link">
        <ArrowLeft size={18} /> Back to Events
      </Link>

      <div className="details-container">

        {/* Event image */}
        <div className="details-image">
          {event.image ? (
            <img src={event.image} alt={event.name} />
          ) : (
            <div className="event-image-placeholder">
              <Image size={55} />
              <p>Event Image</p>
            </div>
          )}
        </div>

        {/* Event information */}
        <div className="details-content">

          <span className="details-category">
            {event.category}
          </span>

          <h1>{event.name}</h1>

          <p className="details-description">
            {event.description}
          </p>

          <div className="details-item">
            <CalendarDays size={20} />
            <div>
              <strong>Date and Time</strong>
              <p>
                {formatDate(event.date)} | {formatTime(event.time)}
              </p>
            </div>
          </div>

          <div className="details-item">
            <MapPin size={20} />
            <div>
              <strong>Location</strong>
              <p>{event.location}</p>
            </div>
          </div>

          <div className="details-item">
            <Ticket size={20} />
            <div>
              <strong>Available Seats</strong>
              <p>
                {seats} seats remaining
              </p>
            </div>
          </div>

          <div className="details-booking">
            <h2>
              ₹{event.price} <small>/ person</small>
            </h2>

            {seats > 0 && event.active !== false ? (
              <Link
                to={`/booking/${event.id}`}
                className="details-book-btn"
              >
                Book Tickets
              </Link>
            ) : (
              <button
                className="details-book-btn"
                disabled
              >
                Sold Out
              </button>
            )}

          </div>

        </div>
      </div>
    </div>
  );
}

export default EventDetails;

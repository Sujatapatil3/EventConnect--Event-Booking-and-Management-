
import { useState, useEffect } from "react";
import { Search, MapPin, CalendarDays, Ticket } from "lucide-react";
import { Link } from "react-router-dom";
import API from "../services/api";

// Default image if an event image is missing or unavailable
const defaultImage =
  "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=700";

// Convert backend date into DD-MM-YYYY format
function formatEventDate(dateValue) {
  if (!dateValue) return "Date not available";

  const [year, month, day] = dateValue.substring(0, 10).split("-");

  return `${day}-${month}-${year}`;
}

// Check whether an event date has already passed
function isPastEvent(dateValue) {
  if (!dateValue) return true;

  const eventDate = new Date(dateValue + "T00:00:00");

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return eventDate < today;
}

function Events() {

  // Store events received from Spring Boot
  const [events, setEvents] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Store search and category selections
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  // Load events from MySQL through backend API
  useEffect(() => {

    async function fetchEvents() {
      try {
        const response = await API.get("/events");

        setEvents(response.data);

      } catch (err) {
        console.error("Error loading events:", err);
        setError("Unable to load events. Please try again.");

      } finally {
        setLoading(false);
      }
    }

    fetchEvents();

  }, []);

  // Hide past events
  const availableEvents = events.filter(
    (event) => !isPastEvent(event.date)
  );

  // Apply search and category filters
  const filteredEvents = availableEvents.filter((event) => {

    const eventName = (event.name || "").toLowerCase();
    const eventLocation = (event.location || "").toLowerCase();

    const matchesSearch =
      eventName.includes(search.toLowerCase()) ||
      eventLocation.includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || event.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="events-page">

      <div className="events-page-heading">
        <span>DISCOVER EXPERIENCES</span>
        <h1>Explore All Events</h1>
        <p>Find exciting events and make unforgettable memories.</p>
      </div>

      {/* Search and category filter */}
      <div className="events-filters">

        <div className="events-search">
          <Search size={20} />

          <input
            type="text"
            placeholder="Search by event name or city..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="All">All Categories</option>
          <option value="Music">Music</option>
          <option value="Technology">Technology</option>
          <option value="Arts">Arts</option>
          <option value="Sports">Sports</option>
          <option value="Business">Business</option>
          <option value="Lifestyle">Lifestyle</option>
        </select>

      </div>

      {/* Loading message */}
      {loading && (
        <p className="no-events">Loading events...</p>
      )}

      {/* Error message */}
      {!loading && error && (
        <p className="no-events">{error}</p>
      )}

      {/* Display events received from backend */}
      {!loading && !error && (
        <div className="events-grid">

          {filteredEvents.length > 0 ? (

            filteredEvents.map((event) => (

              <div className="event-card" key={event.id}>

                {/* Event image from backend */}
                <div className="event-image">

                  <img
                    src={event.image || defaultImage}
                    alt={event.name}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover"
                    }}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = defaultImage;
                    }}
                  />

                  <span>{event.category}</span>
                </div>

                <div className="event-info">

                  <h3>{event.name}</h3>

                  <p className="event-detail">
                    <CalendarDays size={16} />
                    {formatEventDate(event.date)}
                  </p>

                  <p className="event-detail">
  <MapPin size={16} />
  {event.location}
</p>

{/* Show remaining available seats */}
<p className="event-detail">
  <Ticket size={16} />
  {event.availableSeats ?? event.capacity} seats available
</p>



                  <div className="event-bottom">

                    <h4>
                      ₹{event.price} <small>/ person</small>
                    </h4>

                    <Link
                      to={`/events/${event.id}`}
                      className="book-btn"
                    >
                      View Details
                    </Link>

                  </div>

                </div>

              </div>

            ))

          ) : (

            <p className="no-events">
              No upcoming events found. Try another search.
            </p>

          )}

        </div>
      )}

    </div>
  );
}

export default Events;

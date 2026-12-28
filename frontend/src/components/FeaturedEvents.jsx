// Import icons
import { MapPin, CalendarDays, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

// Sample event details
const events = [
  {
    id: 1,
    name: "Live Music Festival",
    category: "Music",
    date: "25 January 2027",
    location: "Pune, Maharashtra",
    price: "₹499",
    image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=700"
  },
  {
    id: 2,
    name: "Technology Conference",
    category: "Technology",
    date: "02 February 2027",
    location: "Mumbai, Maharashtra",
    price: "₹799",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=700"
  },
  {
    id: 3,
    name: "Art & Creativity Workshop",
    category: "Arts",
    date: "10 February 2027",
    location: "Nashik, Maharashtra",
    price: "₹299",
    image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=700"
  }
];

// Featured events component
function FeaturedEvents() {
  return (
    <section className="featured-section">

      <div className="featured-heading">
        <div>
          <span>DON'T MISS OUT</span>
          <h2>Featured Events</h2>
          <p>Discover popular events and book your next experience.</p>
        </div>

        <Link to="/events" className="view-all">
          View All Events <ArrowRight size={17} />
        </Link>
      </div>

      <div className="events-grid">

        {events.map((event) => (
          <div className="event-card" key={event.id}>

            <div className="event-image">
              <img src={event.image} alt={event.name} />
              <span>{event.category}</span>
            </div>

            <div className="event-info">

              <h3>{event.name}</h3>

              <p className="event-detail">
                <CalendarDays size={16} />
                {event.date}
              </p>

              <p className="event-detail">
                <MapPin size={16} />
                {event.location}
              </p>

              <div className="event-bottom">
                <h4>{event.price} <small>/ person</small></h4>

                <Link to="/events" className="book-btn">
                  Book Now
                </Link>
              </div>

            </div>
          </div>
        ))}

      </div>

    </section>
  );
}

export default FeaturedEvents;
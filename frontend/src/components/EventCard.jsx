import { Link } from 'react-router-dom'

export default function EventCard({ event }) {
  return (
    <article className="event-card">
      <div className="event-image-placeholder">Event image</div>
      <div className="event-card-content">
        <span className="eyebrow">{event.category}</span>
        <h3>{event.title}</h3>
        <p>{event.date} · {event.venue}</p>
        <div className="event-card-bottom">
          <strong>₹{event.price}</strong>
          <Link to={`/events/${event.id}`}>View details →</Link>
        </div>
      </div>
    </article>
  )
}

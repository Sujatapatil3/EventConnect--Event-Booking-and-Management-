
// Import icons from Lucide React
import { Search, MapPin, CalendarDays, ArrowRight } from "lucide-react";

// Hero section component
function Hero() {
  return (
    <section className="hero-section">

      {/* Left side - Hero content */}
      <div className="hero-content">

        <span className="hero-tag">
          ✨ Discover Experiences. Create Memories.
        </span>

        <h1>
          Find Your Next
          <span> Unforgettable Event</span>
        </h1>

        <p>
          Discover exciting events around you. From live concerts
          to workshops and conferences, find experiences worth
          remembering with EventConnect.
        </p>

        {/* Search bar */}
        <div className="hero-search">

          <div className="search-input">
            <Search size={20} />
            <input
              type="text"
              placeholder="Search events..."
            />
          </div>

          <div className="search-input">
            <MapPin size={20} />
            <input
              type="text"
              placeholder="Location"
            />
          </div>

          <button className="search-button">
            <Search size={18} />
            Search
          </button>

        </div>

        {/* Explore button */}
        <a href="/events" className="explore-btn">
          Explore Events <ArrowRight size={18} />
        </a>

      </div>

      {/* Right side - Hero image */}
      <div className="hero-image">

        <img
          src="https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=900"
          alt="People enjoying a live music event"
        />

        {/* Small floating event card */}
        <div className="floating-card">
          <CalendarDays size={22} />
          <div>
            <h4>Exciting Events</h4>
            <p>Discover something new</p>
          </div>
        </div>

      </div>

    </section>
  );
}

export default Hero;

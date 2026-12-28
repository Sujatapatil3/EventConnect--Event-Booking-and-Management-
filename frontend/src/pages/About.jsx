
import {
  CalendarDays,
  Ticket,
  Users,
  ShieldCheck,
  Heart,
  Target,
  Eye,
  Sparkles,
  ArrowRight
} from "lucide-react";

import "./About.css";

export default function About() {
  const features = [
    {
      icon: CalendarDays,
      title: "Discover Events",
      description:
        "Explore exciting events across different categories and find experiences that match your interests."
    },
    {
      icon: Ticket,
      title: "Simple Booking",
      description:
        "Choose your event, select tickets and book your seats through a simple booking process."
    },
    {
      icon: Users,
      title: "Easy Management",
      description:
        "Users can manage their bookings while administrators can manage events and platform activities."
    },
    {
      icon: ShieldCheck,
      title: "Secure Experience",
      description:
        "Enjoy a reliable platform with user authentication and secure booking management."
    }
  ];

  return (
    <section className="page-content about-page">

      {/* Hero Section */}
      <div className="about-hero">
        <div className="about-hero-content">
          <span className="about-eyebrow">
            <Sparkles size={15} />
            ABOUT EVENTCONNECT
          </span>

          <h1>
            Every Great Experience
            <span> Starts With an Event.</span>
          </h1>

          <p>
            Discover experiences, connect with people and make
            memorable moments. EventConnect brings event discovery,
            booking and management together in one place.
          </p>

          <a href="/events" className="about-explore-btn">
            Explore Events <ArrowRight size={18} />
          </a>
        </div>

        <div className="about-hero-visual">
          <div className="about-visual-circle">
            <CalendarDays size={75} strokeWidth={1.4} />
          </div>

          <div className="about-floating-card about-float-one">
            <Ticket size={20} />
            <span>Easy Booking</span>
          </div>

          <div className="about-floating-card about-float-two">
            <Heart size={20} />
            <span>Memorable Moments</span>
          </div>
        </div>
      </div>

      {/* Who We Are */}
      <div className="about-who-section">
        <div>
          <span className="about-section-label">GET TO KNOW US</span>
          <h2>What is EventConnect?</h2>
        </div>

        <p>
          EventConnect is an event booking and management platform
          designed to make discovering and booking events easier.
          From exploring upcoming events to managing reservations,
          the platform provides a convenient experience for users.
          It also gives administrators the tools to manage events,
          bookings, users and customer inquiries.
        </p>
      </div>

      {/* Mission and Vision */}
      <div className="about-purpose-grid">

        <div className="about-purpose-card">
          <div className="about-purpose-icon">
            <Target size={27} />
          </div>

          <h3>Our Mission</h3>

          <p>
            To simplify event discovery and ticket booking through
            an accessible platform that makes planning experiences
            easier and more convenient.
          </p>
        </div>

        <div className="about-purpose-card">
          <div className="about-purpose-icon">
            <Eye size={27} />
          </div>

          <h3>Our Vision</h3>

          <p>
            To create a connected event ecosystem where people can
            discover opportunities, participate in experiences and
            create lasting memories.
          </p>
        </div>

      </div>

      {/* Features */}
      <div className="about-feature-section">
        <div className="about-feature-heading">
          <span className="about-section-label">WHY EVENTCONNECT?</span>
          <h2>Everything You Need in One Place</h2>
          <p>
            A simple and convenient platform designed for
            event discovery, booking and management.
          </p>
        </div>

        <div className="about-features">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div className="about-feature-card" key={index}>
                <div className="about-feature-icon">
                  <Icon size={27} />
                </div>

                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Closing Section */}
      <div className="about-bottom-banner">
        <div>
          <span>MAKE EVERY MOMENT COUNT</span>
          <h2>Your Next Experience Awaits.</h2>
          <p>
            Explore events and discover something exciting.
          </p>
        </div>

        <a href="/events" className="about-bottom-btn">
          Find Events <ArrowRight size={18} />
        </a>
      </div>

    </section>
  );
}

// Import icons
import {
  ShieldCheck,
  Ticket,
  Headphones,
  CalendarCheck
} from "lucide-react";

// Features of EventConnect
const features = [
  {
    icon: ShieldCheck,
    title: "Secure Booking",
    description: "Enjoy a safe and secure event booking experience."
  },
  {
    icon: Ticket,
    title: "Easy Ticket Booking",
    description: "Book your favourite events in just a few clicks."
  },
  {
    icon: CalendarCheck,
    title: "Explore Events",
    description: "Discover exciting events happening around you."
  },
  {
    icon: Headphones,
    title: "User Support",
    description: "Get assistance whenever you need help."
  }
];

// Why Choose Us component
function WhyChooseUs() {
  return (
    <section className="why-section">

      <div className="section-heading">
        <span>WHY EVENTCONNECT?</span>
        <h2>Making Every Event Special</h2>
        <p>We make discovering and booking events simple and convenient.</p>
      </div>

      <div className="why-grid">

        {features.map((feature, index) => {
          const Icon = feature.icon;

          return (
            <div className="why-card" key={index}>

              <div className="why-icon">
                <Icon size={30} />
              </div>

              <h3>{feature.title}</h3>
              <p>{feature.description}</p>

            </div>
          );
        })}

      </div>

    </section>
  );
}

export default WhyChooseUs;
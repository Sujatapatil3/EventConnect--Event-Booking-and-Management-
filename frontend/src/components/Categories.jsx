// Import icons from Lucide React
import {
  Music,
  Laptop,
  Trophy,
  Palette,
  Briefcase,
  Heart
} from "lucide-react";

// List of event categories
const categories = [
  { name: "Music", icon: Music, color: "#FCE7F3" },
  { name: "Technology", icon: Laptop, color: "#E0E7FF" },
  { name: "Sports", icon: Trophy, color: "#DCFCE7" },
  { name: "Arts & Culture", icon: Palette, color: "#FEF3C7" },
  { name: "Business", icon: Briefcase, color: "#EDE9FE" },
  { name: "Lifestyle", icon: Heart, color: "#FFE4E6" }
];

// Categories section component
function Categories() {
  return (
    <section className="categories-section">

      <div className="section-heading">
        <span>EXPLORE BY CATEGORY</span>
        <h2>Find Events That Match Your Interests</h2>
        <p>Explore different experiences and discover something exciting.</p>
      </div>

      <div className="categories-grid">

        {categories.map((category, index) => {
          const Icon = category.icon;

          return (
            <div className="category-card" key={index}>

              <div
                className="category-icon"
                style={{ backgroundColor: category.color }}
              >
                <Icon size={28} />
              </div>

              <h3>{category.name}</h3>

              <p>Explore Events</p>

            </div>
          );
        })}

      </div>

    </section>
  );
}

export default Categories;
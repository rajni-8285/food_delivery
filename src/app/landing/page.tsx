import { Link } from "react-router-dom";
import { ArrowRight, Clock3, MapPin, ShieldCheck, Star } from "lucide-react";

const pizzas = [
  {
    name: "Paneer Supreme",
    description: "Paneer, capsicum, onion and delicious cheese.",
    price: 249,
    emoji: "🍕",
  },
  {
    name: "Farmhouse",
    description: "Fresh vegetables with creamy cheese.",
    price: 229,
    emoji: "🍕",
  },
  {
    name: "Cheese Burst",
    description: "Extra cheese for the ultimate cheese lover.",
    price: 279,
    emoji: "🧀",
  },
];

function Landing() {
  return (
    <div className="page">
      <header className="navbar">
        <Link to="/" className="brand">
          Your Store
        </Link>

        <nav className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/shop">Menu</Link>
          <Link to="/auth">Login</Link>
        </nav>
      </header>

      <main>
        <section className="hero">
          <div className="hero-content">
            <span className="eyebrow">FRESH • HOT • CUSTOM</span>

            <h1>
              Your Pizza,
              <br />
              Your Way.
            </h1>

            <p>
              Choose your base, sauce, cheese and favourite vegetables.
              Build your perfect pizza and order it in a few clicks.
            </p>

            <div className="hero-actions">
              <Link to="/shop" className="btn btn-primary">
                Order Now
                <ArrowRight size={18} />
              </Link>

              <Link to="/auth" className="btn btn-secondary">
                Create Account
              </Link>
            </div>
          </div>

          <div className="hero-pizza">
            <div className="pizza-circle">🍕</div>
            <div className="floating-card">
              <Star size={16} />
              <span>Freshly made</span>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="section-heading">
            <div>
              <span className="eyebrow">OUR MENU</span>
              <h2>Popular Pizzas</h2>
            </div>

            <Link to="/shop" className="text-link">
              View all <ArrowRight size={16} />
            </Link>
          </div>

          <div className="pizza-grid">
            {pizzas.map((pizza) => (
              <article className="pizza-card" key={pizza.name}>
                <div className="pizza-image">{pizza.emoji}</div>

                <div className="pizza-card-body">
                  <h3>{pizza.name}</h3>
                  <p>{pizza.description}</p>

                  <div className="card-bottom">
                    <strong>₹{pizza.price}</strong>

                    <Link to="/shop" className="small-btn">
                      Order
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="features">
          <div className="feature-card">
            <Clock3 size={24} />
            <div>
              <h3>Quick Delivery</h3>
              <p>Fresh pizza delivered to your door.</p>
            </div>
          </div>

          <div className="feature-card">
            <ShieldCheck size={24} />
            <div>
              <h3>Secure Payment</h3>
              <p>Safe checkout powered by Razorpay.</p>
            </div>
          </div>

          <div className="feature-card">
            <MapPin size={24} />
            <div>
              <h3>Easy Ordering</h3>
              <p>Build and track your order easily.</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <strong>Your Store</strong>
        <span>Fresh pizza. Your choice.</span>
      </footer>
    </div>
  );
}

export default Landing;
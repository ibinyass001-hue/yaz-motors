import { useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Menu,
  MessageCircle,
  RotateCcw,
  X
} from "lucide-react";
import GWagon from "./components/GWagon";
import { cars, showroom } from "./data/cars";
import "./App.css";

function enquiryUrl(name) {
  const number = showroom.whatsapp.replace(/\D/g, "");
  const message = `Hello Yaz Motors, I would like to enquire about ${name}.`;

  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

function Brand() {
  return (
    <a className="brand" href="#home">
      <span className="brand-symbol">Y</span>
      <span className="brand-wordmark">YAZ MOTORS</span>
    </a>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState("All");
  const [modelKey, setModelKey] = useState(0);

  const brands = ["All", ...cars.map((car) => car.brand)];
  const visibleCars = filter === "All"
    ? cars
    : cars.filter((car) => car.brand === filter);

  return (
    <div className="site" id="home">
      <header className="header">
        <Brand />

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={menuOpen ? "nav open" : "nav"}>
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#inventory" onClick={() => setMenuOpen(false)}>Inventory</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </nav>
      </header>

      <main>
        <section className="hero">
          <div className="hero-glow" />

          <div className="hero-copy">
            <span className="eyebrow">THE YAZ MOTORS EXPERIENCE</span>

            <h1>
              Beyond
              <br />
              <em>ordinary.</em>
            </h1>

            <p>
              Discover a premium automotive collection
              built for exceptional journeys.
            </p>

            <div className="hero-actions">
              <a className="button primary" href="#inventory">
                Explore inventory <ArrowUpRight size={18} />
              </a>

              <a className="button secondary" href="#contact">
                <MessageCircle size={18} /> Enquire
              </a>
            </div>
          </div>

          <div className="vehicle-stage">
            <GWagon key={modelKey} />
          </div>

          <div className="hero-footer">
            <div>
              <span className="eyebrow">FEATURED VEHICLE</span>
              <h2>Mercedes-Benz G-Class</h2>
            </div>

            <button
              className="reset-button"
              onClick={() => setModelKey((key) => key + 1)}
            >
              <RotateCcw size={16} />
              Reset view
            </button>
          </div>


        </section>

        <section className="inventory section" id="inventory">
          <div className="section-heading">
            <span className="eyebrow">THE COLLECTION</span>
            <h2>Explore our showroom.</h2>
            <p>Discover our curated automotive collection.</p>
          </div>

          <div className="filters">
            {brands.map((brand) => (
              <button
                key={brand}
                className={filter === brand ? "filter active" : "filter"}
                onClick={() => setFilter(brand)}
              >
                {brand}
              </button>
            ))}
          </div>

          <div className="car-grid">
            {visibleCars.map((car) => (
              <article className="car-card" key={car.id}>
                <div className="car-visual">
                  {car.image ? (
                    <img src={car.image} alt={car.name} loading="lazy" />
                  ) : (
                    <span>{car.brand}</span>
                  )}
                  <span className="category">{car.category}</span>
                </div>

                <div className="car-info">
                  <span className="car-brand">{car.brand}</span>
                  <h3>{car.name}</h3>
                  <p>{car.description}</p>

                  <div className="car-specs">
                    <span>{car.year}</span>
                    <span>{car.condition}</span>
                    <span>{car.engine}</span>
                    <span>{car.transmission}</span>
                    <span>{car.mileage}</span>
                  </div>

                  <div className="car-price">
                    <small>Asking price</small>
                    <strong>
                      {new Intl.NumberFormat("en-NG", {
                        style: "currency",
                        currency: "NGN",
                        maximumFractionDigits: 0
                      }).format(car.price)}
                    </strong>
                  </div>

                  <a
                    className="card-enquiry"
                    href={enquiryUrl(car.name)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Enquire <ArrowUpRight size={17} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="about section" id="about">
          <span className="eyebrow">ABOUT YAZ MOTORS</span>
          <h2>Driven by excellence.</h2>
          <p>
            A Nigerian automotive showroom connecting
            buyers with carefully selected vehicles.
          </p>
        </section>

        <section className="contact section" id="contact">
          <span className="eyebrow">GET IN TOUCH</span>
          <h2>Your next car awaits.</h2>
          <a
            className="button primary"
            href={enquiryUrl("your vehicle collection")}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={18} /> WhatsApp showroom
          </a>
        </section>
      </main>

      <footer className="footer">
        <Brand />
        <span>© {new Date().getFullYear()} Yaz Motors</span>
        <a href="#home">Back to top</a>
      </footer>
    </div>
  );
}

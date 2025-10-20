import React from "react";
import "./App.css";

function App() {
  return (
    <div className="App">
      {/* Navbar */}
      <nav className="navbar">
        <h1 className="logo">TravelXplore</h1>
        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#destinations">Destinations</a></li>
          <li><a href="#tours">Tours</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-content">
          <h2>Discover the World with Us</h2>
          <p>Unforgettable journeys, breathtaking destinations, and lifelong memories.</p>
          <button className="btn-primary">Start Your Adventure</button>
        </div>
      </section>

      {/* Destinations Section */}
      <section id="destinations" className="destinations">
        <h2>Popular Destinations</h2>
        <div className="card-container">
          <div className="card">
            <img src="https://images.unsplash.com/photo-1526772662000-3f88f10405ff" alt="Paris" />
            <h3>Paris</h3>
            <p>The city of lights and love awaits you.</p>
          </div>
          <div className="card">
            <img src="https://images.unsplash.com/photo-1549887534-1541e9326642" alt="Maldives" />
            <h3>Maldives</h3>
            <p>Crystal-clear waters and white sandy beaches.</p>
          </div>
          <div className="card">
            <img src="https://images.unsplash.com/photo-1533055640609-24b498dfd53b" alt="Tokyo" />
            <h3>Tokyo</h3>
            <p>Experience the blend of tradition and technology.</p>
          </div>
        </div>
      </section>

      {/* Tours Section */}
      <section id="tours" className="tours">
        <h2>Featured Tours</h2>
        <div className="tour-grid">
          <div className="tour">
            <h3>European Explorer</h3>
            <p>10 Days | France, Italy, Switzerland</p>
          </div>
          <div className="tour">
            <h3>Asian Adventure</h3>
            <p>12 Days | Japan, Thailand, Indonesia</p>
          </div>
          <div className="tour">
            <h3>American Road Trip</h3>
            <p>8 Days | USA & Canada</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact">
        <p>© 2025 TravelXplore. All Rights Reserved.</p>
        <div className="social-links">
          <a href="#">Facebook</a>
          <a href="#">Instagram</a>
          <a href="#">Twitter</a>
        </div>
      </footer>
    </div>
  );
}

export default App;

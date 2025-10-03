import React from "react";
import "./front.css";

export default function FrontPage({ onLogout }) {
  return (
    <div className="frontpage">
      {/* Navbar */}
      <nav className="navbar">
        <h1 className="logo">City Connect</h1>
        <ul className="nav-links">
          <li>Home</li>
          <li>About</li>
          <li>Services</li>
          <li onClick={onLogout} className="logout-btn">Logout</li>
        </ul>
      </nav>

      {/* Hero Section */}
      <header className="hero">
        <h2>Welcome to Smart City Application</h2>
        <p>Explore hospitals, parks, hotels, and public services in your city.</p>
      </header>

      {/* Grid Section */}
      <section className="grid-section">
        <div className="grid-item">
          <h3>🏥 Hospitals</h3>
          <p>Find nearby hospitals and emergency services.</p>
        </div>
        <div className="grid-item">
          <h3>🌳 Parks</h3>
          <p>Discover parks and recreation areas.</p>
        </div>
        <div className="grid-item">
          <h3>🏨 Hotels</h3>
          <p>Explore hotels and accommodation options.</p>
        </div>
        <div className="grid-item">
          <h3>🚌 Transport</h3>
          <p>Check bus, metro, and other city transport details.</p>
        </div>
      </section>
    </div>
  );
}

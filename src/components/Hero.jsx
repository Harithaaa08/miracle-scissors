import React from "react";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-overlay"></div>

      <div className="hero-content">
        <div className="hero-brand">
          <span className="brand-line"></span>
          <span className="hero-tag">MIRACLE SCISSORS</span>
          <span className="brand-line"></span>
        </div>

        <h1>
          YOUR STYLE,
          <br />
          YOUR SIGNATURE.
        </h1>

        <p className="hero-quote">Where Style Meets Its Masterpiece</p>

        <a href="#services" className="hero-primary">
          Explore Services
          <span>↗</span>
        </a>
      </div>
    </section>
  );
}

export default Hero;

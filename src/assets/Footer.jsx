import "./Footer.css";

function Footer() {
  const phoneNumber = "09959861018";
  const whatsappNumber = "919959861018";

  const address =
    "Sri Sai Shapurja Complex, Entrance Way to Kazipet Station, Vishnupuri Rd, Opposite Police Station, Kazipet, Telangana 506003";

  return (
    <footer className="footer-section">
      <div className="footer-container">
        {/* Brand */}
        <div className="footer-brand">
          <a href="#home" className="footer-logo">
            MIRACLE <span>SCISSORS</span>
          </a>

          <p className="footer-tagline">UNISEX SALON</p>

          <p className="footer-description">
            Where style meets its masterpiece. Experience exceptional beauty and
            grooming services with us since 2014.
          </p>

          <span className="footer-established">ESTABLISHED 2014</span>
        </div>

        {/* Quick Links */}
        <div className="footer-links">
          <h3>Explore</h3>

          <a href="#home">Home</a>
          <a href="#about">About Us</a>
          <a href="#services">Our Services</a>
          <a href="#gallery">Gallery</a>
          <a href="#reviews">Reviews</a>
          <a href="#contact">Contact</a>
        </div>

        {/* Contact */}
        <div className="footer-contact">
          <h3>Get In Touch</h3>

          <div>
            <span>VISIT US</span>
            <p>{address}</p>
          </div>

          <div>
            <span>CALL US</span>
            <a href="tel:+919959861018">{phoneNumber}</a>
          </div>

          <div>
            <span>CONNECT WITH US</span>
            <a
              href={`https://wa.me/${whatsappNumber}`}
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp ↗
            </a>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Miracle Scissors. All Rights Reserved.
        </p>

        <a href="#home">BACK TO TOP ↑</a>
      </div>
    </footer>
  );
}

export default Footer;

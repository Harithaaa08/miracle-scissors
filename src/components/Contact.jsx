import "./Contact.css";

function Contact() {
  const phoneNumber = "09959861018";
  const whatsappNumber = "919959861018";

  const address =
    "Sri Sai Shapurja Complex, Entrance Way to Kazipet Station, Vishnupuri Rd, Opposite Police Station, Kazipet, Telangana 506003, India";

  const mapUrl =
    "https://www.google.com/maps?q=Miracle+Scissor+Kazipet+Telangana&output=embed";

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">
        <div className="contact-heading">
          <span className="contact-subtitle">GET IN TOUCH</span>
          <h2>
            Let's Create Your <span>Perfect Look</span>
          </h2>
          <p>
            Have a style in mind? Visit us or get in touch to plan your next
            salon experience.
          </p>
        </div>

        <div className="contact-content">
          <div className="contact-details">
            <div className="contact-item">
              <div className="contact-icon">⌖</div>
              <div>
                <h3>Our Location</h3>
                <p>{address}</p>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Miracle+Scissor+Kazipet+Telangana"
                  target="_blank"
                  rel="noreferrer"
                >
                  Get Directions ↗
                </a>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">☎</div>
              <div>
                <h3>Call Us</h3>
                <p>{phoneNumber}</p>
                <a href="tel:+919959861018">Call Now ↗</a>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">◷</div>
              <div>
                <h3>Opening Hours</h3>
                <p>Please call us to confirm today's timings.</p>
              </div>
            </div>

            <a
              className="contact-whatsapp"
              href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                "Hello Miracle Scissors, I would like to enquire about an appointment.",
              )}`}
              target="_blank"
              rel="noreferrer"
            >
              Chat on WhatsApp <span>↗</span>
            </a>
          </div>

          <div className="contact-map">
            <iframe
              title="Miracle Scissors location in Kazipet"
              src={mapUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;

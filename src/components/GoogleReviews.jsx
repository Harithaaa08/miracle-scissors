import { useEffect, useRef, useState } from "react";
import "./GoogleReviews.css";

const GOOGLE_REVIEWS_URL =
  "https://www.google.com/search?q=miracle+scissors#lrd=0x3a334e49f4410151:0xa0e42f7a6d7b9f6e,1";

const reviews = [
  {
    name: "Sharad Garg",
    date: "8 years ago",
    review:
      "It's the first ever salon opened in Kazipet and it's really great. You can take appointment as per your convenience on call and go at that time. It's a very friendly place. They will make you look a lot better than you already are. You can trust them about that.",
  },
  {
    name: "Vamshi Krishna",
    date: "8 years ago",
    review:
      "Amazing hari stylest ... he seriously got some hidden talent . This is the best in my 30 years",
  },
  {
    name: "Zakeerhussain",
    date: "7 years ago",
    review: "Hari is a best hair designer. He has patience.",
  },
  {
    name: "Aakasha Ramanna Varthalu",
    date: "Edited 6 years ago",
    review:
      "excellent service nicely explained about hair care and suggested good tips",
  },
  {
    name: "Shruthi Bhonagiri",
    date: "6 years ago",
    review: "My experience was just awesome I personally loved my hair",
  },
  {
    name: "Sunil Siliveri",
    date: "Edited 7 years ago",
    review: "Best place in kazipet for New hair style cutting.",
  },
];

function GoogleReviews() {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const heading = section?.querySelector(".reviews-heading");

    if (!section || !heading) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0,
        rootMargin: "0px 0px -8% 0px",
      },
    );

    observer.observe(heading);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      className={`google-reviews-section ${visible ? "reviews-visible" : ""}`}
      id="reviews"
      ref={sectionRef}
    >
      <div className="reviews-container">
        <div className="reviews-heading">
          <span>CLIENT TESTIMONIALS</span>

          <h2>
            What Our Customers <span>Say</span>
          </h2>

          <p>
            Your satisfaction is our greatest achievement. Here's what our
            customers have to say about their experience at Miracle Scissors.
          </p>
        </div>

        <div className="reviews-summary">
          <div className="google-logo">
            <span className="google-g">G</span>
            <span>Google Reviews</span>
          </div>

          <div className="reviews-rating">
            <strong>4.2</strong>
            <span>/ 5</span>
          </div>

          <p>Based on 112 Google reviews</p>
        </div>

        <div className="reviews-grid">
          {reviews.map((item, index) => (
            <article
              className="review-card"
              key={item.name}
              style={{
                "--review-delay": `${index * 0.12}s`,
              }}
            >
              <div className="review-card-top">
                <div className="review-avatar">{item.name.charAt(0)}</div>

                <div className="review-user">
                  <h3>{item.name}</h3>
                  <span>{item.date}</span>
                </div>

                <span className="review-google-g">G</span>
              </div>

              <div className="review-quote-mark">“</div>

              <p className="review-text">{item.review}</p>

              <div className="review-card-footer">
                <span className="review-source">Google Review</span>
                <span className="review-line"></span>
              </div>
            </article>
          ))}
        </div>

        <div className="reviews-actions">
          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="google-btn"
          >
            Read All Reviews <span>↗</span>
          </a>

          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="google-btn-outline"
          >
            Write a Review
          </a>
        </div>

        <div className="reviews-footer">
          <span></span>
          <p>YOUR TRUST IS OUR GREATEST REWARD</p>
          <span></span>
        </div>
      </div>
    </section>
  );
}

export default GoogleReviews;

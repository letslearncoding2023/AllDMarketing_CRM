
import { useEffect, useState } from "react";
import { Star, MessageSquareQuote, Users } from "lucide-react";

import api from "../services/api";
import "./TestimonialsSection.css";

function TestimonialsSection() {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const response = await api.get("/testimonials/published");
        setTestimonials(response.data.testimonials || []);
      } catch (error) {
        console.error("Testimonials loading error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchTestimonials();
  }, []);

  if (loading) return null;

  if (testimonials.length === 0) return null;

  return (
    <section className="home-testimonials-section">
      <div className="home-testimonials-container">

        <div className="home-testimonials-heading">
          <span className="home-testimonials-tag">
            <MessageSquareQuote size={16} />
            CLIENT FEEDBACK
          </span>

          <h2>
            What Our Clients <span>Say About Us</span>
          </h2>

          <p>
            Real experiences from businesses that trust
            ALLDMARKETING for their digital growth.
          </p>
        </div>

        <div className="home-testimonials-grid">
          {testimonials.map((item) => (
            <article className="home-testimonial-card" key={item._id}>

              <div className="testimonial-card-top">
                <div className="testimonial-quote-icon">
                  <MessageSquareQuote size={24} />
                </div>

                <div className="testimonial-stars">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star
                      key={index}
                      size={16}
                      fill={index < item.rating ? "currentColor" : "none"}
                    />
                  ))}
                </div>
              </div>

              <p className="testimonial-message">
                "{item.message}"
              </p>

              <div className="testimonial-customer">
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                  />
                ) : (
                  <div className="testimonial-avatar">
                    {item.name?.charAt(0)?.toUpperCase() || "C"}
                  </div>
                )}

                <div>
                  <h3>{item.name}</h3>
                  <span>
                    {[item.designation, item.company]
                      .filter(Boolean)
                      .join(" • ") || "Valued Client"}
                  </span>
                </div>
              </div>

            </article>
          ))}
        </div>

        <div className="home-testimonials-bottom">
          <Users size={19} />
          <span>Thank you to our clients for trusting our work.</span>
        </div>

      </div>
    </section>
  );
}

export default TestimonialsSection;

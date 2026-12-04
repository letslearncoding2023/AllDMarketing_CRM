
import { Link } from "react-router-dom";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { services } from "../data/services";
import ServiceCard from "../components/ServiceCard";
import SEO from "../components/SEO";
import "./Services.css";

function Services() {
  return (
    <main className="services-page">
      <SEO
        title="Our Services | ALLDMARKETING"
        description="Explore digital marketing, web development, AI automation, branding and technology services by ALLDMARKETING."
        keywords="Digital Marketing, Web Development, AI Automation, Branding, IT Solutions"
      />

      <section className="services-hero">
        <span className="home-section-tag">
          <Sparkles size={16} /> WHAT WE DO
        </span>

        <h1>
          Solutions That Drive
          <span className="gradient-text"> Business Growth.</span>
        </h1>

        <p>
          Explore our complete range of digital, creative and intelligent
          technology services designed to take your business forward.
        </p>

        <Link to="/contact" className="hero-primary-button">
          Discuss Your Project <ArrowUpRight size={19} />
        </Link>
      </section>

      <section className="services-section home-services">
        <div className="section-heading home-section-heading">
          <span className="home-section-tag">OUR EXPERTISE</span>
          <h2>
            Explore Our <span>8 Services</span>
          </h2>
          <p>
            Everything you need to build, grow and scale your business.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </section>

      <section className="home-cta-section">
        <div className="home-cta-content">
          <span>LET'S WORK TOGETHER</span>
          <h2>
            Have a Project in Mind?
            <span> Let's Make It Happen.</span>
          </h2>
          <p>Tell us your goals and let's create something powerful.</p>
          <Link to="/contact" className="cta-action-button">
            Get Started <ArrowUpRight size={19} />
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Services;

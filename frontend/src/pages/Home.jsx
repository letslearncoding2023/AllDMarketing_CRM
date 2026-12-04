
import { Link } from "react-router-dom";

import {
  ArrowRight,
  ArrowUpRight,
  Users,
  Star,
  Headphones,
  TrendingUp,
  CheckCircle,
  Rocket,
  Sparkles,
  Globe,
  Zap,
  ShieldCheck,
} from "lucide-react";

import { services } from "../data/services";
import ServiceCard from "../components/ServiceCard";
import TestimonialsSection from "../components/TestimonialsSection";
import SEO from "../components/SEO";

function Home() {
  return (

    <main className="home-page">
      <SEO
        title="ALLDMARKETING | Digital Marketing & AI Automation"
        description="Grow your business with professional digital marketing, website development, SEO and AI automation solutions."
        keywords="Digital Marketing Agency, SEO Services, Web Development, AI Automation"
      />
      {/* HERO SECTION */}
      <section className="home-hero">
        <div className="hero-background-glow"></div>

        <div className="home-hero-container">

          <div className="home-hero-content">

            <div className="home-hero-badge">
              <Sparkles size={16} />
              DIGITAL GROWTH • TECHNOLOGY • AI
            </div>

            <h1>
              We Build
              <span className="gradient-text"> Digital Experiences </span>
              That Grow Businesses.
            </h1>

            <p className="home-hero-description">
              Transform your business with powerful digital marketing,
              modern websites and intelligent AI automation solutions.
              Your growth is our mission.
            </p>

            <div className="home-hero-buttons">
              <Link to="/contact" className="hero-primary-button">
                Start Your Project
                <ArrowUpRight size={19} />
              </Link>

              <Link to="/services/digital-marketing" className="hero-outline-button">
                Explore Services
                <ArrowRight size={18} />
              </Link>
            </div>

            <div className="hero-trust">
              <ShieldCheck size={18} />
              Smart Solutions. Real Business Growth.
            </div>

            <div className="home-hero-stats">
              <div>
                <strong>8+</strong>
                <span>Expert Services</span>
              </div>

              <div>
                <strong>360°</strong>
                <span>Digital Solutions</span>
              </div>

              <div>
                <strong>24/7</strong>
                <span>Support</span>
              </div>
            </div>

          </div>

          {/* HERO VISUAL */}
          <div className="home-hero-visual">

            <div className="hero-orbit orbit-one"></div>
            <div className="hero-orbit orbit-two"></div>

            <div className="hero-main-card">

              <div className="hero-card-top">
                <div className="hero-card-logo">A</div>
                <span>ALLDMARKETING</span>
                <Sparkles size={20} />
              </div>

              <div className="hero-card-center">
                <span>YOUR DIGITAL FUTURE</span>
                <h2>Innovate.<br />Automate.<br /><span>Grow.</span></h2>
                <p>Building smarter businesses through technology.</p>
              </div>

              <div className="hero-card-chart">
                <div className="chart-heading">
                  <span>Business Growth</span>
                  <TrendingUp size={20} />
                </div>

                <div className="chart-bars">
                  {[35, 48, 42, 65, 58, 82, 100].map((height, index) => (
                    <div
                      key={index}
                      style={{ height: `${height}%` }}
                    ></div>
                  ))}
                </div>
              </div>

            </div>

            <div className="floating-card floating-card-one">
              <div className="floating-icon purple">
                <Zap size={22} />
              </div>
              <div>
                <strong>AI Automation</strong>
                <span>Work Smarter</span>
              </div>
            </div>

            <div className="floating-card floating-card-two">
              <div className="floating-icon blue">
                <Globe size={22} />
              </div>
              <div>
                <strong>Digital Growth</strong>
                <span>Think Bigger</span>
              </div>
            </div>

          </div>

        </div>
      </section>

      SERVICES SECTION
      {/* <section className="services-section home-services" id="services">

        <div className="section-heading home-section-heading">
          <span className="home-section-tag">WHAT WE DO</span>

          <h2>
            Our <span>Services</span>
          </h2>

          <p>
            Everything your business needs to build, grow and succeed
            in the digital world.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>

        <div className="services-bottom-link">
          <Link to="/contact">
            Need a custom solution? Let's talk
            <ArrowUpRight size={18} />
          </Link>
        </div>

      </section> */}

      {/* WHY CHOOSE US */}
      <section className="home-why-section">

        <div className="home-why-content">

          <span className="home-section-tag">WHY ALLDMARKETING</span>

          <h2>
            Your Vision.
            <span className="gradient-text"> Our Technology.</span>
            Your Success.
          </h2>

          <p>
            We combine creative thinking, powerful technology and
            result-driven strategies to help businesses move forward.
          </p>

          <div className="home-benefits">

            {[
              "Professional and dedicated team",
              "Modern digital and AI technologies",
              "Creative and result-driven strategies",
              "Reliable support and solutions",
            ].map((item) => (
              <div className="home-benefit-item" key={item}>
                <CheckCircle size={20} />
                <span>{item}</span>
              </div>
            ))}

          </div>

          <Link to="/about" className="hero-primary-button">
            Discover Our Company
            <ArrowUpRight size={18} />
          </Link>

        </div>

        <div className="home-why-visual">

          <div className="why-visual-glow"></div>

          <div className="why-feature-card">
            <div className="why-feature-icon">
              <Rocket size={34} />
            </div>

            <span>OUR MISSION</span>
            <h3>Make Your Business Future Ready.</h3>

            <p>
              Better strategy. Smarter technology. Bigger possibilities.
            </p>

            <div className="why-feature-stats">
              <div>
                <strong>360°</strong>
                <span>Solutions</span>
              </div>

              <div>
                <strong>8+</strong>
                <span>Services</span>
              </div>
            </div>
          </div>

        </div>

      </section>
      {/* TESTIMONIALS SECTION */}
      <TestimonialsSection />

      {/* CTA SECTION */}
      <section className="home-cta-section">

        <div className="cta-glow"></div>

        <div className="home-cta-content">
          <span>LET'S BUILD YOUR FUTURE</span>

          <h2>
            Ready to Take Your Business
            <span> To the Next Level?</span>
          </h2>

          <p>
            Let's discuss your ideas and create something amazing together.
          </p>

          <Link to="/contact" className="cta-action-button">
            Get Started Today
            <ArrowRight size={19} />
          </Link>
        </div>

      </section>

    </main>
  );
}

export default Home;

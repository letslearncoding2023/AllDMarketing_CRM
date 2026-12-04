
import {
  Target,
  Eye,
  Rocket,
  Lightbulb,
  ShieldCheck,
  Users,
  Code2,
  Zap,
  ArrowUpRight,
} from "lucide-react";

import { Link } from "react-router-dom";
import SEO from "../components/SEO";

function About() {
  return (
    <>
      {/* SEO */}
      <SEO
        title="About Us | ALLDMARKETING - Digital Growth & Technology"
        description="Discover ALLDMARKETING, your digital growth partner for digital marketing, web development, AI automation, branding and intelligent technology solutions."
        keywords="About ALLDMARKETING, Digital Marketing Agency, Web Development Company, AI Automation, Digital Technology Solutions"
      />

      <main className="about-page">

        {/* HERO */}
        <section className="about-hero">
          <div className="about-hero-content">
            <span className="about-tag">
              <Rocket size={16} /> ABOUT ALLDMARKETING
            </span>

            <h1>
              We Transform Ideas Into
              <span className="about-gradient"> Digital Reality.</span>
            </h1>

            <p>
              We combine creativity, technology, digital marketing and
              AI automation to help businesses build a smarter digital future.
            </p>

            <Link to="/contact" className="about-cta">
              Let's Work Together <ArrowUpRight size={18} />
            </Link>
          </div>
        </section>

        {/* INTRO */}
        <section className="about-intro">
          <div className="about-intro-left">
            <span className="about-section-tag">WHO WE ARE</span>
            <h2>
              Your Digital Growth
              <span className="about-gradient"> Partner.</span>
            </h2>
          </div>

          <div className="about-intro-right">
            <p>
              ALLDMARKETING is a digital solutions company focused on
              helping businesses grow through modern technology,
              creative design, strategic marketing and intelligent automation.
            </p>

            <p>
              From building websites and brands to developing AI-driven
              systems, our goal is to make technology useful, scalable
              and accessible for businesses.
            </p>
          </div>
        </section>

        {/* MISSION / VISION */}
        <section className="about-purpose">

          <div className="about-purpose-card">
            <div className="about-purpose-icon">
              <Target size={30} />
            </div>

            <span>OUR MISSION</span>

            <h3>Empowering Businesses With Technology.</h3>

            <p>
              To deliver creative, reliable and intelligent digital solutions
              that help businesses improve performance, simplify operations
              and achieve sustainable growth.
            </p>
          </div>

          <div className="about-purpose-card">
            <div className="about-purpose-icon vision-icon">
              <Eye size={30} />
            </div>

            <span>OUR VISION</span>

            <h3>Building A Smarter Digital Future.</h3>

            <p>
              To become a trusted digital technology partner for businesses
              by combining innovation, creativity, automation and
              next-generation technology.
            </p>
          </div>

        </section>

        {/* VALUES */}
        <section className="about-values">

          <div className="about-section-heading">
            <span className="about-section-tag">OUR VALUES</span>
            <h2>What Makes Us Different?</h2>
            <p>
              We believe great technology begins with great ideas,
              collaboration and commitment.
            </p>
          </div>

          <div className="about-values-grid">

            <div className="about-value-card">
              <Lightbulb size={30} />
              <h3>Innovation</h3>
              <p>
                We explore modern ideas and technologies to create
                better business solutions.
              </p>
            </div>

            <div className="about-value-card">
              <ShieldCheck size={30} />
              <h3>Quality</h3>
              <p>
                We focus on reliable, professional and scalable
                solutions for every project.
              </p>
            </div>

            <div className="about-value-card">
              <Users size={30} />
              <h3>Collaboration</h3>
              <p>
                We work with businesses to understand their goals
                and build solutions together.
              </p>
            </div>

            <div className="about-value-card">
              <Rocket size={30} />
              <h3>Growth</h3>
              <p>
                We focus on meaningful improvements, digital
                transformation and business growth.
              </p>
            </div>

          </div>
        </section>

        {/* TECHNOLOGY */}
        <section className="about-tech">

          <div className="about-tech-content">
            <span className="about-section-tag">OUR EXPERTISE</span>

            <h2>
              Technology That
              <span className="about-gradient"> Moves Businesses Forward.</span>
            </h2>

            <p>
              We bring digital marketing, software development,
              automation, analytics and cloud technologies together
              under one roof.
            </p>

            <div className="about-tech-list">
              <div><Code2 /> Web & Software Development</div>
              <div><Zap /> AI & Business Automation</div>
              <div><Rocket /> Digital Marketing & Branding</div>
              <div><ShieldCheck /> IT & Cloud Solutions</div>
            </div>
          </div>

          <div className="about-tech-visual">
            <div className="about-tech-circle circle-outer"></div>
            <div className="about-tech-circle circle-middle"></div>

            <div className="about-tech-logo">
              <span>A</span>
              <small>ALLDMARKETING</small>
            </div>
          </div>

        </section>

        {/* CTA */}
        <section className="about-bottom-cta">
          <span>YOUR NEXT BIG IDEA STARTS HERE</span>

          <h2>Let's Build Your Digital Future.</h2>

          <p>
            Let's turn your ideas into powerful digital experiences.
          </p>

          <Link to="/contact" className="about-cta">
            Contact Our Team <ArrowUpRight size={18} />
          </Link>
        </section>

      </main>
    </>
  );
}

export default About;

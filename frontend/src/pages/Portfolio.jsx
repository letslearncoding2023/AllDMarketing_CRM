
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  FolderKanban,
  ExternalLink,
  Sparkles,
  RefreshCw,
  Eye,
} from "lucide-react";

import api from "../services/api";
import SEO from "../components/SEO";
import "./Portfolio.css";

function Portfolio() {
  const [projects, setProjects] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchProjects = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/portfolio/published");
      setProjects(response.data.projects || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load portfolio projects."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const categories = useMemo(
    () => [
      "All",
      ...new Set(projects.map((p) => p.category).filter(Boolean)),
    ],
    [projects]
  );

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <>
      {/* PORTFOLIO SEO */}
      <SEO
        title="Our Portfolio | ALLDMARKETING - Creative Digital Projects"
        description="Explore ALLDMARKETING's portfolio of web development, digital marketing, branding, AI automation and creative technology projects."
        keywords="ALLDMARKETING Portfolio, Web Development Projects, Digital Marketing Projects, AI Automation Projects, Branding Portfolio"
      />

      <main className="public-portfolio">
        <section className="public-portfolio-hero">
          <div className="public-portfolio-container">
            <span className="public-portfolio-label">
              <Sparkles size={16} /> OUR WORK
            </span>

            <h1>
              Ideas Into <span>Impact.</span>
            </h1>

            <p>
              Explore our projects, creative solutions and digital
              experiences built to help businesses grow.
            </p>

            <Link to="/contact" className="public-portfolio-cta">
              Start Your Project <ArrowUpRight size={18} />
            </Link>
          </div>
        </section>

        <section className="public-portfolio-section">
          <div className="public-portfolio-container">
            <div className="public-portfolio-heading">
              <div>
                <span>OUR SELECTED WORK</span>
                <h2>Featured Projects</h2>
              </div>

              <button
                className="public-portfolio-refresh"
                onClick={fetchProjects}
                disabled={loading}
              >
                <RefreshCw size={16} /> Refresh
              </button>
            </div>

            {!loading && projects.length > 0 && (
              <div className="public-portfolio-filters">
                {categories.map((category) => (
                  <button
                    key={category}
                    className={
                      activeCategory === category ? "active" : ""
                    }
                    onClick={() => setActiveCategory(category)}
                  >
                    {category}
                  </button>
                ))}
              </div>
            )}

            {loading ? (
              <div className="public-portfolio-message">
                Loading projects...
              </div>
            ) : error ? (
              <div className="public-portfolio-message error">
                {error}
                <button onClick={fetchProjects}>Try Again</button>
              </div>
            ) : filteredProjects.length === 0 ? (
              <div className="public-portfolio-empty">
                <FolderKanban size={42} />
                <h3>No published projects yet</h3>
                <p>Our latest work will appear here soon.</p>
              </div>
            ) : (
              <div className="public-portfolio-grid">
                {filteredProjects.map((project) => (
                  <article
                    className="public-portfolio-card"
                    key={project._id}
                  >
                    <div className="public-portfolio-image">
                      {project.image ? (
                        <img
                          src={project.image}
                          alt={project.title}
                          loading="lazy"
                        />
                      ) : (
                        <div className="public-portfolio-placeholder">
                          <FolderKanban size={48} />
                        </div>
                      )}

                      <span>{project.category}</span>
                    </div>

                    <div className="public-portfolio-card-content">
                      <h3>{project.title}</h3>

                      <p>{project.description}</p>

                      <div className="public-portfolio-tags">
                        {(project.tags || []).map((tag, index) => (
                          <span key={`${tag}-${index}`}>{tag}</span>
                        ))}
                      </div>

                      <div className="public-portfolio-card-actions">
                        <Link
                          to={`/portfolio/${project.slug}`}
                          className="public-portfolio-link"
                        >
                          View Details
                          <Eye size={16} />
                        </Link>

                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="public-portfolio-live"
                          >
                            Live <ExternalLink size={15} />
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        <section className="public-portfolio-bottom">
          <div className="public-portfolio-container">
            <h2>Have a project in mind?</h2>
            <p>Let's build something amazing together.</p>
            <Link to="/contact">
              Let's Talk <ArrowUpRight size={18} />
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}

export default Portfolio;

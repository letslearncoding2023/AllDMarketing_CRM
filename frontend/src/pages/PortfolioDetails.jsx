
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpRight,
  ExternalLink,
  FolderKanban,
  Sparkles,
} from "lucide-react";

import api from "../services/api";
import SEO from "../components/SEO";
import "./PortfolioDetails.css";

function PortfolioDetails() {
  const { slug } = useParams();

  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProject = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get(`/portfolio/slug/${slug}`);

        setProject(
          response.data.project ||
          response.data.portfolio ||
          response.data
        );
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Unable to load project details."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProject();
  }, [slug]);

  if (loading) {
    return (
      <div className="portfolio-details-message">
        Loading project details...
      </div>
    );
  }

  if (error || !project || !project.title) {
    return (
      <>
        <SEO
          title="Project Not Found | ALLDMARKETING"
          description="The requested portfolio project could not be found."
          keywords="ALLDMARKETING Portfolio"
        />

        <div className="portfolio-details-message error">
          <h2>Project Not Found</h2>
          <p>{error || "This project is not available."}</p>
          <Link to="/portfolio">
            <ArrowLeft size={17} /> Back to Portfolio
          </Link>
        </div>
      </>
    );
  }

  return (
    <>
      <SEO
        title={`${project.title} | ALLDMARKETING Portfolio`}
        description={
          project.description ||
          `Explore the ${project.title} project by ALLDMARKETING.`
        }
        keywords={`${project.title}, ${project.category || "Digital Project"}, ALLDMARKETING Portfolio, Web Development, Digital Marketing`}
        image={project.image || "/og-image.jpg"}
      />

      <main className="portfolio-details-page">
        <section className="portfolio-details-hero">
          <div className="portfolio-details-container">
            <Link to="/portfolio" className="portfolio-back-link">
              <ArrowLeft size={17} /> Back to Portfolio
            </Link>

            <span className="portfolio-details-label">
              <Sparkles size={16} /> {project.category || "OUR PROJECT"}
            </span>

            <h1>{project.title}</h1>

            <p>{project.description}</p>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="portfolio-details-cta"
              >
                Visit Live Website <ExternalLink size={17} />
              </a>
            )}
          </div>
        </section>

        <section className="portfolio-details-content">
          <div className="portfolio-details-container">
            <div className="portfolio-details-image">
              {project.image ? (
                <img src={project.image} alt={project.title} />
              ) : (
                <div className="portfolio-details-placeholder">
                  <FolderKanban size={70} />
                </div>
              )}
            </div>

            <div className="portfolio-details-info">
              <div>
                <span>PROJECT OVERVIEW</span>
                <h2>About This Project</h2>
                <p>{project.description}</p>
              </div>

              <div className="portfolio-details-meta">
                <div>
                  <span>Category</span>
                  <strong>{project.category || "General"}</strong>
                </div>

                <div>
                  <span>Project</span>
                  <strong>{project.title}</strong>
                </div>
              </div>

              {project.tags?.length > 0 && (
                <div className="portfolio-details-tags">
                  <h3>Technologies & Services</h3>

                  <div>
                    {project.tags.map((tag, index) => (
                      <span key={`${tag}-${index}`}>{tag}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        <section className="portfolio-details-bottom">
          <div className="portfolio-details-container">
            <h2>Want a project like this?</h2>
            <p>Let's discuss your next digital project.</p>

            <Link to="/contact">
              Start a Project <ArrowUpRight size={18} />
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}

export default PortfolioDetails;

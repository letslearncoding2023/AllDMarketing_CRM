
import { Link, useParams } from "react-router-dom";
import {
    ArrowRight,
    CheckCircle,
    ArrowUpRight,
} from "lucide-react";

import { services } from "../data/services";
import SEO from "../components/SEO";

function ServiceDetails() {
    const { slug } = useParams();

    const service = services.find((item) => item.slug === slug);

    if (!service) {
        return (
            <div className="not-found">
                <SEO
                    title="Service Not Found | ALLDMARKETING"
                    description="The requested service could not be found."
                />

                <h2>Service Not Found</h2>
                <Link to="/">Back To Home</Link>
            </div>
        );
    }

    const Icon = service.icon;

    return (
        <>
            {/* Dynamic SEO */}
            <SEO
                title={`${service.title} | ALLDMARKETING`}
                description={service.description}
                keywords={`${service.title}, Digital Marketing, Web Development, AI Automation, ALLDMARKETING`}
            />

            <main
                className="service-details"
                style={{ "--service-color": service.color }}
            >
                <section className="service-hero">
                    <div className="service-hero-content">
                        <span className="section-tag">
                            ALLDMARKETING SERVICES
                        </span>

                        <div className="large-service-icon">
                            <Icon size={55} />
                        </div>

                        <h1>{service.title}</h1>
                        <h2>{service.subtitle}</h2>

                        <p>{service.description}</p>

                        <Link to="/contact" className="primary-btn">
                            {service.buttonText}
                            <ArrowRight size={18} />
                        </Link>
                    </div>

                    <div className="service-hero-art">
                        <div className="art-circle">
                            <Icon size={110} strokeWidth={1.5} />
                        </div>

                        <div className="art-caption">
                            <span>01 / 08</span>
                            <strong>{service.title}</strong>
                            <small>Smart Solutions. Real Growth.</small>
                        </div>
                    </div>
                </section>

                <section className="detail-section">
                    <div className="section-heading">
                        <span>WHAT WE OFFER</span>
                        <h2>Our {service.title} Solutions</h2>
                        <p>{service.description}</p>
                    </div>

                    <div className="detail-grid">
                        {service.features.map((feature, index) => (
                            <div className="detail-card" key={feature}>
                                <div className="detail-number">
                                    {String(index + 1).padStart(2, "0")}
                                </div>

                                <CheckCircle
                                    color={service.color}
                                    size={24}
                                />

                                <h3>{feature}</h3>

                                <p>
                                    Professional {feature.toLowerCase()} solutions
                                    designed for your business growth.
                                </p>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="benefits-section">
                    <div>
                        <span className="section-tag">
                            WHY CHOOSE US
                        </span>

                        <h2>Benefits of {service.title}</h2>

                        <p>
                            We provide modern solutions with a focus on quality,
                            performance and business results.
                        </p>
                    </div>

                    <div className="benefits-list">
                        {service.benefits.map((benefit) => (
                            <div key={benefit}>
                                <CheckCircle color={service.color} />
                                <strong>{benefit}</strong>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="tools-section">
                    <div className="section-heading">
                        <span>OUR TECHNOLOGY</span>
                        <h2>Tools & Technologies</h2>
                    </div>

                    <div className="tools-grid">
                        {service.tools.map((tool) => (
                            <div className="tool-item" key={tool}>
                                {tool}
                            </div>
                        ))}
                    </div>
                </section>

                <section className="detail-cta">
                    <h2>Ready to Grow With {service.title}?</h2>

                    <p>
                        Let's discuss your project and build something amazing.
                    </p>

                    <Link to="/contact" className="white-btn">
                        Get Free Consultation
                        <ArrowUpRight size={18} />
                    </Link>
                </section>
            </main>
        </>
    );
}

export default ServiceDetails;

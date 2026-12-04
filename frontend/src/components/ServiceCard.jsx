
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

function ServiceCard({ service }) {
  const Icon = service.icon;

  return (
    <Link
      to={`/services/${service.slug}`}
      className="service-card"
      style={{ "--service-color": service.color }}
    >
      <div className="service-card-top">
        <div className="service-icon">
          <Icon size={30} strokeWidth={1.8} />
        </div>

        <span className="service-arrow">
          <ArrowUpRight size={21} />
        </span>
      </div>

      <div className="service-card-content">
        <span className="service-label">OUR EXPERTISE</span>

        <h3>{service.title}</h3>

        <p>{service.shortDescription}</p>
      </div>

      <div className="service-card-bottom">
        <span>Explore Service</span>
        <span className="service-line"></span>
      </div>
    </Link>
  );
}

export default ServiceCard;

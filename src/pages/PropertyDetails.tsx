import { Bath, BedDouble, MapPin, Ruler } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import InquiryForm from "../components/InquiryForm";
import { getAgent, getProperty } from "../services/storage";

export default function PropertyDetails() {
  const { id = "" } = useParams();
  const property = getProperty(id);

  if (!property) {
    return (
      <section className="section page-top">
        <h1>Property not found</h1>
        <Link className="solid-button compact" to="/properties">Return to listings</Link>
      </section>
    );
  }

  const agent = getAgent(property.agentId);

  return (
    <section className="section page-top">
      <div className="detail-hero">
        <div>
          <p className="eyebrow">{property.status === "sale" ? "For sale" : "For rent"} · {property.type}</p>
          <h1>{property.title}</h1>
          <p className="muted with-icon">
            <MapPin size={17} /> {property.address}
          </p>
        </div>
        <strong className="detail-price">
          {property.price.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 })}
          {property.status === "rent" ? " / mo" : ""}
        </strong>
      </div>

      <div className="gallery">
        {property.images.map((src, index) => (
          <img key={src} src={src} alt={`${property.title} view ${index + 1}`} />
        ))}
      </div>

      <div className="detail-layout">
        <article>
          <div className="spec-row large">
            <span><BedDouble /> {property.bedrooms} beds</span>
            <span><Bath /> {property.bathrooms} baths</span>
            <span><Ruler /> {property.area.toLocaleString()} sqft</span>
          </div>
          <h2>Property overview</h2>
          <p>{property.description}</p>
          <h2>Amenities</h2>
          <div className="pill-row">
            {property.amenities.map((amenity) => <span key={amenity}>{amenity}</span>)}
          </div>
        </article>
        <aside className="side-panel">
          {agent && (
            <Link className="mini-agent" to={`/agents/${agent.id}`}>
              <img src={agent.image} alt={agent.name} />
              <span>
                <strong>{agent.name}</strong>
                <small>{agent.title}</small>
              </span>
            </Link>
          )}
          <h3>Request a private consultation</h3>
          <InquiryForm propertyId={property.id} compact />
        </aside>
      </div>
    </section>
  );
}

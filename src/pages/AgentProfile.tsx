import { Mail, Phone } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import PropertyCard from "../components/PropertyCard";
import { agents } from "../data/seed";
import { getFavorites, getProperties } from "../services/storage";
import { useState } from "react";

export default function AgentProfile() {
  const { id = "" } = useParams();
  const agent = agents.find((item) => item.id === id);
  const [favorites, setFavorites] = useState(getFavorites());

  if (!agent) {
    return (
      <section className="section page-top">
        <h1>Agent not found</h1>
        <Link className="solid-button compact" to="/agents">Return to agents</Link>
      </section>
    );
  }

  const listings = getProperties().filter((property) => property.agentId === agent.id);

  return (
    <section className="section page-top">
      <div className="profile-hero">
        <img src={agent.image} alt={agent.name} />
        <div>
          <p className="eyebrow">{agent.title}</p>
          <h1>{agent.name}</h1>
          <p>{agent.bio}</p>
          <div className="profile-actions">
            <a className="solid-button compact" href={`mailto:${agent.email}`}><Mail size={17} /> Email</a>
            <a className="ghost-button" href={`tel:${agent.phone}`}><Phone size={17} /> {agent.phone}</a>
          </div>
        </div>
      </div>
      <div className="card-grid">
        {listings.map((property) => (
          <PropertyCard key={property.id} property={property} favorites={favorites} onFavoriteChange={setFavorites} />
        ))}
      </div>
    </section>
  );
}

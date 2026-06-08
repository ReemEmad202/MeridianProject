import { Link } from "react-router-dom";
import { agents } from "../data/seed";

export default function Agents() {
  return (
    <section className="section page-top">
      <div className="section-heading">
        <p className="eyebrow">Agents</p>
        <h1>Guidance from focused market specialists.</h1>
        <p>Work with advisors who know how to move carefully through competitive real estate decisions.</p>
      </div>
      <div className="agent-grid">
        {agents.map((agent) => (
          <Link className="agent-profile-card" to={`/agents/${agent.id}`} key={agent.id}>
            <img src={agent.image} alt={agent.name} />
            <div>
              <p className="eyebrow">{agent.closedDeals} closed deals</p>
              <h3>{agent.name}</h3>
              <p>{agent.title}</p>
              <div className="pill-row">
                {agent.specialties.map((specialty) => <span key={specialty}>{specialty}</span>)}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

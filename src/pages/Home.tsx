import { ArrowRight, Award, KeyRound, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import PropertyCard from "../components/PropertyCard";
import PropertyFilters, { initialFilters } from "../components/PropertyFilters";
import { agents } from "../data/seed";
import { useLanguage } from "../i18n/LanguageContext";
import { filterProperties, getFavorites } from "../services/storage";
import { useState } from "react";

export default function Home() {
  const [filters, setFilters] = useState(initialFilters);
  const [favorites, setFavorites] = useState(getFavorites());
  const featured = filterProperties(filters).filter((property) => property.featured).slice(0, 3);
  const { t } = useLanguage();

  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">{t("heroEyebrow")}</p>
          <h1>{t("heroTitle")}</h1>
          <p>{t("heroText")}</p>
          <div className="hero-actions">
            <Link className="solid-button" to="/properties">
              {t("exploreListings")} <ArrowRight size={18} />
            </Link>
            <Link className="ghost-button" to="/agents">
              {t("meetAgents")}
            </Link>
          </div>
        </div>
        <div className="hero-panel">
          <PropertyFilters filters={filters} onChange={setFilters} />
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <p className="eyebrow">{t("featuredPortfolio")}</p>
          <h2>{t("featuredTitle")}</h2>
          <Link className="text-link" to="/properties">
            {t("seeEveryListing")}
          </Link>
        </div>
        <div className="card-grid">
          {featured.map((property) => (
            <PropertyCard key={property.id} property={property} favorites={favorites} onFavoriteChange={setFavorites} />
          ))}
        </div>
      </section>

      <section className="section band">
        <div className="metric-grid">
          <div>
            <Award />
            <strong>$2.1B+</strong>
            <span>closed portfolio value</span>
          </div>
          <div>
            <KeyRound />
            <strong>350+</strong>
            <span>successful client moves</span>
          </div>
          <div>
            <ShieldCheck />
            <strong>24h</strong>
            <span>average inquiry response</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <p className="eyebrow">{t("trustedAdvisors")}</p>
          <h2>{t("trustedTitle")}</h2>
        </div>
        <div className="agent-strip">
          {agents.map((agent) => (
            <Link className="agent-card" to={`/agents/${agent.id}`} key={agent.id}>
              <img src={agent.image} alt={agent.name} />
              <strong>{agent.name}</strong>
              <span>{agent.title}</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}

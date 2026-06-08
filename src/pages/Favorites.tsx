import { Link, Navigate } from "react-router-dom";
import PropertyCard from "../components/PropertyCard";
import { getFavorites, getProperties, getSession } from "../services/storage";
import { useState } from "react";

export default function Favorites() {
  const session = getSession();
  const [favorites, setFavorites] = useState(getFavorites());

  if (!session) return <Navigate to="/login" replace />;

  const listings = getProperties().filter((property) => favorites.includes(property.id));

  return (
    <section className="section page-top">
      <div className="section-heading">
        <p className="eyebrow">Saved homes</p>
        <h1>Your favorites</h1>
        <p>Keep track of residences you want to revisit or discuss with an advisor.</p>
      </div>
      {listings.length ? (
        <div className="card-grid">
          {listings.map((property) => (
            <PropertyCard key={property.id} property={property} favorites={favorites} onFavoriteChange={setFavorites} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <h2>No favorites yet</h2>
          <p>Browse listings and select the heart icon to save properties here.</p>
          <Link className="solid-button compact" to="/properties">Explore listings</Link>
        </div>
      )}
    </section>
  );
}

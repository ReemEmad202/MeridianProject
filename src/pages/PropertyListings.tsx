import { useMemo, useState } from "react";
import PropertyCard from "../components/PropertyCard";
import PropertyFilters, { initialFilters } from "../components/PropertyFilters";
import { useLanguage } from "../i18n/LanguageContext";
import { filterProperties, getFavorites } from "../services/storage";

export default function PropertyListings() {
  const [filters, setFilters] = useState(initialFilters);
  const [favorites, setFavorites] = useState(getFavorites());
  const listings = useMemo(() => filterProperties(filters), [filters]);
  const { t } = useLanguage();

  return (
    <section className="section page-top">
      <div className="section-heading">
        <p className="eyebrow">{t("listingsEyebrow")}</p>
        <h1>{t("listingsTitle")}</h1>
        <p>{t("listingsText")}</p>
      </div>
      <PropertyFilters filters={filters} onChange={setFilters} />
      <p className="result-count">
        {listings.length} {listings.length === 1 ? t("listingSingular") : t("listingPlural")} {t("resultAvailable")}
      </p>
      <div className="card-grid">
        {listings.map((property) => (
          <PropertyCard key={property.id} property={property} favorites={favorites} onFavoriteChange={setFavorites} />
        ))}
      </div>
    </section>
  );
}

import { MapPin } from "lucide-react";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import PropertyFilters, { initialFilters } from "../components/PropertyFilters";
import { useLanguage } from "../i18n/LanguageContext";
import { filterProperties } from "../services/storage";

const markerPositions = [
  { x: 38, y: 34 },
  { x: 72, y: 57 },
  { x: 54, y: 42 },
  { x: 29, y: 64 },
  { x: 63, y: 27 },
  { x: 46, y: 72 },
];

export default function PropertyMapSearch() {
  const [filters, setFilters] = useState(initialFilters);
  const listings = useMemo(() => filterProperties(filters), [filters]);
  const [selectedId, setSelectedId] = useState(listings[0]?.id ?? "");
  const { language, t } = useLanguage();
  const selected = listings.find((property) => property.id === selectedId) ?? listings[0];

  return (
    <section className="section page-top">
      <div className="section-heading">
        <p className="eyebrow">{t("mapEyebrow")}</p>
        <h1>{t("mapTitle")}</h1>
        <p>{t("mapText")}</p>
      </div>
      <PropertyFilters filters={filters} onChange={setFilters} />

      <div className="map-search-layout">
        <div className="map-panel" aria-label={t("mapSearch")}>
          <span className="map-hint">{t("mapHint")}</span>
          {listings.map((property, index) => {
            const position = markerPositions[index % markerPositions.length];
            return (
              <button
                key={property.id}
                className={`map-marker ${selected?.id === property.id ? "active" : ""}`}
                style={{ left: `${position.x}%`, top: `${position.y}%` }}
                onClick={() => setSelectedId(property.id)}
                aria-label={property.title}
              >
                <MapPin size={18} />
              </button>
            );
          })}
        </div>

        <aside className="map-results">
          <p className="result-count">
            {listings.length} {listings.length === 1 ? t("listingSingular") : t("listingPlural")} {t("resultAvailable")}
          </p>
          {selected && (
            <article className="selected-listing">
              <img src={selected.images[0]} alt={selected.title} />
              <p className="eyebrow">{t("selectedListing")}</p>
              <h2>{selected.title}</h2>
              <p>{selected.location}</p>
              <strong>
                {selected.price.toLocaleString(language === "ar" ? "ar-EG" : "en-US", {
                  style: "currency",
                  currency: "USD",
                  maximumFractionDigits: 0,
                })}
                {selected.status === "rent" ? t("perMonth") : ""}
              </strong>
              <Link className="solid-button compact" to={`/properties/${selected.id}`}>
                {t("openDetails")}
              </Link>
            </article>
          )}
        </aside>
      </div>
    </section>
  );
}

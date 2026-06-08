import { Bath, BedDouble, Heart, MapPin, Ruler } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";
import { getSession, toggleFavorite } from "../services/storage";
import type { Property } from "../types/models";

interface Props {
  property: Property;
  favorites: string[];
  onFavoriteChange?: (favorites: string[]) => void;
}

const money = (value: number, status: Property["status"], language: string, perMonth: string) =>
  new Intl.NumberFormat(language === "ar" ? "ar-EG" : "en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value) + (status === "rent" ? perMonth : "");

export default function PropertyCard({ property, favorites, onFavoriteChange }: Props) {
  const navigate = useNavigate();
  const { language, t } = useLanguage();
  const isFavorite = favorites.includes(property.id);

  const favorite = () => {
    if (!getSession()) {
      navigate("/login");
      return;
    }
    onFavoriteChange?.(toggleFavorite(property.id));
  };

  return (
    <article className="property-card">
      <div className="property-image">
        <img src={property.images[0]} alt={property.title} />
        <span>{property.status === "sale" ? t("forSale") : t("forRent")}</span>
        <button className={`favorite-button ${isFavorite ? "active" : ""}`} onClick={favorite} aria-label="Toggle favorite">
          <Heart size={18} fill={isFavorite ? "currentColor" : "none"} />
        </button>
      </div>
      <div className="property-body">
        <p className="eyebrow">{property.type}</p>
        <h3>{property.title}</h3>
        <p className="muted with-icon">
          <MapPin size={16} /> {property.location}
        </p>
        <strong className="price">{money(property.price, property.status, language, t("perMonth"))}</strong>
        <div className="spec-row">
          <span>
            <BedDouble size={16} /> {property.bedrooms}
          </span>
          <span>
            <Bath size={16} /> {property.bathrooms}
          </span>
          <span>
            <Ruler size={16} /> {property.area.toLocaleString(language === "ar" ? "ar-EG" : "en-US")} {t("sqft")}
          </span>
        </div>
        <Link className="text-link" to={`/properties/${property.id}`}>
          {t("viewDetails")}
        </Link>
      </div>
    </article>
  );
}

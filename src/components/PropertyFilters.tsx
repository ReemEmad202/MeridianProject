import { Search } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";
import type { PropertyFilters as FilterType } from "../types/models";

interface Props {
  filters: FilterType;
  onChange: (filters: FilterType) => void;
}

export const initialFilters: FilterType = {
  keyword: "",
  status: "all",
  type: "all",
  bedrooms: "all",
  maxPrice: "",
};

export default function PropertyFilters({ filters, onChange }: Props) {
  const { t } = useLanguage();
  const set = (key: keyof FilterType, value: string) => onChange({ ...filters, [key]: value });

  return (
    <section className="filter-panel" aria-label="Property filters">
      <label className="search-field">
        <Search size={18} />
        <input
          value={filters.keyword}
          onChange={(event) => set("keyword", event.target.value)}
          placeholder={t("searchPlaceholder")}
        />
      </label>
      <select value={filters.status} onChange={(event) => set("status", event.target.value)}>
        <option value="all">{t("saleOrRent")}</option>
        <option value="sale">{t("forSale")}</option>
        <option value="rent">{t("forRent")}</option>
      </select>
      <select value={filters.type} onChange={(event) => set("type", event.target.value)}>
        <option value="all">{t("allTypes")}</option>
        <option value="Villa">Villa</option>
        <option value="Apartment">Apartment</option>
        <option value="Penthouse">Penthouse</option>
        <option value="Townhouse">Townhouse</option>
        <option value="Office">Office</option>
      </select>
      <select value={filters.bedrooms} onChange={(event) => set("bedrooms", event.target.value)}>
        <option value="all">{t("anyBedrooms")}</option>
        <option value="1">{t("oneBedrooms")}</option>
        <option value="2">{t("twoBedrooms")}</option>
        <option value="3">{t("threeBedrooms")}</option>
        <option value="4">{t("fourBedrooms")}</option>
      </select>
      <input
        type="number"
        min="0"
        value={filters.maxPrice}
        onChange={(event) => set("maxPrice", event.target.value)}
        placeholder={t("maxPrice")}
      />
    </section>
  );
}

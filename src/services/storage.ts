import { agents, properties as seedProperties } from "../data/seed";
import type { Inquiry, Property, PropertyFilters, UserSession } from "../types/models";

const keys = {
  properties: "meridian:properties",
  favorites: "meridian:favorites",
  inquiries: "meridian:inquiries",
  session: "meridian:session",
};

const read = <T,>(key: string, fallback: T): T => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
};

const write = <T,>(key: string, value: T) => localStorage.setItem(key, JSON.stringify(value));

export const getProperties = () => read<Property[]>(keys.properties, seedProperties);

export const saveProperties = (value: Property[]) => write(keys.properties, value);

export const resetProperties = () => saveProperties(seedProperties);

export const getProperty = (id: string) => getProperties().find((property) => property.id === id);

export const getAgent = (id: string) => agents.find((agent) => agent.id === id);

export const filterProperties = (filters: PropertyFilters) => {
  return getProperties().filter((property) => {
    const keyword = filters.keyword.trim().toLowerCase();
    const matchesKeyword =
      !keyword ||
      property.title.toLowerCase().includes(keyword) ||
      property.location.toLowerCase().includes(keyword) ||
      property.address.toLowerCase().includes(keyword);
    const matchesStatus = filters.status === "all" || property.status === filters.status;
    const matchesType = filters.type === "all" || property.type === filters.type;
    const matchesBedrooms =
      filters.bedrooms === "all" || property.bedrooms >= Number.parseInt(filters.bedrooms, 10);
    const maxPrice = Number.parseInt(filters.maxPrice, 10);
    const matchesPrice = !filters.maxPrice || property.price <= maxPrice;
    return matchesKeyword && matchesStatus && matchesType && matchesBedrooms && matchesPrice;
  });
};

export const getFavorites = () => read<string[]>(keys.favorites, []);

export const toggleFavorite = (id: string) => {
  const favorites = getFavorites();
  const next = favorites.includes(id) ? favorites.filter((item) => item !== id) : [...favorites, id];
  write(keys.favorites, next);
  return next;
};

export const getInquiries = () => read<Inquiry[]>(keys.inquiries, []);

export const saveInquiry = (inquiry: Omit<Inquiry, "id" | "createdAt">) => {
  const next: Inquiry = {
    ...inquiry,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  };
  write(keys.inquiries, [next, ...getInquiries()]);
  return next;
};

export const getSession = () => read<UserSession | null>(keys.session, null);

export const saveSession = (session: UserSession) => write(keys.session, session);

export const clearSession = () => localStorage.removeItem(keys.session);

export const emptyProperty = (): Property => ({
  id: crypto.randomUUID(),
  title: "",
  location: "",
  address: "",
  price: 0,
  status: "sale",
  type: "Apartment",
  bedrooms: 2,
  bathrooms: 2,
  area: 1200,
  featured: false,
  images: [seedProperties[0].images[0]],
  description: "",
  amenities: ["Concierge", "Parking"],
  agentId: agents[0].id,
});

export type ListingStatus = "sale" | "rent";
export type PropertyType = "Villa" | "Apartment" | "Penthouse" | "Townhouse" | "Office";

export interface Agent {
  id: string;
  name: string;
  title: string;
  phone: string;
  email: string;
  image: string;
  bio: string;
  specialties: string[];
  closedDeals: number;
}

export interface Property {
  id: string;
  title: string;
  location: string;
  address: string;
  price: number;
  status: ListingStatus;
  type: PropertyType;
  bedrooms: number;
  bathrooms: number;
  area: number;
  featured: boolean;
  images: string[];
  description: string;
  amenities: string[];
  agentId: string;
}

export interface Inquiry {
  id: string;
  propertyId?: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  createdAt: string;
}

export interface UserSession {
  name: string;
  email: string;
  role: "visitor" | "admin";
}

export interface PropertyFilters {
  keyword: string;
  status: "all" | ListingStatus;
  type: "all" | PropertyType;
  bedrooms: "all" | "1" | "2" | "3" | "4";
  maxPrice: string;
}

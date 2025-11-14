export interface Address {
  street: string;
  city: string;
  state: string;
  zip: string;
}

export interface Property {
  id: string;
  title: string;
  type: string;
  price_per_sqft: number;
  total_sqft: number;
  address: Address;
  images: string[];
  amenities: string[];
  date_listed: string;
  year_built: number;
  description: string;
}

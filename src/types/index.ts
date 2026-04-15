export interface PG {
  id: string;
  name: string;
  price: number;
  location: string;
  image: string;
  images?: string[];
  amenities: string[];
  isVerified: boolean;
  gender: "Male" | "Female" | "Anyone";
  rating?: number;
}

import type { PG } from "../types";

export const mockPGs: PG[] = [
  {
    id: "pg-1",
    name: "Aura Premium Stays",
    price: 12500,
    location: "Koramangala, Bangalore",
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80",
      "https://images.unsplash.com/photo-1505691938895-1758d7ad519d?w=800&q=80",
      "https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=800&q=80"
    ],
    amenities: ["WiFi", "AC", "Food", "Laundry", "Gym"],
    isVerified: true,
    gender: "Anyone",
    rating: 4.8
  },
  {
    id: "pg-2",
    name: "Zenith Co-Living",
    price: 15000,
    location: "HSR Layout, Bangalore",
    image: "https://images.unsplash.com/photo-1502672260266-1c1c24226133?w=800&q=80",
    amenities: ["WiFi", "AC", "Food", "Parking"],
    isVerified: true,
    gender: "Male"
  },
  {
    id: "pg-3",
    name: "Serenity Girls PG",
    price: 9500,
    location: "Indiranagar, Bangalore",
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800&q=80",
    amenities: ["WiFi", "Food", "Security", "Washing Machine"],
    isVerified: false,
    gender: "Female"
  },
  {
    id: "pg-4",
    name: "Urban Nest",
    price: 18000,
    location: "Whitefield, Bangalore",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
    amenities: ["WiFi", "AC", "Food", "Pool", "Gym", "Parking"],
    isVerified: true,
    gender: "Anyone",
    rating: 4.9
  },
  {
    id: "pg-5",
    name: "Cozy Corners",
    price: 8500,
    location: "Marathahalli, Bangalore",
    image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&q=80",
    amenities: ["WiFi", "Food", "Parking"],
    isVerified: true,
    gender: "Male"
  },
  {
    id: "pg-6",
    name: "The Haven",
    price: 14000,
    location: "Jayanagar, Bangalore",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
    amenities: ["WiFi", "AC", "Food"],
    isVerified: false,
    gender: "Female",
    rating: 4.5
  }
];

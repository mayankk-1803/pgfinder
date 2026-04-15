import * as React from "react";
import type { PG } from "../types";

interface WishlistContextType {
  wishlist: PG[];
  toggleWishlist: (pg: PG) => void;
  isInWishlist: (id: string) => boolean;
}

const WishlistContext = React.createContext<WishlistContextType | undefined>(undefined);

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const [wishlist, setWishlist] = React.useState<PG[]>(() => {
    const saved = localStorage.getItem("pg-wishlist");
    return saved ? JSON.parse(saved) : [];
  });

  React.useEffect(() => {
    localStorage.setItem("pg-wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  const toggleWishlist = (pg: PG) => {
    setWishlist(prev => {
      const exists = prev.some(item => item.id === pg.id);
      if (exists) {
        return prev.filter(item => item.id !== pg.id);
      }
      return [...prev, pg];
    });
  };

  const isInWishlist = (id: string) => wishlist.some(item => item.id === id);

  return (
    <WishlistContext.Provider value={{ wishlist, toggleWishlist, isInWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const context = React.useContext(WishlistContext);
  if (context === undefined) {
    throw new Error("useWishlist must be used within a WishlistProvider");
  }
  return context;
}

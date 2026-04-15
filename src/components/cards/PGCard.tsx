import * as React from "react";
import { Heart, MapPin, CheckCircle, Wifi, Wind, Coffee, Car } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import type { PG } from "../../types";
import { useWishlist } from "../../context/WishlistContext";
import { cn } from "../../lib/utils";

const amenityIcons: Record<string, React.ReactNode> = {
  "WiFi": <Wifi className="w-4 h-4" />,
  "AC": <Wind className="w-4 h-4" />,
  "Food": <Coffee className="w-4 h-4" />,
  "Parking": <Car className="w-4 h-4" />
};

export function PGCard({ pg, index }: { pg: PG; index?: number }) {
  const { toggleWishlist, isInWishlist } = useWishlist();
  const isLiked = isInWishlist(pg.id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index ? index * 0.1 : 0 }}
      whileHover={{ scale: 1.02, y: -4 }}
      className="group relative bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl transition-all overflow-hidden flex flex-col"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
        <img 
          src={pg.image} 
          alt={pg.name} 
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        
        <div className="absolute top-3 left-3 flex gap-2">
          {pg.isVerified && (
            <div className="bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-full text-xs font-semibold text-blue-600 flex items-center gap-1 shadow-sm">
              <CheckCircle className="w-3.5 h-3.5" />
              Verified
            </div>
          )}
        </div>

        <button 
          onClick={(e) => { e.preventDefault(); toggleWishlist(pg); }}
          className="absolute top-3 right-3 p-2 rounded-full bg-white/90 backdrop-blur-sm shadow-sm hover:bg-white transition-colors z-10 focus:outline-none"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={isLiked ? "liked" : "unliked"}
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <Heart className={cn("w-5 h-5 transition-colors", isLiked ? "fill-red-500 text-red-500" : "text-slate-500")} />
            </motion.div>
          </AnimatePresence>
        </button>
      </div>

      <Link to={`/pg/${pg.id}`} className="p-4 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="font-bold text-lg text-slate-900 line-clamp-1 group-hover:text-blue-500 transition-colors">
              {pg.name}
            </h3>
            <p className="text-slate-500 text-sm flex items-center gap-1 mt-1">
              <MapPin className="w-3.5 h-3.5" />
              <span className="line-clamp-1">{pg.location}</span>
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mt-3 mb-4">
           {pg.amenities.slice(0, 3).map((amenity, i) => (
             <div key={i} className="flex items-center gap-1 text-xs text-slate-600 bg-slate-50 py-1 px-2 rounded-lg border border-slate-100">
               {amenityIcons[amenity]}
               <span>{amenity}</span>
             </div>
           ))}
           {pg.amenities.length > 3 && (
             <div className="text-xs text-slate-500 bg-slate-50 py-1 px-2 rounded-lg border border-slate-100">
               +{pg.amenities.length - 3}
             </div>
           )}
        </div>

        <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-xs text-slate-500 font-medium">Starts from</span>
            <span className="font-bold text-lg text-slate-900">₹{pg.price.toLocaleString()}<span className="text-sm font-normal text-slate-500">/mo</span></span>
          </div>
          <div className="text-sm font-medium text-blue-500 bg-blue-50 px-3 py-1.5 rounded-lg group-hover:bg-blue-500 group-hover:text-white transition-colors">
            View Details
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

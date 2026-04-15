import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, PhoneCall, CalendarDays, CheckCircle, Heart, Star, Share2, ChevronLeft } from "lucide-react";
import { mockPGs } from "../data/mockData";
import { Button } from "../components/ui/Button";
import { useWishlist } from "../context/WishlistContext";
import { cn } from "../lib/utils";

export function PGDetailPage() {
  const { id } = useParams();
  const pg = mockPGs.find(p => p.id === id) || mockPGs[0];
  
  const [activeImage, setActiveImage] = useState(0);
  const images = pg.images || [pg.image];
  const { toggleWishlist, isInWishlist } = useWishlist();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="container mx-auto px-4 md:px-6 py-6 pb-24 md:pb-12">
      {/* Breadcrumb / Back Navigation */}
      <Link to="/listings" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-blue-500 transition-colors mb-6 font-medium">
        <ChevronLeft className="w-4 h-4" /> Back to listings
      </Link>
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900">{pg.name}</h1>
            {pg.isVerified && (
              <span className="bg-blue-50 text-blue-600 px-2.5 py-1 rounded-full text-xs font-semibold flex items-center gap-1 border border-blue-100">
                <CheckCircle className="w-3.5 h-3.5" /> Verified
              </span>
            )}
          </div>
          <div className="flex items-center gap-4 text-slate-500 text-sm md:text-base">
            <span className="flex items-center gap-1.5 font-medium underline decoration-slate-300 underline-offset-4">
              <MapPin className="w-4 h-4" /> {pg.location}
            </span>
            {pg.rating && (
              <span className="flex items-center gap-1 font-semibold text-slate-700">
                <Star className="w-4 h-4 text-amber-400 fill-amber-400" /> {pg.rating}
              </span>
            )}
            <span className="text-slate-300">|</span>
            <span>{pg.gender} PG</span>
          </div>
        </div>
        
        <div className="flex gap-3 w-full md:w-auto">
          <Button variant="outline" className="flex-1 md:flex-none gap-2">
            <Share2 className="w-4 h-4" /> Share
          </Button>
          <Button 
            variant="outline" 
            className="flex-1 md:flex-none gap-2"
            onClick={() => toggleWishlist(pg)}
          >
            <Heart className={cn("w-4 h-4 transition-colors", isInWishlist(pg.id) ? "fill-red-500 text-red-500 border-red-500" : "")} /> 
            {isInWishlist(pg.id) ? "Saved" : "Save"}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Image Gallery Carousel */}
          <div className="rounded-3xl overflow-hidden border border-slate-100 shadow-sm bg-white">
            <div className="aspect-[16/9] relative bg-slate-100 w-full overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeImage}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  src={images[activeImage]}
                  alt="Property"
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>
            </div>
            
            {images.length > 1 && (
              <div className="p-3 bg-white flex gap-3 overflow-x-auto">
                {images.map((img, idx) => (
                  <button 
                    key={idx}
                    onClick={() => setActiveImage(idx)}
                    className={cn(
                      "relative w-24 aspect-[4/3] rounded-xl overflow-hidden flex-shrink-0 transition-all border-2",
                      activeImage === idx ? "border-blue-500 opacity-100" : "border-transparent opacity-60 hover:opacity-100"
                    )}
                  >
                    <img src={img} alt={`Thumbnail ${idx}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
            <h2 className="text-xl font-bold text-slate-900 mb-4">About this property</h2>
            <p className="text-slate-600 leading-relaxed">
              Experience comfortable living in this fully-furnished premium paying guest accommodation. 
              Located in the heart of {pg.location.split(',')[0]}, it offers easy access to major tech parks, 
              supermarkets, and public transport. The property is well-maintained with regular housekeeping 
              and robust security measures. Ideal for young professionals seeking a hassle-free lifestyle.
            </p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
            <h2 className="text-xl font-bold text-slate-900 mb-6">What this place offers</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-y-4 gap-x-2">
              {pg.amenities.map(item => (
                <div key={item} className="flex items-center gap-3 text-slate-700">
                  <CheckCircle className="w-5 h-5 text-emerald-500" />
                  <span className="font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sticky Booking Card */}
        <div className="lg:col-span-1">
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] sticky top-28">
            <div className="mb-6">
              <span className="text-3xl font-bold text-slate-900">₹{pg.price.toLocaleString()}</span>
              <span className="text-slate-500 font-medium whitespace-nowrap text-lg"> / month</span>
            </div>

            <div className="space-y-4 mb-8">
              <div className="flex justify-between py-3 border-b border-slate-100">
                <span className="text-slate-500">Security Deposit</span>
                <span className="font-semibold text-slate-900">₹{(pg.price * 2).toLocaleString()}</span>
              </div>
              <div className="flex justify-between py-3 border-b border-slate-100">
                <span className="text-slate-500">Lock-in Period</span>
                <span className="font-semibold text-slate-900">3 Months</span>
              </div>
              <div className="flex justify-between py-3 border-b border-slate-100">
                <span className="text-slate-500">Notice Period</span>
                <span className="font-semibold text-slate-900">1 Month</span>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <Button size="lg" className="w-full text-lg">Request to Book</Button>
              <Button variant="outline" size="lg" className="w-full text-lg gap-2">
                <CalendarDays className="w-5 h-5" /> Schedule Visit
              </Button>
            </div>
            
            <div className="mt-6 pt-6 border-t border-slate-100 text-center">
              <p className="text-sm text-slate-500 mb-3">Or talk to the owner</p>
              <Button variant="ghost" className="w-full gap-2 text-blue-600 hover:text-blue-700 hover:bg-blue-50 focus:ring-blue-500/20">
                <PhoneCall className="w-4 h-4" /> +91 98765 43210
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

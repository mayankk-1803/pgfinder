import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { PGCard } from "../components/cards/PGCard";
import { mockPGs } from "../data/mockData";
import { useDebounce } from "../hooks/useDebounce";
import { Filter, Search, SlidersHorizontal } from "lucide-react";
import { staggerContainer } from "../components/animations/variants";
import { Button } from "../components/ui/Button";

export function PGListingPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearch = useDebounce(searchTerm, 300);
  
  // Basic filters
  const [priceRange, setPriceRange] = useState<number>(20000);
  const [genderFilter, setGenderFilter] = useState<"All" | "Male" | "Female" | "Anyone">("All");

  const filteredPGs = useMemo(() => {
    return mockPGs.filter(pg => {
      // Search term filter
      const matchesSearch = pg.name.toLowerCase().includes(debouncedSearch.toLowerCase()) || 
                            pg.location.toLowerCase().includes(debouncedSearch.toLowerCase());
      
      // Price filter
      const matchesPrice = pg.price <= priceRange;
      
      // Gender filter
      const matchesGender = genderFilter === "All" ? true : pg.gender === genderFilter;

      return matchesSearch && matchesPrice && matchesGender;
    });
  }, [debouncedSearch, priceRange, genderFilter]);

  return (
    <div className="container mx-auto px-4 md:px-6 py-8">
      {/* Search Header */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Explore Stay Options</h1>
          <p className="text-slate-500 mt-1">Showing {filteredPGs.length} properties</p>
        </div>
        
        <div className="w-full md:w-auto flex gap-2">
          <div className="relative w-full md:w-[320px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search location or PG name..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full h-12 pl-10 pr-4 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
          </div>
          <Button 
            variant="outline" 
            className="md:hidden shrink-0 px-3"
          >
            <SlidersHorizontal className="w-5 h-5" />
          </Button>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar Filter - Desktop */}
        <div className="hidden md:block w-72 shrink-0">
          <div className="bg-white rounded-2xl border border-slate-100 p-6 sticky top-28 shadow-sm">
            <div className="flex items-center gap-2 font-bold text-lg mb-6 text-slate-900 border-b border-slate-100 pb-4">
              <Filter className="w-5 h-5" />
              Filters
            </div>
            
            {/* Price Filter */}
            <div className="mb-8">
              <label className="font-semibold text-sm text-slate-700 block mb-3">Max Price: ₹{priceRange}</label>
              <input 
                type="range" 
                min="5000" 
                max="30000" 
                step="500" 
                value={priceRange} 
                onChange={(e) => setPriceRange(parseInt(e.target.value))}
                className="w-full accent-blue-500"
              />
              <div className="flex justify-between text-xs text-slate-400 mt-2">
                <span>₹5k</span>
                <span>₹30k</span>
              </div>
            </div>

            {/* Gender Filter */}
            <div className="mb-8">
              <label className="font-semibold text-sm text-slate-700 block mb-3">Gender Preferences</label>
              <div className="flex flex-col gap-2">
                {["All", "Male", "Female", "Anyone"].map(opt => (
                  <label key={opt} className="flex items-center gap-3 cursor-pointer">
                    <input 
                      type="radio" 
                      name="gender" 
                      checked={genderFilter === opt}
                      onChange={() => setGenderFilter(opt as any)}
                      className="w-4 h-4 text-blue-500 rounded focus:ring-blue-500 accent-blue-500"
                    />
                    <span className="text-slate-600 text-sm">{opt}</span>
                  </label>
                ))}
              </div>
            </div>

            <Button variant="outline" className="w-full" onClick={() => {
              setPriceRange(20000); setGenderFilter("All"); setSearchTerm("");
            }}>Reset Filters</Button>
          </div>
        </div>

        {/* Listings Grid */}
        <div className="flex-1 min-h-[500px]">
          {filteredPGs.length > 0 ? (
            <motion.div 
              key={filteredPGs.length}
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filteredPGs.map((pg, i) => (
                <PGCard key={pg.id} pg={pg} index={i} />
              ))}
            </motion.div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center p-8 bg-white border border-slate-100 rounded-2xl shadow-sm">
              <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-4">
                <Search className="w-10 h-10 text-slate-300" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">No PGs found</h3>
              <p className="text-slate-500 max-w-sm mb-6">
                We couldn't find any stays matching your current filters. Try adjusting your search criteria.
              </p>
              <Button onClick={() => {
                setPriceRange(20000); setGenderFilter("All"); setSearchTerm("");
              }}>Clear Filters</Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

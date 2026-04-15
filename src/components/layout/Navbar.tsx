import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Menu, X, User } from "lucide-react";
import { Button } from "../ui/Button";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "glass shadow-sm py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 z-50">
          <div className="w-8 h-8 rounded-lg bg-blue-500 flex items-center justify-center">
            <span className="text-white font-bold text-lg leading-none">P</span>
          </div>
          <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-700">
            PG Finder
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <Link to="/" className={`font-medium transition-colors hover:text-blue-500 ${location.pathname === '/' ? 'text-blue-500' : 'text-slate-600'}`}>Home</Link>
          <Link to="/listings" className={`font-medium transition-colors hover:text-blue-500 ${location.pathname === '/listings' ? 'text-blue-500' : 'text-slate-600'}`}>Listings</Link>
          <button className="text-slate-600 hover:text-blue-500 transition-colors">
            <Search className="w-5 h-5" />
          </button>
          <div className="h-6 w-[1px] bg-slate-200" />
          <Link to="/auth">
            <Button variant="ghost" size="sm" className="gap-2">
              <User className="w-4 h-4" />
              Sign In
            </Button>
          </Link>
        </nav>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden z-50 p-2 text-slate-600"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-full left-0 right-0 glass shadow-lg border-t border-white/20 p-4 flex flex-col gap-4 md:hidden"
            >
              <Link to="/" onClick={() => setMobileMenuOpen(false)} className="p-3 rounded-xl hover:bg-slate-100 font-medium text-slate-700">Home</Link>
              <Link to="/listings" onClick={() => setMobileMenuOpen(false)} className="p-3 rounded-xl hover:bg-slate-100 font-medium text-slate-700">Listings</Link>
              <Link to="/auth" onClick={() => setMobileMenuOpen(false)}>
                <Button className="w-full justify-center">Sign In</Button>
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}

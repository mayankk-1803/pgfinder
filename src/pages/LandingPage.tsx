import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "../components/animations/variants";
import { PGCard } from "../components/cards/PGCard";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { mockPGs } from "../data/mockData";
import { Search, ShieldCheck, Zap, HeartHandshake } from "lucide-react";

export function LandingPage() {
  const featuredPGs = mockPGs.slice(0, 3);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-blue-500/10 blur-[100px] rounded-full pointer-events-none" />
        
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="text-center max-w-3xl mx-auto"
          >
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 text-blue-600 font-medium text-sm mb-6 border border-blue-100">
              <Zap className="w-4 h-4" />
              <span>Premium stays for modern professionals</span>
            </motion.div>
            
            <motion.h1 variants={fadeUp} className="text-5xl md:text-7xl font-bold tracking-tight text-slate-900 mb-6 font-sans">
              Find Your Perfect <br className="hidden md:block"/> 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-blue-400">PG Stay</span>
            </motion.h1>
            
            <motion.p variants={fadeUp} className="text-lg md:text-xl text-slate-500 mb-10 max-w-2xl mx-auto">
              Discover verified, comfortable, and affordable paying guest accommodations that feel just like home.
            </motion.p>
            
            <motion.div variants={fadeUp} className="max-w-2xl mx-auto bg-white p-4 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 flex flex-col md:flex-row gap-3 relative z-20">
              <div className="flex-1">
                <Input label="Location (e.g., Koramangala)" className="border-none bg-slate-50 shadow-inner h-14" />
              </div>
              <Button size="lg" className="h-14 gap-2 w-full md:w-auto px-8 shrink-0">
                <Search className="w-5 h-5" />
                Search
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Featured Section */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-3">Featured Properties</h2>
              <p className="text-slate-500">Handpicked stays for the best experience.</p>
            </div>
            <Button variant="ghost" className="hidden md:flex">View all</Button>
          </div>
          
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {featuredPGs.map((pg, i) => (
              <PGCard key={pg.id} pg={pg} index={i} />
            ))}
          </motion.div>
          
          <div className="mt-8 text-center md:hidden">
            <Button variant="outline" className="w-full">View all properties</Button>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-3">How It Works</h2>
            <p className="text-slate-500">Your dream stay is three steps away.</p>
          </div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-12"
          >
            {[
              { icon: <Search className="w-8 h-8 text-blue-500" />, title: "1. Search", desc: "Find listings based on your location and budget preferences easily.", color: "bg-blue-50" },
              { icon: <ShieldCheck className="w-8 h-8 text-emerald-500" />, title: "2. Visit", desc: "Schedule a visit to verify the property and amenities personally.", color: "bg-emerald-50" },
              { icon: <HeartHandshake className="w-8 h-8 text-purple-500" />, title: "3. Book", desc: "Secure your stay hassle-free with our verified partners.", color: "bg-purple-50" }
            ].map((step, i) => (
              <motion.div key={i} variants={fadeUp} className="text-center px-4">
                <div className={`w-20 h-20 mx-auto rounded-3xl ${step.color} flex items-center justify-center mb-6`}>
                  {step.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{step.title}</h3>
                <p className="text-slate-500">{step.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}

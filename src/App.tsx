import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { LandingPage } from "./pages/LandingPage";
import { PGListingPage } from "./pages/PGListingPage";
import { PGDetailPage } from "./pages/PGDetailPage";
import { AuthPage } from "./pages/AuthPage";
import { WishlistProvider } from "./context/WishlistContext";
import { AnimatePresence } from "framer-motion";
import { useEffect } from "react";

// To make scroll top reset on route changes
function ScrollToTop() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return null;
}

function App() {
  return (
    <WishlistProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="flex flex-col min-h-screen bg-slate-50">
          <Navbar />
          <main className="flex-1 flex flex-col relative w-full pt-[80px]">
            <AnimatePresence mode="wait">
              <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/listings" element={<PGListingPage />} />
                <Route path="/pg/:id" element={<PGDetailPage />} />
                <Route path="/auth" element={<AuthPage />} />
              </Routes>
            </AnimatePresence>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </WishlistProvider>
  );
}

export default App;

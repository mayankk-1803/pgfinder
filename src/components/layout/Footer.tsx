import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="bg-white border-t border-slate-100 py-12 mt-20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-blue-500 flex items-center justify-center">
                <span className="text-white font-bold text-lg leading-none">P</span>
              </div>
              <span className="text-xl font-bold text-slate-900">PG Finder</span>
            </Link>
            <p className="text-slate-500 max-w-sm">
              We help you find the perfect, verified PG accommodations securely and easily. 
              Modern living starts here.
            </p>
          </div>
          
          <div>
            <h3 className="font-semibold text-slate-900 mb-4">Company</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-slate-500 hover:text-blue-500 transition-colors">About Us</a></li>
              <li><a href="#" className="text-slate-500 hover:text-blue-500 transition-colors">Careers</a></li>
              <li><a href="#" className="text-slate-500 hover:text-blue-500 transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-slate-900 mb-4">Support</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-slate-500 hover:text-blue-500 transition-colors">Help Center</a></li>
              <li><a href="#" className="text-slate-500 hover:text-blue-500 transition-colors">Safety</a></li>
              <li><a href="#" className="text-slate-500 hover:text-blue-500 transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-400">
          <p>© {new Date().getFullYear()} PG Finder. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-slate-900 transition-colors">Privacy</a>
            <a href="#" className="hover:text-slate-900 transition-colors">Terms</a>
            <a href="#" className="hover:text-slate-900 transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

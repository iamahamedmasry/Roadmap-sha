
import React, { useState } from 'react';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex items-center">
              <a href="#/" className="flex items-center space-x-2">
                <span className="text-2xl font-black tracking-tighter bg-gradient-to-r from-blue-700 to-indigo-800 bg-clip-text text-transparent">
                  RoadmapSha <span className="text-blue-500 text-sm">LK</span>
                </span>
              </a>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#/" className="text-slate-600 hover:text-blue-700 font-bold text-xs uppercase tracking-widest transition-colors">Home</a>
              <a href="#/about" className="text-slate-600 hover:text-blue-700 font-bold text-xs uppercase tracking-widest transition-colors">About</a>
              <a href="#/explore" className="text-slate-600 hover:text-blue-700 font-bold text-xs uppercase tracking-widest transition-colors">Courses</a>
              <a href="#/blog" className="text-slate-600 hover:text-blue-700 font-bold text-xs uppercase tracking-widest transition-colors">Blog</a>
              <a href="#/contact" className="text-slate-600 hover:text-blue-700 font-bold text-xs uppercase tracking-widest transition-colors">Contact</a>
              <a href="#/explore" className="bg-blue-600 text-white px-6 py-2.5 rounded-full font-bold text-xs uppercase tracking-widest hover:bg-blue-700 transition-all shadow-lg shadow-blue-100">
                Get Started
              </a>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
               <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-slate-500 hover:text-blue-600 focus:outline-none">
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    {isMenuOpen ? (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    ) : (
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
                    )}
                  </svg>
               </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-slate-100 px-4 pt-2 pb-6 space-y-2 shadow-xl">
            <a href="#/" onClick={() => setIsMenuOpen(false)} className="block px-4 py-3 text-sm font-bold text-slate-700 hover:bg-blue-50 rounded-xl">Home</a>
            <a href="#/about" onClick={() => setIsMenuOpen(false)} className="block px-4 py-3 text-sm font-bold text-slate-700 hover:bg-blue-50 rounded-xl">About</a>
            <a href="#/explore" onClick={() => setIsMenuOpen(false)} className="block px-4 py-3 text-sm font-bold text-slate-700 hover:bg-blue-50 rounded-xl">Courses</a>
            <a href="#/blog" onClick={() => setIsMenuOpen(false)} className="block px-4 py-3 text-sm font-bold text-slate-700 hover:bg-blue-50 rounded-xl">Blog</a>
            <a href="#/contact" onClick={() => setIsMenuOpen(false)} className="block px-4 py-3 text-sm font-bold text-slate-700 hover:bg-blue-50 rounded-xl">Contact</a>
            <a href="#/explore" onClick={() => setIsMenuOpen(false)} className="block text-center bg-blue-600 text-white py-4 rounded-xl font-bold uppercase tracking-widest text-xs mt-4">Get Started</a>
          </div>
        )}
      </nav>
      
      <main className="flex-grow">
        {children}
      </main>

      <footer className="bg-slate-900 text-slate-400 py-20 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="col-span-2">
              <span className="text-2xl font-black text-white mb-6 block tracking-tighter">
                RoadmapSha <span className="text-blue-500 text-sm">LK</span>
              </span>
              <p className="max-w-sm text-base font-medium leading-relaxed">
                Empowering Sri Lankan youth to dominate the global tech landscape with clear, localized career roadmaps.
              </p>
            </div>
            <div>
              <h4 className="text-white font-black mb-6 uppercase tracking-widest text-xs">Explore</h4>
              <ul className="space-y-4 text-sm font-bold">
                <li><a href="#/explore" className="hover:text-blue-400 transition-colors">Degree Roadmaps</a></li>
                <li><a href="#/about" className="hover:text-blue-400 transition-colors">Our Mission</a></li>
                <li><a href="#/blog" className="hover:text-blue-400 transition-colors">Career Insights</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-black mb-6 uppercase tracking-widest text-xs">Support</h4>
              <ul className="space-y-4 text-sm font-bold">
                <li><a href="#/contact" className="hover:text-blue-400 transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-blue-400 transition-colors">Privacy Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-20 pt-10 border-t border-slate-800 text-center">
            <p className="text-xs font-bold tracking-widest text-slate-500">
              © {new Date().getFullYear()} ROADMAPSHA LK. DESIGNED FOR LANKAN EXCELLENCE.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

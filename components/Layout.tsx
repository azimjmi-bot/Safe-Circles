import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, HeartHandshake, ShieldCheck, LifeBuoy, AlertCircle } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Communities', path: '/communities' },
    { name: 'How It Works', path: '/how-it-works' },
    { name: 'Resources', path: '/resources' },
    { name: 'Guidelines', path: '/guidelines' },
    { name: 'Profile', path: '/profile' },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Semantic Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            {/* Logo with explicit aria-label */}
            <Link to="/" className="flex items-center space-x-2 group" aria-label="SafeCircles Home">
              <div className="w-8 h-8 bg-teal-600 rounded-full flex items-center justify-center text-white group-hover:bg-teal-700 transition-colors">
                <HeartHandshake size={18} />
              </div>
              <span className="text-xl font-bold text-slate-800 tracking-tight">SafeCircles</span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex space-x-8" role="navigation">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`text-sm font-medium transition-colors ${
                    isActive(link.path)
                      ? 'text-teal-600'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            {/* CTA Button Desktop */}
            <div className="hidden md:flex">
              <Link
                to="/join"
                className="bg-teal-600 hover:bg-teal-700 text-white px-5 py-2 rounded-full text-sm font-semibold transition-all shadow-sm hover:shadow-md"
              >
                Join Anonymously
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-md text-slate-500 hover:text-slate-800 focus:outline-none"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-100 animate-fadeIn">
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={`block px-3 py-3 rounded-md text-base font-medium ${
                    isActive(link.path)
                      ? 'bg-teal-50 text-teal-700'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-4">
                <Link
                  to="/join"
                  onClick={() => setIsMenuOpen(false)}
                  className="block w-full text-center bg-teal-600 text-white px-4 py-3 rounded-lg font-semibold"
                >
                  Join Anonymously
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Main Content wrapped in semantic tag */}
      <main className="flex-grow">
        {children}
      </main>

      {/* YMYL Compliant Footer */}
      <footer className="bg-slate-900 text-slate-300 pt-12 pb-8 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center space-x-2 mb-4">
                 <div className="w-6 h-6 bg-teal-500 rounded-full flex items-center justify-center text-white">
                  <HeartHandshake size={14} />
                </div>
                <span className="text-lg font-bold text-white">SafeCircles</span>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed">
                A safe, anonymous peer-support platform for mental health and chronic illness communities.
              </p>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-4">Support Groups</h4>
              <ul className="space-y-2 text-sm">
                <li><Link to="/anxiety-support" className="hover:text-teal-400 transition-colors">Anxiety Support</Link></li>
                <li><Link to="/depression-support" className="hover:text-teal-400 transition-colors">Depression Support</Link></li>
                <li><Link to="/grief-support" className="hover:text-teal-400 transition-colors">Grief Support</Link></li>
                <li><Link to="/communities" className="hover:text-teal-400 transition-colors">All Communities</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Platform</h4>
              <ul className="space-y-2 text-sm">
                <li><Link to="/how-it-works" className="hover:text-teal-400 transition-colors">How It Works</Link></li>
                <li><Link to="/join" className="hover:text-teal-400 transition-colors">Sign Up</Link></li>
                <li><Link to="/sitemap" className="hover:text-teal-400 transition-colors">Sitemap</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm">
                <li><Link to="/guidelines" className="hover:text-teal-400 transition-colors">Community Guidelines</Link></li>
                <li><Link to="/resources" className="hover:text-teal-400 transition-colors">Mental Health Resources</Link></li>
                <li><a href="#" className="hover:text-teal-400 transition-colors">Contact Us</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-teal-400 transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-teal-400 transition-colors">Terms of Service</a></li>
              </ul>
            </div>
          </div>
          
          {/* Medical Disclaimer Block - Critical for SEO Trust */}
          <div className="bg-slate-800 rounded-xl p-4 mb-8 text-xs text-slate-400 leading-relaxed flex gap-3 border border-slate-700">
             <AlertCircle size={20} className="flex-shrink-0 text-slate-500" />
             <div>
               <p className="font-semibold text-slate-300 mb-1">Medical Disclaimer</p>
               <p>
                 SafeCircles is a peer-to-peer support community. The content shared here is user-generated and for informational purposes only. It is not intended to be a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition.
               </p>
             </div>
          </div>

          <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500">
             <p>&copy; {new Date().getFullYear()} SafeCircles. All rights reserved.</p>
             <div className="mt-4 md:mt-0 flex items-center space-x-2 bg-slate-800 px-4 py-2 rounded-full border border-slate-700/50">
                <LifeBuoy size={14} className="text-orange-400"/>
                <span className="text-slate-300">
                  <span className="font-semibold text-orange-400">Crisis Help:</span> Contact your local emergency number if in danger.
                </span>
             </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
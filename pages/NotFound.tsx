import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, Home, Search } from 'lucide-react';
import SEOHead from '../components/SEOHead';

const NotFound: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
      <SEOHead 
        title="Page Not Found - SafeCircles" 
        description="The page you are looking for does not exist. Return to SafeCircles to find community support."
        noindex={true}
      />
      
      <div className="w-24 h-24 bg-teal-100 text-teal-600 rounded-full flex items-center justify-center mb-6 animate-pulse">
        <Compass size={48} />
      </div>
      
      <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4 text-center">404 - Lost at Sea?</h1>
      <p className="text-xl text-slate-600 mb-8 max-w-md text-center">
        The page you are looking for seems to have drifted away. Let's get you back to safety.
      </p>
      
      <div className="flex flex-col sm:flex-row gap-4">
        <Link 
          to="/" 
          className="flex items-center gap-2 px-6 py-3 bg-teal-600 text-white font-bold rounded-full hover:bg-teal-700 transition-all shadow-md"
        >
          <Home size={18} />
          Back Home
        </Link>
        <Link 
          to="/communities" 
          className="flex items-center gap-2 px-6 py-3 bg-white text-slate-700 font-bold rounded-full border border-slate-200 hover:bg-slate-50 transition-all"
        >
          <Search size={18} />
          Browse Communities
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
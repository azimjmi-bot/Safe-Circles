import React from 'react';
import { Link } from 'react-router-dom';
import SEOHead from '../components/SEOHead';

// Manual list of core routes. In a larger app, this would be generated dynamically.
const sitemapLinks = [
  { section: "Main", links: [
    { name: "Home", url: "/" },
    { name: "About & How it Works", url: "/how-it-works" },
    { name: "Join SafeCircles", url: "/join" },
    { name: "Sign In / Profile", url: "/profile" },
  ]},
  { section: "Support Topics", links: [
    { name: "Anxiety Support", url: "/anxiety-support" },
    { name: "Depression Support", url: "/depression-support" },
    { name: "Grief Support", url: "/grief-support" },
  ]},
  { section: "Resources", links: [
    { name: "Mental Health Resources", url: "/resources" },
    { name: "Community Guidelines", url: "/guidelines" },
  ]},
  { section: "Communities", links: [
    { name: "All Communities", url: "/communities" },
    { name: "Anxiety & Overthinking", url: "/community/anxiety" },
    { name: "Bipolar & Mood Regulation", url: "/community/bipolar" },
    { name: "Relationship & Marriage", url: "/community/relationships" },
    { name: "Parenting & Family", url: "/community/parenting" },
    { name: "Male Infertility", url: "/community/male-infertility" },
    { name: "Female Infertility", url: "/community/female-infertility" },
    { name: "PCOS Support", url: "/community/pcos" },
    { name: "Menopause Health", url: "/community/menopause" },
    { name: "Thyroid & Hormones", url: "/community/thyroid" },
    { name: "Diabetes Support", url: "/community/diabetes" },
    { name: "Autoimmune Conditions", url: "/community/autoimmune" },
    { name: "Cancer Fighters", url: "/community/cancer" },
    { name: "HIV Support", url: "/community/hiv-support" },
    { name: "Living Abroad", url: "/community/abroad" },
    { name: "Loneliness & Isolation", url: "/community/loneliness" },
  ]}
];

const Sitemap: React.FC = () => {
  return (
    <div className="bg-white min-h-screen py-16">
      <SEOHead 
        title="Sitemap - SafeCircles" 
        description="Navigate all sections of SafeCircles. Find support groups, resources, and community guidelines."
      />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-slate-900 mb-8">Sitemap</h1>
        <p className="text-slate-600 mb-12">Overview of all pages and communities available on SafeCircles.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {sitemapLinks.map((section, idx) => (
            <div key={idx}>
              <h2 className="text-2xl font-bold text-slate-800 mb-6 border-b border-slate-100 pb-2">{section.section}</h2>
              <ul className="space-y-3">
                {section.links.map((link, lIdx) => (
                  <li key={lIdx}>
                    <Link 
                      to={link.url} 
                      className="text-slate-600 hover:text-teal-600 hover:underline transition-colors block py-1"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Sitemap;
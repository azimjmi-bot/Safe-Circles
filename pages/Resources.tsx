import React from 'react';
import { BookOpen, AlertTriangle, Phone } from 'lucide-react';
import SEOHead from '../components/SEOHead';

const articles = [
  { title: "Managing Anxiety in Daily Life", desc: "Simple techniques to ground yourself when things feel overwhelming.", tag: "Self-Care" },
  { title: "Grounding Exercises for Overthinking", desc: "The 5-4-3-2-1 technique and how to use it effectively.", tag: "Technique" },
  { title: "How to Support a Friend Online", desc: "Listening with empathy without taking on the weight of their world.", tag: "Community" },
  { title: "Recognizing Burnout Signs", desc: "Understanding the difference between stress and burnout.", tag: "Work" },
  { title: "Sleep Hygiene Basics", desc: "Why rest matters for your mental health and how to get more of it.", tag: "Health" },
  { title: "Journaling for Clarity", desc: "Getting thoughts out of your head and onto paper.", tag: "Self-Care" },
];

const Resources: React.FC = () => {
  // MedicalWebPage Schema - High Priority for YMYL
  const schema = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "name": "Mental Health Resources & Education",
    "description": "Educational resources for managing anxiety, stress, burnout, and supporting others.",
    "audience": "Patients",
    "specialty": "Psychiatry",
    "lastReviewed": new Date().toISOString().split('T')[0],
    "publisher": {
      "@type": "Organization",
      "name": "SafeCircles"
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen py-16">
      <SEOHead 
        title="Mental Health Resources & Coping Strategies"
        description="Expert-reviewed guides on managing anxiety, sleep hygiene, grounding techniques, and emotional support."
        canonicalUrl="https://safecircles.com/resources"
        schema={schema}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">Resources & Reads</h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Curated articles and tips to help you navigate your mental health journey.
          </p>
        </div>

        {/* Crisis Banner - Prominent */}
        <aside className="bg-orange-50 border-l-4 border-orange-400 p-6 md:p-8 rounded-r-xl mb-16 shadow-sm" role="alert">
          <div className="flex flex-col md:flex-row items-start md:items-center">
            <div className="flex-shrink-0 bg-orange-100 p-3 rounded-full mb-4 md:mb-0 md:mr-6">
              <AlertTriangle className="h-8 w-8 text-orange-500" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-orange-900">In Crisis?</h3>
              <p className="text-orange-800 mt-2 leading-relaxed max-w-3xl">
                If you are thinking about harming yourself or are in immediate danger, please contact your local emergency number or a crisis helpline immediately. This website is a peer support community, not an emergency service.
              </p>
              <div className="mt-4 flex items-center space-x-2 text-orange-900 font-semibold">
                 <Phone size={16} />
                 <span>Please reach out to your local emergency services.</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article, idx) => (
            <article key={idx} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-md transition-all group cursor-pointer">
              <div className="h-48 bg-slate-200 relative overflow-hidden">
                {/* Abstract decorative background instead of image */}
                <div className={`absolute inset-0 bg-gradient-to-br ${
                  idx % 2 === 0 ? 'from-teal-100 to-sky-100' : 'from-sky-100 to-indigo-100'
                }`}></div>
                <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-semibold text-slate-600 uppercase tracking-wide">
                  {article.tag}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-teal-700 transition-colors">{article.title}</h3>
                <p className="text-slate-600 leading-relaxed mb-4">{article.desc}</p>
                <div className="flex items-center text-teal-600 font-medium text-sm">
                  <BookOpen size={16} className="mr-2" />
                  Read Article
                </div>
              </div>
            </article>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Resources;
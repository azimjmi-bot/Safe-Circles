import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import SEOHead from '../components/SEOHead';
import { 
  Brain, Briefcase, GraduationCap, CloudRain, Heart, Baby, Globe, Coffee,
  ArrowRight, Dna, Activity, Shield, Zap, Droplet, Sun, Search
} from 'lucide-react';

const communityList = [
  { 
    id: 'anxiety', 
    title: 'Anxiety & Overthinking', 
    desc: 'Strategies and support for calming the mind.', 
    icon: Brain, 
    color: 'text-rose-500 bg-rose-50',
    tags: ['Mental Health', 'Stress']
  },
  { 
    id: 'bipolar',
    title: 'Bipolar & Mood Regulation', 
    desc: 'Navigating highs and lows with understanding peers.', 
    icon: Zap, 
    color: 'text-violet-600 bg-violet-50', 
    tags: ['Mental Health']
  },
  { 
    id: 'relationships', 
    title: 'Relationship & Marriage', 
    desc: 'Navigating love, conflict, and connection.', 
    icon: Heart, 
    color: 'text-pink-500 bg-pink-50',
    tags: ['Relationships', 'Family']
  },
  { 
    id: 'parenting', 
    title: 'Parenting & Family', 
    desc: 'The joys and struggles of raising children.', 
    icon: Baby, 
    color: 'text-teal-600 bg-teal-50',
    tags: ['Family', 'Relationships']
  },
  { 
    id: 'male-infertility',
    title: 'Male Infertility',
    desc: 'Support for men navigating fertility challenges.',
    icon: Dna,
    color: 'text-blue-700 bg-blue-50',
    tags: ['Health', 'Family', "Men's Health"]
  },
  { 
    id: 'female-infertility',
    title: 'Female Infertility',
    desc: 'A safe space to share the journey to motherhood.',
    icon: Baby,
    color: 'text-rose-500 bg-rose-50',
    tags: ['Health', 'Family', "Women's Health"]
  },
  { 
    id: 'pcos', 
    title: 'PCOS & Hormonal Health', 
    desc: 'Managing symptoms and finding balance together.', 
    icon: Activity, 
    color: 'text-emerald-600 bg-emerald-50', 
    tags: ['Health', "Women's Health"]
  },
  { 
    id: 'menopause', 
    title: 'Menopausal Health', 
    desc: 'Navigating perimenopause and menopause with support.', 
    icon: Sun, 
    color: 'text-orange-500 bg-orange-50', 
    tags: ['Health', "Women's Health"]
  },
  { 
    id: 'thyroid', 
    title: 'Thyroid & Hormones', 
    desc: 'Balancing health with thyroid and hormonal disorders.', 
    icon: Activity, 
    color: 'text-indigo-600 bg-indigo-50', 
    tags: ['Health']
  },
  { 
    id: 'diabetes', 
    title: 'Diabetes Support Circle', 
    desc: 'Tips, support, and community for living with diabetes.', 
    icon: Droplet, 
    color: 'text-sky-600 bg-sky-50', 
    tags: ['Health', 'Chronic Conditions']
  },
  { 
    id: 'autoimmune', 
    title: 'Autoimmune Conditions', 
    desc: 'Support for living with autoimmune disorders.', 
    icon: Shield, 
    color: 'text-orange-600 bg-orange-50', 
    tags: ['Health', 'Chronic Conditions']
  },
  { 
    id: 'cancer', 
    title: 'Cancer Fighters', 
    desc: 'Strength and support for patients and caregivers.', 
    icon: Sun, 
    color: 'text-amber-500 bg-amber-50', 
    tags: ['Health', 'Support']
  },
  { 
    id: 'hiv-support', 
    title: 'HIV Support & Awareness', 
    desc: 'Living positively, breaking stigma, and finding community.', 
    icon: Activity, 
    color: 'text-red-600 bg-red-50', 
    tags: ['Health', 'Chronic Conditions']
  },
  { 
    id: 'abroad', 
    title: 'Living Abroad & Culture', 
    desc: 'Homesickness, culture shock, and expat life.', 
    icon: Globe, 
    color: 'text-indigo-600 bg-indigo-50',
    tags: ['Lifestyle']
  },
  { 
    id: 'loneliness', 
    title: 'Loneliness & Isolation', 
    desc: 'Connecting when you feel alone in the crowd.', 
    icon: Coffee, 
    color: 'text-slate-600 bg-slate-100',
    tags: ['Mental Health', 'Relationships']
  },
];

const Communities: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  // Extract unique tags and sort them
  const filters = ['All', ...Array.from(new Set(communityList.flatMap(c => c.tags))).sort()];

  const filteredCommunities = activeFilter === 'All' 
    ? communityList 
    : communityList.filter(c => c.tags.includes(activeFilter));

  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "Mental Health & Chronic Illness Communities",
    "description": "Browse our anonymous peer support groups for various mental health conditions and chronic illnesses.",
    "mainEntity": {
      "@type": "ItemList",
      "itemListElement": communityList.map((comm, index) => ({
        "@type": "ListItem",
        "position": index + 1,
        "name": comm.title,
        "description": comm.desc,
        "url": `https://safecircles.com/communities#${comm.id}`
      }))
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen py-16">
      <SEOHead 
        title="Find Mental Health Support Groups & Communities"
        description="Browse anonymous support groups for Anxiety, Bipolar, Diabetes, Infertility, and more. Connect with people who understand."
        canonicalUrl="https://safecircles.com/communities"
        schema={schema}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* SB7: Identify the problem specificity */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-900 mb-6">Your struggle has a name.<br/>And it has a community.</h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            General advice doesn't always help specific pain. Find the circle dedicated to exactly what you are going through, populated by people who truly get it.
          </p>
        </div>

        {/* Filter Chips */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                activeFilter === filter
                  ? 'bg-teal-600 text-white shadow-md transform scale-105'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100 hover:border-slate-300'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredCommunities.map((comm) => (
            <div key={comm.id} className="group bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col h-full">
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${comm.color} transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3 shadow-sm`}>
                <comm.icon size={28} />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">{comm.title}</h3>
              <p className="text-slate-600 text-sm mb-4 flex-grow leading-relaxed">{comm.desc}</p>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {comm.tags.map(tag => (
                  <span key={tag} className="text-xs font-medium px-2.5 py-1 bg-slate-50 text-slate-500 rounded-md">
                    {tag}
                  </span>
                ))}
              </div>

              <Link to="/join" className="mt-auto w-full py-3 rounded-xl border-2 border-teal-50 text-teal-700 font-bold text-center hover:bg-teal-600 hover:border-teal-600 hover:text-white transition-all flex items-center justify-center group">
                Enter Circle <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform"/>
              </Link>
            </div>
          ))}

          {filteredCommunities.length === 0 && (
            <div className="col-span-full py-12 text-center bg-white rounded-3xl border border-dashed border-slate-200">
              <Search className="mx-auto h-12 w-12 text-slate-300 mb-4" />
              <p className="text-slate-500 text-lg font-medium">No communities found for this topic.</p>
              <button 
                onClick={() => setActiveFilter('All')} 
                className="mt-2 text-teal-600 font-bold hover:underline"
              >
                View all communities
              </button>
            </div>
          )}
        </div>

        <div className="mt-16 bg-gradient-to-br from-slate-50 to-teal-50/30 rounded-3xl p-8 md:p-12 text-center border border-slate-200">
           <h3 className="text-2xl font-bold text-slate-900 mb-4">Don't see your specific struggle?</h3>
           <p className="text-slate-600 mb-8 max-w-xl mx-auto">We are constantly adding new circles based on what our members need. If you are hurting, we want to build a space for you.</p>
           <button className="text-teal-700 font-bold hover:text-teal-800 flex items-center justify-center mx-auto">
             Suggest a Community <ArrowRight size={16} className="ml-1" />
           </button>
        </div>

      </div>
    </div>
  );
};

export default Communities;
import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, UserX, MessageCircle, Clock, Users, ArrowRight, Heart, Lock, CheckCircle, Star } from 'lucide-react';
import { Community } from '../types';
import SEOHead from '../components/SEOHead';

// SB7: The "Success" proofs (Testimonials)
const testimonials = [
  { id: '1', quote: "I finally found a place where I don't have to pretend I'm okay when I'm not. The weight is lifting.", author: "Member of Anxiety Circle" },
  { id: '2', quote: "Being anonymous helped me open up about things I've kept hidden for years. I realized I wasn't the only one.", author: "Member of Parenting Circle" },
  { id: '3', quote: "The support here is genuine. No judgment, just listening. I feel understood for the first time.", author: "Member of Relationship Circle" },
];

const Home: React.FC = () => {
  // Rich Schema for Organization & Search
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": "SafeCircles",
      "url": "https://safecircles.com",
      "logo": "https://safecircles.com/logo.png",
      "sameAs": [
        "https://twitter.com/safecircles",
        "https://instagram.com/safecircles"
      ],
      "description": "Anonymous peer support communities for mental health and chronic illness.",
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "url": "https://safecircles.com",
      "potentialAction": {
        "@type": "SearchAction",
        "target": "https://safecircles.com/communities?q={search_term_string}",
        "query-input": "required name=search_term_string"
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Is SafeCircles really anonymous?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, SafeCircles is built on the principle of true anonymity. We do not require real names, and we encourage users to use pseudonyms. Your identity is protected so you can share your struggles without fear of judgment."
          }
        },
        {
          "@type": "Question",
          "name": "How do online support groups work on SafeCircles?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Our online support groups are organized into 'Circles' based on specific topics like anxiety, depression, or chronic illness. Once you join a circle, you can participate in moderated discussions, share your experiences, and offer support to others."
          }
        },
        {
          "@type": "Question",
          "name": "Are the communities moderated?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Absolutely. Safety is our top priority. Every community is actively moderated to ensure a supportive environment free from bullying, harassment, or harmful content."
          }
        },
        {
          "@type": "Question",
          "name": "Can I talk to someone anonymously right now?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "While we are a peer-support platform rather than a crisis line, you can join any of our active communities and start sharing your thoughts immediately. There are always peers online ready to listen and support."
          }
        }
      ]
    }
  ];

  const faqs = [
    {
      question: "Is SafeCircles really anonymous?",
      answer: "Yes. We believe that anonymity is the key to radical honesty. You pick a nickname, and that's all anyone sees. We don't link your account to your social media or real-world identity."
    },
    {
      question: "How do online support groups help with mental health?",
      answer: "Online support groups provide a sense of community and belonging. They reduce isolation, provide a safe space to vent, and offer practical advice from people who have 'been there.' It's a powerful supplement to traditional therapy."
    },
    {
      question: "What topics are covered in the communities?",
      answer: "We have circles for anxiety support, depression help, grief, chronic illness, infertility, parenting struggles, and more. If you're going through it, there's likely a circle for it."
    },
    {
      question: "Is there a cost to join SafeCircles?",
      answer: "No. SafeCircles is a free platform. Our mission is to make mental health support accessible to everyone, regardless of their financial situation."
    },
    {
      question: "What happens if someone is being mean or unsupportive?",
      answer: "We have a strict zero-tolerance policy for bullying. Users can report any message, and our moderators act quickly to remove harmful content and ban repeat offenders."
    },
    {
      question: "Is this a replacement for therapy?",
      answer: "No. SafeCircles is a peer-support platform. While it is incredibly therapeutic to talk to others, it is not a substitute for professional medical advice, diagnosis, or treatment from a licensed therapist."
    }
  ];

  return (
    <div className="flex flex-col">
      <SEOHead 
        title="Anonymous Mental Health Support & Online Support Groups"
        description="Join SafeCircles for anonymous mental health support. Connect with online support groups for anxiety, depression, and chronic illness in a safe, moderated community."
        schema={schema}
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-28 lg:pt-36 lg:pb-44">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?ixlib=rb-4.0.3&auto=format&fit=crop&w=2069&q=80" 
            alt="Anonymous mental health support community connecting online" 
            width="2069"
            height="1379"
            className="w-full h-full object-cover object-center opacity-90"
            loading="eager"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-white/95 via-white/80 to-white"></div>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-50 text-teal-800 text-sm font-bold mb-8 border border-teal-100 shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-500"></span>
            </span>
            Safe, Anonymous, and Moderated
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-slate-900 tracking-tight mb-8 leading-tight">
            Anonymous Mental Health Support <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-emerald-600">for Your Hardest Days.</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-slate-600 mb-12 max-w-2xl mx-auto leading-relaxed">
            Find relief in <strong>online support groups</strong> where you can talk to someone anonymously. Share your journey with anxiety, depression, or chronic illness without fear of judgment.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-5">
            <Link to="/join" className="bg-teal-600 hover:bg-teal-700 text-white text-lg font-bold px-10 py-4 rounded-full transition-all shadow-xl shadow-teal-600/20 hover:shadow-2xl hover:-translate-y-1 flex items-center justify-center gap-2">
              Join Anonymously Now
              <ArrowRight size={20} />
            </Link>
            <Link to="/communities" className="bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 text-lg font-bold px-10 py-4 rounded-full transition-all shadow-sm hover:shadow-md flex items-center justify-center">
              Browse Support Groups
            </Link>
          </div>
        </div>
      </section>

      {/* Content Expansion Section 1: What is it? */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-8 text-center">What is Anonymous Mental Health Support?</h2>
          <div className="prose prose-lg text-slate-600 mx-auto">
            <p className="mb-6">
              Anonymous mental health support is a form of peer-to-peer interaction where individuals can share their experiences, struggles, and triumphs regarding mental health without revealing their real-world identity. At SafeCircles, we provide a digital sanctuary where your privacy is the foundation of your healing.
            </p>
            <p className="mb-6">
              Unlike traditional social media, where the pressure to present a "perfect" life is overwhelming, our <strong>online support communities</strong> encourage radical honesty. By removing the fear of social stigma, users can finally speak about the things they've kept hidden for years.
            </p>
            <p>
              Whether you are looking for an <strong>anxiety support group</strong>, a place to discuss depression, or a community that understands the nuances of chronic illness, SafeCircles connects you with people who are walking a similar path.
            </p>
          </div>
        </div>
      </section>

      {/* Content Expansion Section 2: Why Anonymity? */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Why Anonymity Helps in Healing</h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                For many, the biggest barrier to seeking help is the fear of being judged by friends, family, or colleagues. Anonymity removes this barrier entirely. When you <strong>talk to someone anonymously</strong>, you aren't worried about how it will affect your career or your relationships.
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <CheckCircle className="text-teal-500 mt-1 flex-shrink-0" size={20} />
                  <span className="text-slate-700"><strong>Reduced Stigma:</strong> Share without the weight of societal expectations.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="text-teal-500 mt-1 flex-shrink-0" size={20} />
                  <span className="text-slate-700"><strong>Radical Honesty:</strong> Be 100% yourself, even the parts you think are "broken."</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="text-teal-500 mt-1 flex-shrink-0" size={20} />
                  <span className="text-slate-700"><strong>Safe Exploration:</strong> Test out new coping strategies and thoughts in a low-risk environment.</span>
                </li>
              </ul>
            </div>
            <div className="relative">
               <img 
                 src="https://images.unsplash.com/photo-1516302752625-fcc3c50ae61f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                 alt="Person finding peace through anonymous online support" 
                 loading="lazy"
                 referrerPolicy="no-referrer"
                 className="rounded-3xl shadow-2xl"
               />
            </div>
          </div>
        </div>
      </section>

      {/* Content Expansion Section 3: Who is it for? */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-12">Who Should Use This Platform?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl border border-slate-100 bg-white shadow-sm hover:shadow-md transition-shadow">
              <h3 className="text-xl font-bold mb-4 text-teal-700">Anxiety & Depression</h3>
              <p className="text-slate-600">If you struggle with intrusive thoughts, low mood, or social anxiety, our <strong>depression support community</strong> offers a place to be heard.</p>
            </div>
            <div className="p-8 rounded-2xl border border-slate-100 bg-white shadow-sm hover:shadow-md transition-shadow">
              <h3 className="text-xl font-bold mb-4 text-teal-700">Chronic Illness Warriors</h3>
              <p className="text-slate-600">Living with an invisible illness is lonely. Connect with others who understand the daily grind of pain and fatigue.</p>
            </div>
            <div className="p-8 rounded-2xl border border-slate-100 bg-white shadow-sm hover:shadow-md transition-shadow">
              <h3 className="text-xl font-bold mb-4 text-teal-700">Life Transitions</h3>
              <p className="text-slate-600">Whether it's grief, a breakup, or a career change, find peers who can offer perspective and empathy.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Benefits of Online Support Communities</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">Why thousands are choosing digital peer support over traditional methods.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="w-12 h-12 bg-teal-500/20 rounded-lg flex items-center justify-center text-teal-400">
                <Clock size={24} />
              </div>
              <h3 className="text-lg font-bold">24/7 Accessibility</h3>
              <p className="text-slate-400 text-sm">Mental health doesn't keep office hours. Our communities are active whenever you need them.</p>
            </div>
            <div className="space-y-4">
              <div className="w-12 h-12 bg-teal-500/20 rounded-lg flex items-center justify-center text-teal-400">
                <Users size={24} />
              </div>
              <h3 className="text-lg font-bold">Diverse Perspectives</h3>
              <p className="text-slate-400 text-sm">Get advice from people across the globe with different life experiences and coping mechanisms.</p>
            </div>
            <div className="space-y-4">
              <div className="w-12 h-12 bg-teal-500/20 rounded-lg flex items-center justify-center text-teal-400">
                <Shield size={24} />
              </div>
              <h3 className="text-lg font-bold">Safe Moderation</h3>
              <p className="text-slate-400 text-sm">We use advanced tools and human moderators to keep the conversation helpful and safe.</p>
            </div>
            <div className="space-y-4">
              <div className="w-12 h-12 bg-teal-500/20 rounded-lg flex items-center justify-center text-teal-400">
                <Heart size={24} />
              </div>
              <h3 className="text-lg font-bold">Emotional Validation</h3>
              <p className="text-slate-400 text-sm">Sometimes the most healing words are "I've been there too."</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-12 text-center">Frequently Asked Questions</h2>
          <div className="space-y-8">
            {faqs.map((faq, index) => (
              <div key={index} className="border-b border-slate-100 pb-8">
                <h3 className="text-xl font-bold text-slate-900 mb-3">{faq.question}</h3>
                <p className="text-slate-600 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-teal-600 text-white text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Start Your Healing Journey Anonymously Today</h2>
          <p className="text-teal-50 text-xl mb-10 max-w-2xl mx-auto">
            Join a community that understands. No names, no judgment, just support.
          </p>
          <Link to="/join" className="inline-block bg-white text-teal-600 hover:bg-teal-50 px-12 py-5 rounded-full font-bold text-xl transition-all shadow-lg hover:-translate-y-1">
            Sign Up Anonymously
          </Link>
          <p className="mt-6 text-sm text-teal-100">Free to join • 100% Private • Moderated Communities</p>
        </div>
      </section>
    </div>
  );
};

export default Home;
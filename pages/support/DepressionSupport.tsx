import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, MessageCircle, Users, ArrowRight, Heart, CheckCircle } from 'lucide-react';
import SEOHead from '../../components/SEOHead';

const DepressionSupport: React.FC = () => {
  return (
    <div className="flex flex-col">
      <SEOHead 
        title="Depression Support Community - Anonymous Peer Support"
        description="Find hope in our anonymous depression support community. Connect with others who understand the weight of depression in a safe, moderated online space."
      />

      <section className="bg-indigo-50 pt-20 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6">Anonymous Depression Support Community</h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto mb-10">
            When the world feels heavy, you don't have to carry it alone. Join a <strong>depression support community</strong> built on empathy and anonymity.
          </p>
          <Link to="/join" className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-full font-bold text-lg transition-all shadow-lg">
            Join the Depression Circle
          </Link>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8">The Power of an Anonymous Depression Community</h2>
          <div className="prose prose-lg text-slate-600">
            <p className="mb-6">
              Depression often thrives in silence. It tells you that no one wants to hear about your pain, or that you're a burden to those around you. An <strong>anonymous mental health support</strong> platform like SafeCircles breaks that cycle by providing a space where you can be honest about your lowest moments.
            </p>
            <p className="mb-6">
              Our community supports individuals dealing with:
            </p>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8 list-none p-0">
              <li className="flex items-center gap-2 bg-slate-50 p-4 rounded-xl border border-slate-100">
                <CheckCircle className="text-indigo-500" size={20} /> Major Depressive Disorder (MDD)
              </li>
              <li className="flex items-center gap-2 bg-slate-50 p-4 rounded-xl border border-slate-100">
                <CheckCircle className="text-indigo-500" size={20} /> Postpartum Depression
              </li>
              <li className="flex items-center gap-2 bg-slate-50 p-4 rounded-xl border border-slate-100">
                <CheckCircle className="text-indigo-500" size={20} /> Seasonal Affective Disorder (SAD)
              </li>
              <li className="flex items-center gap-2 bg-slate-50 p-4 rounded-xl border border-slate-100">
                <CheckCircle className="text-indigo-500" size={20} /> Persistent Depressive Disorder
              </li>
            </ul>
            <p>
              In our <strong>online support groups</strong>, you can talk to someone anonymously who truly understands the physical and emotional exhaustion of depression.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-12">Why Peer Support Matters</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm">
              <Users className="text-indigo-600 mx-auto mb-4" size={40} />
              <h3 className="text-xl font-bold mb-2">Shared Experience</h3>
              <p className="text-slate-600">There is profound healing in hearing "I understand" from someone who has actually been there.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm">
              <MessageCircle className="text-indigo-600 mx-auto mb-4" size={40} />
              <h3 className="text-xl font-bold mb-2">No Judgment</h3>
              <p className="text-slate-600">Share your thoughts without worrying about how it will change people's perception of you.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm">
              <Shield className="text-indigo-600 mx-auto mb-4" size={40} />
              <h3 className="text-xl font-bold mb-2">Safe Space</h3>
              <p className="text-slate-600">Our moderators work 24/7 to keep the community a positive and safe environment for everyone.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-indigo-600 text-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <Heart className="mx-auto mb-6" size={48} />
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Healing begins with connection.</h2>
          <p className="text-xl mb-10">Join our anonymous depression support group and start feeling understood.</p>
          <Link to="/join" className="bg-white text-indigo-600 px-10 py-4 rounded-full font-bold text-lg hover:bg-indigo-50 transition-all">
            Join Anonymously
          </Link>
        </div>
      </section>
    </div>
  );
};

export default DepressionSupport;

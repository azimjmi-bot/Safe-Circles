import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, MessageCircle, Users, ArrowRight, Heart, CheckCircle } from 'lucide-react';
import SEOHead from '../../components/SEOHead';

const GriefSupport: React.FC = () => {
  return (
    <div className="flex flex-col">
      <SEOHead 
        title="Grief Support Group - Anonymous Online Community"
        description="Join our anonymous grief support group. Connect with others navigating loss and bereavement in a safe, moderated online community."
      />

      <section className="bg-slate-100 pt-20 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6">Anonymous Grief Support Group</h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto mb-10">
            Loss is a journey no one should walk alone. Find comfort in an <strong>anonymous grief support group</strong> where you can share your story at your own pace.
          </p>
          <Link to="/join" className="bg-slate-800 hover:bg-slate-900 text-white px-8 py-4 rounded-full font-bold text-lg transition-all shadow-lg">
            Join the Grief Circle
          </Link>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8">Navigating Loss with Anonymous Support</h2>
          <div className="prose prose-lg text-slate-600">
            <p className="mb-6">
              Grief is messy, unpredictable, and deeply personal. Often, the people in our lives expect us to "move on" before we're ready. An <strong>online support group</strong> for grief provides a space where there is no timeline for healing.
            </p>
            <p className="mb-6">
              Our community welcomes those experiencing:
            </p>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8 list-none p-0">
              <li className="flex items-center gap-2 bg-slate-50 p-4 rounded-xl border border-slate-100">
                <CheckCircle className="text-slate-500" size={20} /> Loss of a Loved One
              </li>
              <li className="flex items-center gap-2 bg-slate-50 p-4 rounded-xl border border-slate-100">
                <CheckCircle className="text-slate-500" size={20} /> Anticipatory Grief
              </li>
              <li className="flex items-center gap-2 bg-slate-50 p-4 rounded-xl border border-slate-100">
                <CheckCircle className="text-slate-500" size={20} /> Pet Loss
              </li>
              <li className="flex items-center gap-2 bg-slate-50 p-4 rounded-xl border border-slate-100">
                <CheckCircle className="text-slate-500" size={20} /> Complicated Grief
              </li>
            </ul>
            <p>
              By using our <strong>anonymous mental health support</strong> platform, you can express the complicated emotions of grief—anger, guilt, relief, or numbness—without fear of being misunderstood by those who haven't experienced loss.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-12">The Benefits of Anonymous Grief Support</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm">
              <MessageCircle className="text-slate-700 mx-auto mb-4" size={40} />
              <h3 className="text-xl font-bold mb-2">Honest Expression</h3>
              <p className="text-slate-600">Say the things you can't say to your family. Our anonymity allows for radical honesty about the pain of loss.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm">
              <Users className="text-slate-700 mx-auto mb-4" size={40} />
              <h3 className="text-xl font-bold mb-2">Community Validation</h3>
              <p className="text-slate-600">Connect with others who are in different stages of the grieving process and find hope in their resilience.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm">
              <Shield className="text-slate-700 mx-auto mb-4" size={40} />
              <h3 className="text-xl font-bold mb-2">Safe Environment</h3>
              <p className="text-slate-600">Our moderated circles ensure that everyone's journey is respected and that the space remains compassionate.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-800 text-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <Heart className="mx-auto mb-6" size={48} />
          <h2 className="text-3xl md:text-4xl font-bold mb-6">You don't have to carry the silence.</h2>
          <p className="text-xl mb-10">Join our anonymous grief support group and find a community that understands.</p>
          <Link to="/join" className="bg-white text-slate-800 px-10 py-4 rounded-full font-bold text-lg hover:bg-slate-50 transition-all">
            Join Anonymously
          </Link>
        </div>
      </section>
    </div>
  );
};

export default GriefSupport;

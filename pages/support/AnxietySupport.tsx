import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, MessageCircle, Users, ArrowRight, Heart, CheckCircle } from 'lucide-react';
import SEOHead from '../../components/SEOHead';

const AnxietySupport: React.FC = () => {
  return (
    <div className="flex flex-col">
      <SEOHead 
        title="Anxiety Support Group - Anonymous Online Community"
        description="Join our anonymous anxiety support group. Connect with others struggling with GAD, panic attacks, and social anxiety in a safe, moderated online community."
      />

      <section className="bg-teal-50 pt-20 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6">Anonymous Anxiety Support Group</h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto mb-10">
            Find relief from the weight of worry. Connect with an <strong>anxiety support group</strong> that understands exactly what you're going through.
          </p>
          <Link to="/join" className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-4 rounded-full font-bold text-lg transition-all shadow-lg">
            Join the Anxiety Circle
          </Link>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8">Why Join an Online Anxiety Support Group?</h2>
          <div className="prose prose-lg text-slate-600">
            <p className="mb-6">
              Anxiety can be incredibly isolating. It often feels like you're the only one whose mind won't stop racing, or the only one who feels a sense of impending doom for no apparent reason. An <strong>online support group</strong> for anxiety provides immediate proof that you are not alone.
            </p>
            <p className="mb-6">
              Our community is designed for those dealing with:
            </p>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8 list-none p-0">
              <li className="flex items-center gap-2 bg-slate-50 p-4 rounded-xl border border-slate-100">
                <CheckCircle className="text-teal-500" size={20} /> Generalized Anxiety Disorder (GAD)
              </li>
              <li className="flex items-center gap-2 bg-slate-50 p-4 rounded-xl border border-slate-100">
                <CheckCircle className="text-teal-500" size={20} /> Social Anxiety
              </li>
              <li className="flex items-center gap-2 bg-slate-50 p-4 rounded-xl border border-slate-100">
                <CheckCircle className="text-teal-500" size={20} /> Panic Attacks & Panic Disorder
              </li>
              <li className="flex items-center gap-2 bg-slate-50 p-4 rounded-xl border border-slate-100">
                <CheckCircle className="text-teal-500" size={20} /> Health Anxiety
              </li>
            </ul>
            <p>
              By participating in our <strong>anonymous mental health support</strong> platform, you can share your triggers and coping mechanisms without the fear that it will be linked back to your professional or personal life.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-12">How Our Anxiety Community Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm">
              <Shield className="text-teal-600 mx-auto mb-4" size={40} />
              <h3 className="text-xl font-bold mb-2">Safe & Moderated</h3>
              <p className="text-slate-600">We ensure that all discussions remain supportive and free from triggering content or judgment.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm">
              <MessageCircle className="text-teal-600 mx-auto mb-4" size={40} />
              <h3 className="text-xl font-bold mb-2">Anonymous Sharing</h3>
              <p className="text-slate-600">Use a pseudonym to share your deepest fears. Your privacy is our priority.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm">
              <Users className="text-teal-600 mx-auto mb-4" size={40} />
              <h3 className="text-xl font-bold mb-2">Peer Support</h3>
              <p className="text-slate-600">Get advice and validation from people who are currently managing their own anxiety.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-teal-600 text-white text-center">
        <div className="max-w-4xl mx-auto px-4">
          <Heart className="mx-auto mb-6" size={48} />
          <h2 className="text-3xl md:text-4xl font-bold mb-6">You don't have to face your anxiety alone.</h2>
          <p className="text-xl mb-10">Join thousands of others finding peace in our anonymous circles.</p>
          <Link to="/join" className="bg-white text-teal-600 px-10 py-4 rounded-full font-bold text-lg hover:bg-teal-50 transition-all">
            Join Anonymously
          </Link>
        </div>
      </section>
    </div>
  );
};

export default AnxietySupport;

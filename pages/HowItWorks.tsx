import React from 'react';
import { UserPlus, Layout, HeartHandshake, ShieldCheck, HelpCircle, ArrowRight } from 'lucide-react';
import { FaqItem } from '../types';
import { Link } from 'react-router-dom';

const steps = [
  { 
    icon: UserPlus, 
    title: "1. Create Your Alias", 
    desc: "We don't want your real name. Choose a nickname that represents you, so you can speak freely without fear." 
  },
  { 
    icon: Layout, 
    title: "2. Choose Your Circle", 
    desc: "Whether you are facing anxiety, infertility, or loneliness, select the communities that resonate with your current struggle." 
  },
  { 
    icon: HeartHandshake, 
    title: "3. Share & Heal", 
    desc: "Post your thoughts, reply to others, and feel the relief of being understood by people who have been there." 
  },
  { 
    icon: ShieldCheck, 
    title: "4. Rest Easy", 
    desc: "Our moderators and community guidelines ensure the space remains safe, supportive, and free from judgment." 
  },
];

const faqs: FaqItem[] = [
  { question: "Is my identity truly hidden?", answer: "Yes. Your profile is linked only to your chosen nickname. We do not display your email or real name publicly." },
  { question: "What if I see something mean?", answer: "We have a zero-tolerance policy for bullying. You can report posts instantly, and our moderators act quickly to keep the space safe." },
  { question: "Is it free to join?", answer: "Yes, finding support shouldn't come with a price tag. Participating in public communities is completely free." },
  { question: "Is this a replacement for therapy?", answer: "No. SafeCircles is peer support—friends helping friends. It compliments professional help but does not replace crisis intervention or therapy." },
];

const HowItWorks: React.FC = () => {
  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section */}
      <div className="bg-sky-50 py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">A Simple Path to Support</h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Confusion shouldn't be a barrier to healing. Here is exactly how SafeCircles helps you move from isolation to connection in minutes.
          </p>
        </div>
      </div>

      {/* The Plan (Steps) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {steps.map((step, index) => (
            <div key={index} className="flex flex-col h-full">
              <div className="w-16 h-16 bg-teal-600 text-white rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-teal-600/20">
                <step.icon size={32} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                {step.title}
              </h3>
              <p className="text-slate-600 leading-relaxed flex-grow">
                {step.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-slate-900 rounded-3xl p-8 md:p-12 text-center text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500/20 rounded-full blur-3xl"></div>
            <div className="relative z-10">
                <h3 className="text-2xl md:text-3xl font-bold mb-4">Ready to lift the weight?</h3>
                <p className="text-slate-300 mb-8 max-w-xl mx-auto">
                    It takes less than a minute to join. No long forms, no waiting periods. Just immediate support.
                </p>
                <Link to="/join" className="inline-flex items-center gap-2 bg-teal-500 hover:bg-teal-400 text-white font-bold px-8 py-3 rounded-full transition-all">
                    Get Started Now <ArrowRight size={18} />
                </Link>
            </div>
        </div>
      </div>

      {/* FAQ Section (Addressing Objections/Fears) */}
      <div className="bg-slate-50 py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">You might be wondering...</h2>
            <p className="text-slate-600">We know trying something new can be scary. Here are answers to common concerns.</p>
          </div>

          <div className="space-y-6">
            {faqs.map((faq, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                <h3 className="text-lg font-bold text-slate-900 mb-3 flex items-start gap-3">
                    <HelpCircle className="text-teal-500 flex-shrink-0 mt-1" size={20} />
                    {faq.question}
                </h3>
                <p className="text-slate-600 leading-relaxed pl-8">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HowItWorks;
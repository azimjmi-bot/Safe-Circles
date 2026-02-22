import React from 'react';
import { Shield, MessageCircle, HeartOff, Lock, AlertOctagon } from 'lucide-react';

const Guidelines: React.FC = () => {
  return (
    <div className="bg-white min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <div className="w-16 h-16 bg-teal-100 text-teal-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <Shield size={32} />
          </div>
          <h1 className="text-4xl font-bold text-slate-900 mb-4">Community Guidelines</h1>
          <p className="text-xl text-slate-600">
            To keep SafeCircles a healing space, we ask all members to follow these core principles.
          </p>
        </div>

        <div className="space-y-12">
          
          {/* Rule 1 */}
          <div className="flex gap-6">
            <div className="flex-shrink-0">
               <div className="w-12 h-12 bg-sky-100 text-sky-600 rounded-xl flex items-center justify-center">
                  <MessageCircle size={24} />
               </div>
            </div>
            <div>
               <h3 className="text-xl font-bold text-slate-900 mb-2">Be kind and respectful</h3>
               <p className="text-slate-600 leading-relaxed">
                 We are here to support each other. Disagreements are okay, but they must be handled with empathy. Treat others how you would want to be treated in your most vulnerable moments.
               </p>
            </div>
          </div>

          {/* Rule 2 */}
          <div className="flex gap-6">
            <div className="flex-shrink-0">
               <div className="w-12 h-12 bg-rose-100 text-rose-600 rounded-xl flex items-center justify-center">
                  <HeartOff size={24} />
               </div>
            </div>
            <div>
               <h3 className="text-xl font-bold text-slate-900 mb-2">No bullying, shaming, or hate speech</h3>
               <p className="text-slate-600 leading-relaxed">
                 We have a zero-tolerance policy for harassment, discrimination, or abusive language. This includes judgment about someone’s mental health struggles, medication choices, or life circumstances.
               </p>
            </div>
          </div>

          {/* Rule 3 */}
          <div className="flex gap-6">
            <div className="flex-shrink-0">
               <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-xl flex items-center justify-center">
                  <Lock size={24} />
               </div>
            </div>
            <div>
               <h3 className="text-xl font-bold text-slate-900 mb-2">Protect Privacy</h3>
               <p className="text-slate-600 leading-relaxed">
                 Do not share personal phone numbers, email addresses, social media handles, or physical addresses in public posts. Respect the anonymity of others.
               </p>
            </div>
          </div>

          {/* Rule 4 */}
          <div className="flex gap-6">
            <div className="flex-shrink-0">
               <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center">
                  <AlertOctagon size={24} />
               </div>
            </div>
            <div>
               <h3 className="text-xl font-bold text-slate-900 mb-2">No promotion or spam</h3>
               <p className="text-slate-600 leading-relaxed">
                 This is a support group, not a marketplace. Do not use SafeCircles to sell products, services, or promote external websites.
               </p>
            </div>
          </div>

        </div>

        {/* Reporting Section */}
        <div className="mt-16 bg-slate-50 rounded-3xl p-8 border border-slate-200">
           <h3 className="text-xl font-bold text-slate-900 mb-4">How to report an issue</h3>
           <p className="text-slate-600 mb-4 leading-relaxed">
             If you see a post or comment that violates these guidelines, please use the "Report" flag located on every post. Our moderators review flagged content 24/7.
           </p>
           <p className="text-slate-600 font-medium">
             Together, we keep this circle safe.
           </p>
        </div>

      </div>
    </div>
  );
};

export default Guidelines;
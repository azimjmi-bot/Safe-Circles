import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Check } from 'lucide-react';

// Full list of communities matching pages/Communities.tsx
const topics = [
  "Anxiety & Overthinking",
  "Autoimmune Conditions",
  "Bipolar & Mood Regulation",
  "Cancer Fighters",
  "Diabetes Support Circle",
  "Female Infertility",
  "HIV Support & Awareness",
  "Living Abroad & Culture",
  "Loneliness & Isolation",
  "Male Infertility",
  "Menopausal Health",
  "Parenting & Family",
  "PCOS & Hormonal Health",
  "Relationship & Marriage",
  "Thyroid & Hormones",
];

const SignUp: React.FC = () => {
  const navigate = useNavigate();
  const [nickname, setNickname] = useState('');
  const [selectedTopics, setSelectedTopics] = useState<string[]>([]);
  
  const toggleTopic = (topic: string) => {
    if (selectedTopics.includes(topic)) {
      setSelectedTopics(selectedTopics.filter(t => t !== topic));
    } else {
      setSelectedTopics([...selectedTopics, topic]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Save user preferences to local storage to simulate backend persistence
    localStorage.setItem('sc_nickname', nickname);
    localStorage.setItem('sc_topics', JSON.stringify(selectedTopics));
    
    // Redirect to Profile page which serves as the main hub/feed (like Facebook)
    navigate('/profile');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <h2 className="mt-6 text-center text-3xl font-bold text-slate-900">Join SafeCircles</h2>
        <p className="mt-2 text-center text-sm text-slate-600">
          Create your anonymous account in seconds.
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-lg">
        <div className="bg-white py-8 px-4 shadow sm:rounded-2xl sm:px-10 border border-slate-100">
          <form className="space-y-6" onSubmit={handleSubmit}>
            
            {/* Nickname */}
            <div>
              <label htmlFor="nickname" className="block text-sm font-medium text-slate-700">
                Choose a Nickname
              </label>
              <div className="mt-1">
                <input
                  id="nickname"
                  name="nickname"
                  type="text"
                  required
                  value={nickname}
                  onChange={(e) => setNickname(e.target.value)}
                  className="appearance-none block w-full px-4 py-3 border border-slate-300 rounded-xl shadow-sm placeholder-slate-400 focus:outline-none focus:ring-teal-500 focus:border-teal-500 sm:text-sm"
                  placeholder="e.g. BlueSkyWalker"
                />
              </div>
              <p className="mt-1 text-xs text-slate-500">This is how you will appear to others. No real names.</p>
            </div>

            {/* Email (Optional) */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-700">
                Email Address <span className="text-slate-400 font-normal">(Optional)</span>
              </label>
              <div className="mt-1">
                <input
                  id="email"
                  name="email"
                  type="email"
                  className="appearance-none block w-full px-4 py-3 border border-slate-300 rounded-xl shadow-sm placeholder-slate-400 focus:outline-none focus:ring-teal-500 focus:border-teal-500 sm:text-sm"
                  placeholder="Only for password recovery"
                />
              </div>
              <p className="mt-1 text-xs text-slate-500">We will never display your email or send you spam.</p>
            </div>

            {/* Topics */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-3">
                Select communities to join
              </label>
              <div className="grid grid-cols-2 gap-3 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
                {topics.map((topic) => (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => toggleTopic(topic)}
                    className={`flex items-center justify-between px-3 py-3 rounded-xl text-xs font-medium text-left transition-all ${
                      selectedTopics.includes(topic)
                        ? 'bg-teal-600 text-white shadow-md'
                        : 'bg-slate-50 text-slate-600 border border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <span className="mr-2">{topic}</span>
                    {selectedTopics.includes(topic) && <Check size={14} className="flex-shrink-0" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Terms */}
            <div className="flex items-start">
              <div className="flex items-center h-5">
                <input
                  id="terms"
                  name="terms"
                  type="checkbox"
                  required
                  className="focus:ring-teal-500 h-4 w-4 text-teal-600 border-slate-300 rounded"
                />
              </div>
              <div className="ml-3 text-sm">
                <label htmlFor="terms" className="font-medium text-slate-700">
                  I agree to the <Link to="/guidelines" className="text-teal-600 hover:text-teal-500">Community Guidelines</Link>
                </label>
              </div>
            </div>

            {/* Privacy Note */}
            <div className="bg-sky-50 rounded-xl p-4">
              <p className="text-sm text-sky-800 leading-relaxed">
                <strong>Privacy Note:</strong> Your data is encrypted. We do not track your location or sell your information. This is a safe space.
              </p>
            </div>

            {/* Submit */}
            <div>
              <button
                type="submit"
                className="w-full flex justify-center py-4 px-4 border border-transparent rounded-xl shadow-sm text-sm font-bold text-white bg-teal-600 hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 transition-colors"
              >
                Create Account
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
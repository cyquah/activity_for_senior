import React, { useState, useEffect } from 'react';
import { 
  Leaf, 
  Accessibility, 
  Users, 
  Tent, 
  BookOpen, 
  Zap, 
  ArrowRight, 
  CheckCircle2, 
  RefreshCcw, 
  Users2, 
  User, 
  Sun, 
  Home, 
  Bell, 
  ChevronRight,
  ChevronLeft
} from 'lucide-react';

// Hardcoded Activities Data
const activities = [
  { id: 1, name: 'Community Gardening', description: 'Grow vegetables and flowers with neighbors in a shared local garden.', energy: 'Active', env: 'Outdoor', size: 'Large', access: 3 },
  { id: 2, name: 'Chair Yoga', description: 'Gentle stretching and breathing exercises performed while seated.', energy: 'Relaxed', env: 'Indoor', size: 'Large', access: 5 },
  { id: 3, name: 'Book Club', description: 'Discuss literature and share stories in a cozy group setting.', energy: 'Relaxed', env: 'Indoor', size: 'Small', access: 4 },
  { id: 4, name: 'Intergenerational Mentoring', description: 'Share your wisdom and life experiences with local youth.', energy: 'Relaxed', env: 'Indoor', size: 'Single', access: 4 },
  { id: 5, name: 'Walking Football', description: 'A lower-impact version of football played at a walking pace.', energy: 'Active', env: 'Outdoor', size: 'Large', access: 3 },
  { id: 6, name: 'Tai Chi in the Park', description: 'Slow, meditative movements to improve balance and focus.', energy: 'Relaxed', env: 'Outdoor', size: 'Large', access: 4 },
  { id: 7, name: 'Digital Skills Workshop', description: 'Learn to use smartphones and tablets for connecting with family.', energy: 'Relaxed', env: 'Indoor', size: 'Small', access: 5 },
  { id: 8, name: 'Aqua Aerobics', description: 'Low-impact water exercises that are gentle on the joints.', energy: 'Active', env: 'Indoor', size: 'Large', access: 5 },
  { id: 9, name: 'Local History Group', description: 'Research and share stories about our town\'s rich heritage.', energy: 'Relaxed', env: 'Indoor', size: 'Small', access: 4 },
  { id: 10, name: 'Bird Watching', description: 'Identify local birds and enjoy the quiet sounds of nature.', energy: 'Active', env: 'Outdoor', size: 'Small', access: 2 },
  { id: 11, name: 'Woodworking Class', description: 'Create beautiful wooden crafts in a safe, social workshop.', energy: 'Active', env: 'Indoor', size: 'Small', access: 3 },
  { id: 12, name: 'Table Tennis', description: 'Fast-paced fun that improves hand-eye coordination.', energy: 'Active', env: 'Indoor', size: 'Small', access: 4 },
  { id: 13, name: 'One-on-One Language Swap', description: 'Practice a language with a dedicated conversational partner.', energy: 'Relaxed', env: 'Indoor', size: 'Single', access: 4 },
  { id: 14, name: 'Nature Photography', description: 'Capture the beauty of the outdoors at your own pace.', energy: 'Active', env: 'Outdoor', size: 'Single', access: 2 },
  { id: 15, name: 'Board Games Afternoon', description: 'Classic games and friendly competition with a small group.', energy: 'Relaxed', env: 'Indoor', size: 'Small', access: 5 },
];

export default function App() {
  const [step, setStep] = useState(0); // 0: Welcome, 1: Energy, 2: Env, 3: Size, 4: Results
  const [prefs, setPrefs] = useState({ energy: '', env: '', size: '' });
  const [results, setResults] = useState([]);
  const [savedReminders, setSavedReminders] = useState([]);

  // Filter Logic: Sort by matches, then by accessibility
  useEffect(() => {
    if (step === 4) {
      const filtered = activities.map(act => {
        let score = 0;
        if (act.energy === prefs.energy) score += 2;
        if (act.env === prefs.env) score += 2;
        if (act.size === prefs.size) score += 2;
        return { ...act, matchScore: score };
      })
      .sort((a, b) => b.matchScore - a.matchScore || b.access - a.access)
      .slice(0, 3);
      setResults(filtered);
    }
  }, [step, prefs]);

  const handleNext = (key, val) => {
    setPrefs(prev => ({ ...prev, [key]: val }));
    setStep(prev => prev + 1);
  };

  const handleReset = () => {
    setStep(0);
    setPrefs({ energy: '', env: '', size: '' });
  };

  const toggleReminder = (id) => {
    setSavedReminders(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  // Rendering Components
  const QuizStep = ({ title, options, prefKey }) => (
    <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="text-center space-y-4">
        <h2 className="text-senior-title leading-tight text-senior-blue">{title}</h2>
        <p className="text-2xl text-gray-600">Select the option that feels best for you today.</p>
      </div>
      
      <div className="grid grid-cols-1 gap-6">
        {options.map((opt) => (
          <button
            key={opt.value}
            onClick={() => handleNext(prefKey, opt.value)}
            className="group flex items-center gap-6 p-8 bg-white border-4 border-gray-100 rounded-3xl text-left transition-all hover:border-senior-blue hover:bg-blue-50 focus:ring-8 focus:ring-senior-blue"
          >
            <div className="p-4 bg-gray-50 rounded-2xl group-hover:bg-blue-100 transition-colors">
              {opt.icon}
            </div>
            <div className="flex-1">
              <span className="block text-3xl font-bold text-senior-charcoal">{opt.label}</span>
              <span className="text-xl text-gray-500">{opt.desc}</span>
            </div>
            <ChevronRight className="w-10 h-10 text-gray-300 group-hover:text-senior-blue" />
          </button>
        ))}
      </div>

      <div className="flex justify-between items-center pt-8">
        <button 
          onClick={() => setStep(prev => prev - 1)}
          className="flex items-center gap-2 text-2xl font-bold text-gray-500 hover:text-senior-charcoal p-4"
        >
          <ChevronLeft /> Back
        </button>
        <div className="flex gap-2">
          {[1, 2, 3].map(i => (
            <div key={i} className={`w-4 h-4 rounded-full ${step >= i ? 'bg-senior-blue' : 'bg-gray-200'}`} />
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col font-sans">
      {/* High Visibility Header */}
      <header className="bg-white border-b-8 border-senior-blue p-6 sticky top-0 z-50 shadow-sm">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="bg-senior-blue p-3 rounded-2xl">
              <Users2 className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl font-black text-senior-blue tracking-tighter">
              GoldenConnect
            </h1>
          </div>
          <nav className="hidden md:flex gap-8 text-2xl font-bold">
            <button className="text-senior-blue border-b-4 border-senior-blue pb-1">Find Activities</button>
            <button className="text-gray-500 hover:text-senior-blue transition-colors">My Choices ({savedReminders.length})</button>
          </nav>
        </div>
      </header>

      <main className="flex-1 max-w-6xl mx-auto w-full p-6 md:p-12 mb-12">
        {step === 0 && (
          <div className="text-center space-y-12 py-12 animate-in fade-in duration-700">
            <div className="space-y-6">
              <h2 className="text-6xl font-black text-senior-charcoal leading-none">
                Stay Social, <br />
                <span className="text-senior-blue">Stay Healthy.</span>
              </h2>
              <p className="text-3xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
                Discover local activities that match your energy, comfort, and group preferences.
              </p>
            </div>
            <button 
              onClick={() => setStep(1)}
              className="btn-primary py-8 px-16 group"
            >
              Start Finding Activities 
              <ArrowRight className="w-8 h-8 group-hover:translate-x-2 transition-transform" />
            </button>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12">
              <div className="p-8 rounded-3xl bg-blue-50 text-senior-blue space-y-4">
                <Accessibility className="w-12 h-12 mx-auto" />
                <h3 className="text-2xl font-bold">Accessible</h3>
              </div>
              <div className="p-8 rounded-3xl bg-green-50 text-green-800 space-y-4">
                <Users className="w-12 h-12 mx-auto" />
                <h3 className="text-2xl font-bold">Social</h3>
              </div>
              <div className="p-8 rounded-3xl bg-orange-50 text-orange-800 space-y-4">
                <Leaf className="w-12 h-12 mx-auto" />
                <h3 className="text-2xl font-bold">Renewing</h3>
              </div>
            </div>
          </div>
        )}

        {step === 1 && (
          <QuizStep 
            title="How are you feeling today?"
            prefKey="energy"
            options={[
              { value: 'Relaxed', label: 'Relaxed & Calm', desc: 'I want something gentle and peaceful.', icon: <Leaf className="w-12 h-12 text-green-600" /> },
              { value: 'Active', label: 'High Energy', desc: 'I want to move and be physically active.', icon: <Zap className="w-12 h-12 text-orange-500" /> },
            ]}
          />
        )}

        {step === 2 && (
          <QuizStep 
            title="Where would you like to be?"
            prefKey="env"
            options={[
              { value: 'Indoor', label: 'Indoors', desc: 'In a cozy, climate-controlled space.', icon: <Home className="w-12 h-12 text-senior-blue" /> },
              { value: 'Outdoor', label: 'Outdoors', desc: 'In the fresh air and natural light.', icon: <Sun className="w-12 h-12 text-orange-400" /> },
            ]}
          />
        )}

        {step === 3 && (
          <QuizStep 
            title="Who would you like to meet?"
            prefKey="size"
            options={[
              { value: 'Single', label: 'One-on-One', desc: 'I prefer meeting people individually.', icon: <User className="w-12 h-12 text-gray-600" /> },
              { value: 'Small', label: 'Small Group', desc: 'I enjoy intimate clusters of 3-5 people.', icon: <Users className="w-12 h-12 text-gray-600" /> },
              { value: 'Large', label: 'Large Gathering', desc: 'I like being part of a big, lively crowd.', icon: <Users2 className="w-12 h-12 text-gray-600" /> },
            ]}
          />
        )}

        {step === 4 && (
          <div className="space-y-12 animate-in fade-in zoom-in-95 duration-700">
            <div className="text-center space-y-4">
              <h2 className="text-5xl font-black text-senior-blue">Your Best Matches</h2>
              <p className="text-2xl text-gray-600">Based on your preferences, we recommend these three activities.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {results.map((act) => (
                <div key={act.id} className="card flex flex-col justify-between">
                  <div className="space-y-6">
                    <div className="flex justify-between items-start">
                      <div className="bg-blue-50 px-4 py-2 rounded-full text-senior-blue font-bold text-lg">
                        {act.energy}
                      </div>
                      <div className="flex items-center gap-1 text-senior-accent">
                        {[1, 2, 3, 4, 5].map(i => (
                          <Accessibility key={i} className={`w-6 h-6 ${i <= act.access ? 'fill-current' : 'text-gray-200'}`} />
                        ))}
                      </div>
                    </div>
                    <h3 className="text-3xl font-bold leading-tight">{act.name}</h3>
                    <p className="text-xl text-gray-600 leading-relaxed">
                      {act.description}
                    </p>
                    <div className="flex items-center gap-3 text-lg font-bold text-gray-500">
                      <Tent className="w-6 h-6" /> {act.env} Space · <Users2 className="w-6 h-6" /> {act.size}
                    </div>
                  </div>
                  
                  <div className="mt-8 space-y-4">
                    <button 
                      onClick={() => toggleReminder(act.id)}
                      className={`w-full py-5 rounded-2xl flex items-center justify-center gap-3 text-2xl font-bold transition-all ${
                        savedReminders.includes(act.id) 
                        ? 'bg-green-600 text-white' 
                        : 'bg-white border-4 border-senior-blue text-senior-blue hover:bg-blue-50'
                      }`}
                    >
                      {savedReminders.includes(act.id) ? (
                        <CheckCircle2 className="w-8 h-8" />
                      ) : (
                        <Bell className="w-8 h-8" />
                      )}
                      {savedReminders.includes(act.id) ? 'Reminder Set' : 'Remind Me'}
                    </button>
                    
                    {/* Inline Expansion Example */}
                    <div className="text-center">
                      <button className="text-senior-blue font-bold text-xl underline underline-offset-4 decoration-2">
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-center pt-8">
              <button 
                onClick={handleReset}
                className="flex items-center gap-3 text-3xl font-bold text-senior-blue hover:bg-blue-50 px-8 py-4 rounded-2xl border-4 border-transparent hover:border-blue-100 transition-all"
              >
                <RefreshCcw className="w-8 h-8" />
                Start Over
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Persistent Footer */}
      <footer className="bg-senior-charcoal text-white p-12 mt-auto">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <Users2 className="w-10 h-10 text-senior-accent" />
              <h2 className="text-3xl font-bold">GoldenConnect</h2>
            </div>
            <p className="text-xl text-gray-400 leading-relaxed">
              Helping our community stay active and connected through inclusive, local events.
            </p>
          </div>
          <div className="space-y-6 text-xl">
            <h3 className="text-2xl font-bold">Contact Support</h3>
            <p className="text-gray-400">Call us at: <span className="text-white font-bold">1-800-GOLDEN</span></p>
            <p className="text-gray-400">Email: <span className="text-white font-bold">help@goldenconnect.com</span></p>
          </div>
        </div>
        <div className="max-w-6xl mx-auto border-t border-gray-700 mt-12 pt-8 text-center text-gray-500 text-lg">
          &copy; 2024 GoldenConnect. Designed for clarity and accessibility.
        </div>
      </footer>
    </div>
  );
}

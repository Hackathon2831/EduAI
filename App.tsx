
import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import { MOCK_MENTORS, MOCK_VIDEOS } from './constants';
import { Mentor, User, UserRole } from './types';
import MentorCard from './components/MentorCard';
import AIChat from './components/AIChat';
import { analyzeResume, generateCareerPath } from './services/geminiService';

// --- SHARED UI ---

const Navigation: React.FC<{ user: User | null; onLogout: () => void }> = ({ user, onLogout }) => {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path ? 'text-blue-600' : 'text-slate-600 hover:text-blue-500';

  return (
    <nav className="sticky top-0 z-50 bg-white/70 backdrop-blur-xl border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-black text-xl shadow-lg shadow-blue-100 group-hover:rotate-6 transition-transform">D</div>
          <span className="text-xl font-extrabold tracking-tight text-slate-800">Digital Mentorship</span>
        </Link>
        
        <div className="hidden lg:flex items-center gap-10 text-sm font-bold uppercase tracking-wider">
          <Link to="/" className={`transition-colors ${isActive('/')}`}>Home</Link>
          <Link to="/about" className={`transition-colors ${isActive('/about')}`}>About Us</Link>
          <Link to="/careers" className={`transition-colors ${isActive('/careers')}`}>Career</Link>
          <Link to="/videos" className={`transition-colors ${isActive('/videos')}`}>Video</Link>
          <Link to={user ? `/dashboard/${user.role}` : "/login"} className={`transition-colors ${isActive('/dashboard/student') || isActive('/dashboard/mentor')}`}>Dashboard</Link>
        </div>

        <div className="flex items-center gap-4">
          {user ? (
            <button onClick={onLogout} className="bg-slate-900 text-white px-6 py-2.5 rounded-full font-bold text-sm hover:bg-red-600 transition-all">Logout</button>
          ) : (
            <>
              <Link to="/login" className="text-slate-600 font-bold hover:text-blue-600 px-4">Login</Link>
              <Link to="/login" className="bg-[#ff8a71] text-white px-8 py-2.5 rounded-full hover:bg-[#ff7a61] transition-all font-bold shadow-xl shadow-orange-100">Sign Up</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

// --- PAGES ---

const Home: React.FC = () => {
  const navigate = useNavigate();
  return (
    <div className="pb-32 overflow-hidden">
      <section className="max-w-7xl mx-auto px-6 pt-24 pb-32 text-center relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-blue-400/5 blur-[120px] -z-10 rounded-full"></div>
        <h1 className="text-6xl md:text-8xl font-black text-slate-900 mb-8 leading-[0.95] tracking-tighter">
          The Platform for <br/><span className="text-blue-600">Final Year Students.</span>
        </h1>
        <p className="text-2xl text-slate-500 max-w-3xl mx-auto mb-12 leading-relaxed font-medium">
          Bridging the gap between academic learning and industry reality. Connect with mentors, track your progress, and achieve your 2026 career goals.
        </p>
        <button 
          onClick={() => navigate('/login')}
          className="bg-slate-900 text-white text-xl font-bold px-12 py-5 rounded-2xl shadow-2xl hover:scale-105 transition-all mb-20 active:scale-95"
        >
          Get Started
        </button>

        <div className="grid md:grid-cols-3 gap-8 mt-20">
          {[
            { img: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800', label: 'Academic Excellence' },
            { img: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800', label: 'Skill Development' },
            { img: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=800', label: 'Network Building' }
          ].map((item, i) => (
            <div key={i} className="group relative rounded-[3rem] overflow-hidden shadow-2xl h-[450px] cursor-pointer hover:-translate-y-4 transition-all duration-500">
              <img src={item.img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent flex flex-col justify-end p-10 text-left">
                <span className="bg-blue-600 w-10 h-10 rounded-full flex items-center justify-center text-white mb-4 shadow-xl">★</span>
                <h3 className="text-2xl font-black text-white">{item.label}</h3>
                <p className="text-slate-300 text-sm mt-2 opacity-0 group-hover:opacity-100 transition-opacity">Expert-led path to industry mastery.</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-32 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-black text-center text-slate-800 mb-20 tracking-tight">Everything You Need to Upskill.</h2>
          <div className="grid md:grid-cols-3 gap-16">
            {[
              { icon: '🗺️', title: 'Roadmaps 2026', desc: 'Customized plans for MBA, Tech, or Core Research tailored for the upcoming market.' },
              { icon: '🤖', title: 'AI Assistant', desc: 'Gemini-powered advisor that understands your college context and career goals.' },
              { icon: '📈', title: 'Progress Tracking', desc: 'Visualize your growth from final semester to your first day at your dream job.' }
            ].map((f, i) => (
              <div key={i} className="bg-slate-50 p-12 rounded-[3rem] hover:bg-blue-50 transition-all border border-slate-100 group">
                <div className="text-5xl mb-6 group-hover:scale-125 transition-transform origin-left">{f.icon}</div>
                <h3 className="text-2xl font-black mb-4">{f.title}</h3>
                <p className="text-slate-500 leading-relaxed font-medium">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

const About: React.FC = () => (
  <div className="max-w-7xl mx-auto px-6 py-24">
    <h1 className="text-6xl font-black mb-10 leading-[0.9] text-slate-900">Why Digital <br/><span className="text-blue-600">Mentorship?</span></h1>
    <div className="grid lg:grid-cols-2 gap-20 items-center">
      <div className="space-y-8 text-xl text-slate-500 font-medium leading-relaxed">
        <p>Mentorship is the bridge between theoretical education and market reality. For final-year students, it is the difference between starting a career and searching for one.</p>
        <div className="bg-blue-50 border-l-8 border-blue-600 p-8 rounded-r-[2.5rem]">
          <h4 className="text-blue-900 font-black mb-2">The 2026 Mission</h4>
          <p className="text-blue-800 text-lg">We use Generative AI to ensure your guidance is always up-to-date with the latest industry shifts.</p>
        </div>
      </div>
      <img src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=1200" className="rounded-[4rem] shadow-2xl" alt="" />
    </div>
  </div>
);

const Careers: React.FC = () => {
  const [activeMaster, setActiveMaster] = useState<'MBA'|'MSC'|'MCA'>('MBA');

  return (
    <div className="max-w-7xl mx-auto px-6 py-24">
      <div className="text-center mb-24">
        <h1 className="text-5xl font-black text-slate-900 mb-6">Choose Your 2026 Path</h1>
      </div>
      <div className="grid lg:grid-cols-2 gap-12">
        <div className="career-box-masters p-16 rounded-[4rem] shadow-2xl">
          <h2 className="text-4xl font-black mb-8 text-slate-800">Master's Education</h2>
          <div className="flex gap-4 mb-10 bg-white/50 p-2 rounded-2xl inline-flex">
            {['MBA', 'MSC', 'MCA'].map(t => (
              <button key={t} onClick={() => setActiveMaster(t as any)} className={`px-8 py-3 rounded-xl font-black text-sm uppercase transition-all ${activeMaster === t ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400'}`}>{t}</button>
            ))}
          </div>
          <div className="bg-white p-8 rounded-3xl border border-blue-100">
            <h4 className="text-2xl font-black mb-4 text-blue-600">Why {activeMaster} in 2026?</h4>
            <p className="text-slate-600 font-medium">{activeMaster === 'MBA' ? 'To bridge technical depth with strategic leadership in an AI-driven economy.' : activeMaster === 'MSC' ? 'Specialization in research is key for high-barrier global opportunities.' : 'Mastering system architecture for the next era of decentralized tech.'}</p>
          </div>
        </div>
        <div className="career-box-jobs p-16 rounded-[4rem] shadow-2xl text-white">
          <h2 className="text-4xl font-black mb-8">Job Opportunity</h2>
          <div className="space-y-6">
            <div className="bg-white/5 border border-white/10 p-8 rounded-3xl">
              <h4 className="text-xl font-black mb-2 text-blue-400">Direct Industry Track</h4>
              <p className="text-slate-400 text-sm font-medium">Entering the workforce immediately in 2026 allows for rapid practical skill acquisition in dynamic fields like AI development and sustainable engineering.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- NEW COMPONENT: RESUME ANALYZER ---
const ResumeAnalyzer: React.FC = () => {
  const [text, setText] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    if (!text) return;
    setLoading(true);
    const analysis = await analyzeResume(text, "Junior Professional");
    setResult(analysis);
    setLoading(false);
  };

  return (
    <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-xl">
      <h3 className="text-2xl font-black mb-6 flex items-center gap-3">
        <span className="text-3xl">📄</span> 2026 Resume Critiquer
      </h3>
      <textarea 
        className="w-full h-48 bg-slate-50 border border-slate-100 rounded-2xl p-6 outline-none focus:ring-4 focus:ring-blue-100 mb-6 font-medium text-sm"
        placeholder="Paste your resume text here..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button 
        onClick={handleAnalyze}
        disabled={loading}
        className="w-full bg-blue-600 text-white font-black py-4 rounded-2xl shadow-xl hover:bg-blue-700 transition-all disabled:opacity-50"
      >
        {loading ? 'Analyzing...' : 'Analyze Readiness'}
      </button>
      {result && (
        <div className="mt-8 p-6 bg-blue-50 rounded-2xl text-blue-900 prose prose-sm max-w-none whitespace-pre-line">
          {result}
        </div>
      )}
    </div>
  );
};

const StudentDashboard: React.FC<{ user: User }> = ({ user }) => {
  const [roadmap, setRoadmap] = useState<any>(null);
  const [loadingRoadmap, setLoadingRoadmap] = useState(false);

  const buildRoadmap = async () => {
    setLoadingRoadmap(true);
    const data = await generateCareerPath("Technology", user.nextGoal || "Job Opportunity");
    setRoadmap(data);
    setLoadingRoadmap(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      <div className="bg-white p-12 rounded-[4rem] shadow-2xl border border-slate-100 mb-12 flex flex-col md:flex-row items-center gap-10">
        <div className="w-44 h-44 rounded-full border-8 border-slate-50 overflow-hidden shadow-xl bg-blue-100">
          <img src={`https://picsum.photos/seed/${user.name}/300`} className="w-full h-full object-cover" alt="" />
        </div>
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-5xl font-black text-slate-900 mb-4">{user.name}</h1>
          <div className="flex flex-wrap gap-4 justify-center md:justify-start">
            <div className="bg-slate-100 px-6 py-2 rounded-2xl font-bold flex items-center gap-2 text-slate-600">🏛️ {user.collegeName}</div>
            <div className="bg-blue-100 px-6 py-2 rounded-2xl font-bold flex items-center gap-2 text-blue-600">🚀 {user.nextGoal}</div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-12">
          {/* AI Chat Section */}
          <div className="bg-white p-10 rounded-[3.5rem] shadow-xl border border-slate-50">
            <h3 className="text-3xl font-black mb-8">AI Career Advisor</h3>
            <AIChat />
          </div>

          {/* Smart Tools Section */}
          <div className="grid md:grid-cols-2 gap-8">
            <ResumeAnalyzer />
            <div className="bg-slate-900 p-10 rounded-[3rem] text-white shadow-2xl">
              <h3 className="text-2xl font-black mb-6">Interactive Roadmap</h3>
              <p className="text-slate-400 text-sm mb-8">Generate a monthly checklist to your 2026 goal.</p>
              {!roadmap ? (
                <button 
                  onClick={buildRoadmap}
                  disabled={loadingRoadmap}
                  className="bg-white text-slate-900 font-black px-8 py-4 rounded-2xl w-full shadow-xl hover:bg-blue-500 hover:text-white transition-all"
                >
                  {loadingRoadmap ? 'Generating...' : 'Build My Roadmap'}
                </button>
              ) : (
                <div className="space-y-6">
                  {roadmap.milestones.map((m: any, i: number) => (
                    <div key={i} className="flex gap-4 items-start bg-white/5 p-4 rounded-2xl border border-white/5">
                      <div className="w-8 h-8 rounded-full bg-blue-600 flex-shrink-0 flex items-center justify-center font-bold text-xs">{i+1}</div>
                      <div>
                        <p className="font-bold text-sm">{m.task}</p>
                        <p className="text-[10px] text-blue-400 uppercase font-black">{m.timeframe}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
        
        <div className="space-y-12">
          <div className="bg-white p-12 rounded-[3.5rem] shadow-xl border border-slate-100">
             <h3 className="text-2xl font-black mb-8">Weekly Mentor Picks</h3>
             <div className="space-y-6">
                {MOCK_MENTORS.slice(0, 2).map(m => (
                  <div key={m.id} className="flex items-center gap-4 group cursor-pointer">
                    <img src={m.imageUrl} className="w-16 h-16 rounded-2xl object-cover" alt="" />
                    <div>
                      <p className="font-black text-slate-800 group-hover:text-blue-600 transition-colors">{m.name}</p>
                      <p className="text-xs text-slate-500 font-bold">{m.company}</p>
                    </div>
                  </div>
                ))}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- AUTH PAGE ---

const Auth: React.FC<{ onLogin: (role: UserRole, details: any) => void }> = ({ onLogin }) => {
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [role, setRole] = useState<UserRole>('student');
  const [formData, setFormData] = useState({ name: '', mailid: '', password: '', collegeName: '' });
  const navigate = useNavigate();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleOk = () => onLogin(role, formData);
  const handleCancel = () => navigate('/');

  return (
    <div className="min-h-[85vh] flex items-center justify-center p-6 bg-slate-50">
      <div className="max-w-lg w-full bg-white p-12 rounded-[4rem] shadow-2xl border border-slate-100">
        <div className="text-center mb-10">
          <h2 className="text-4xl font-black mb-4">{isLoginMode ? 'Login' : 'Sign Up'}</h2>
          <p className="text-slate-500 font-medium">{isLoginMode ? 'Enter credentials' : 'Create account'}</p>
        </div>
        
        <div className="flex gap-2 mb-10 bg-slate-100 p-2 rounded-2xl">
          <button onClick={() => setIsLoginMode(true)} className={`flex-1 py-3 rounded-xl text-xs font-black uppercase transition-all ${isLoginMode ? 'bg-white shadow-xl text-blue-600' : 'text-slate-400'}`}>Login</button>
          <button onClick={() => setIsLoginMode(false)} className={`flex-1 py-3 rounded-xl text-xs font-black uppercase transition-all ${!isLoginMode ? 'bg-white shadow-xl text-blue-600' : 'text-slate-400'}`}>Sign Up</button>
        </div>

        <div className="space-y-5">
          <div className="space-y-2">
            <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-4">Name</label>
            <input name="name" value={formData.name} onChange={handleInputChange} className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 outline-none focus:ring-4 focus:ring-blue-100 font-medium" placeholder="Full Name" />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-4">Mail ID</label>
            <input name="mailid" value={formData.mailid} onChange={handleInputChange} className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 outline-none focus:ring-4 focus:ring-blue-100 font-medium" placeholder="email@example.com" />
          </div>
          {!isLoginMode && (
            <div className="space-y-2">
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-4">College Name</label>
              <input name="collegeName" value={formData.collegeName} onChange={handleInputChange} className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 outline-none focus:ring-4 focus:ring-blue-100 font-medium" placeholder="Institution Name" />
            </div>
          )}
          <div className="space-y-2">
            <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-4">Password</label>
            <input name="password" type="password" value={formData.password} onChange={handleInputChange} className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 outline-none focus:ring-4 focus:ring-blue-100 font-medium" placeholder="••••••••" />
          </div>
          <div className="flex gap-4 pt-6">
            <button onClick={handleCancel} className="flex-1 bg-slate-100 text-slate-600 font-black py-5 rounded-2xl">Cancel</button>
            <button onClick={handleOk} className="flex-1 bg-blue-600 text-white font-black py-5 rounded-2xl shadow-xl">Ok</button>
          </div>
        </div>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const navigate = useNavigate();

  const handleLogin = (role: UserRole, details: any) => {
    setUser({
      id: 'u1',
      name: details.name || 'Student User',
      email: details.mailid || 'user@example.com',
      role: role,
      collegeName: details.collegeName || 'National Institute of Tech',
      nextGoal: 'Job Opportunity'
    });
    navigate(`/dashboard/${role}`);
  };

  return (
    <div className="min-h-screen">
      <Navigation user={user} onLogout={() => { setUser(null); navigate('/'); }} />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/videos" element={<Videos />} />
          <Route path="/login" element={<Auth onLogin={handleLogin} />} />
          <Route path="/dashboard/student" element={user ? <StudentDashboard user={user} /> : <Home />} />
          <Route path="/dashboard/mentor" element={user ? <MentorDashboard user={user} /> : <Home />} />
        </Routes>
      </main>
      <footer className="bg-white border-t border-slate-100 py-16 mt-32 text-center">
         <div className="text-2xl font-black text-blue-600">Digital Mentorship.</div>
         <p className="text-xs text-slate-300 font-bold uppercase tracking-widest mt-4">© 2024 Final Year Excellence.</p>
      </footer>
    </div>
  );
};

const Videos: React.FC = () => (
  <div className="max-w-7xl mx-auto px-6 py-24">
    <h1 className="text-6xl font-black mb-16 text-center">Video Library</h1>
    <div className="grid md:grid-cols-3 gap-12">
      {MOCK_VIDEOS.map(v => (
        <div key={v.id} className="bg-white rounded-[3.5rem] p-8 shadow-xl border border-slate-100">
          <img src={v.thumbnail} className="rounded-3xl mb-8 aspect-video object-cover" alt="" />
          <h3 className="text-2xl font-black mb-2">{v.title}</h3>
          <p className="text-slate-500 font-medium">{v.mentorName}</p>
        </div>
      ))}
    </div>
  </div>
);

const MentorDashboard: React.FC<{ user: User }> = ({ user }) => (
  <div className="max-w-7xl mx-auto px-6 py-24 text-center">
    <h1 className="text-5xl font-black mb-12 text-slate-900">Mentor Panel</h1>
    <div className="bg-white p-16 rounded-[4rem] shadow-2xl inline-block">
       <h3 className="text-3xl font-black mb-4">Welcome, {user.name}</h3>
       <p className="text-slate-400 font-medium">You have 4 new mentorship requests.</p>
    </div>
  </div>
);

const AppRoot: React.FC = () => <Router><App /></Router>;
export default AppRoot;

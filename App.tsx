import React, { useState, useEffect } from 'react';
import { TRANSLATIONS, MOCK_JOBS } from './constants';
import { Language, UserRole, JobPost, ConstructionMaterial } from './types';
import Dashboard from './pages/Dashboard';
import MaterialFinder from './pages/MaterialFinder';
import Community from './pages/Community';
import AdminPanel from './pages/AdminPanel';
import Login from './pages/Login';
import ProfileSetup from './pages/ProfileSetup';
import PostJob from './pages/PostJob';
import JobDetails from './pages/JobDetails';
import MaterialDetails from './pages/MaterialDetails';
import ProfileSettings from './pages/ProfileSettings';
import { 
  User as UserIcon, 
  Briefcase, 
  Package, 
  Lock, 
  Globe,
  Plus,
  Image as ImageIcon,
  HardHat
} from 'lucide-react';

const App: React.FC = () => {
  const [showSplash, setShowSplash] = useState(true);
  const [lang, setLang] = useState<Language>('EN');
  const [role, setRole] = useState<UserRole>('PROVIDER');
  const [view, setView] = useState<'LOGIN' | 'PROFILE_SETUP' | 'HOME' | 'COMMUNITY' | 'MATERIALS' | 'ADMIN' | 'POST_JOB' | 'JOB_DETAILS' | 'MATERIAL_DETAILS' | 'PROFILE_SETTINGS'>('LOGIN');
  const [showLangSelector, setShowLangSelector] = useState(true);
  const [selectedJob, setSelectedJob] = useState<JobPost | null>(null);
  const [selectedMaterial, setSelectedMaterial] = useState<ConstructionMaterial | null>(null);
  
  // Follow State managed at App level for persistence between views
  const [followedIds, setFollowedIds] = useState<Set<string>>(new Set());

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  const handleLangSelect = (selectedLang: Language) => {
    setLang(selectedLang);
    setShowLangSelector(false);
    // After language select, go to Login
    setView('LOGIN');
  };

  const handleLoginSuccess = (selectedRole: UserRole) => {
    setRole(selectedRole);
    setView('PROFILE_SETUP');
  };

  const handleProfileComplete = () => {
    setView('HOME');
  };

  const handleJobClick = (jobId: string) => {
    const job = MOCK_JOBS.find(j => j.id === jobId);
    if (job) {
      setSelectedJob(job);
      setView('JOB_DETAILS');
    }
  };

  const handleMaterialClick = (material: ConstructionMaterial) => {
    setSelectedMaterial(material);
    setView('MATERIAL_DETAILS');
  };

  const toggleFollow = (id: string) => {
    const next = new Set(followedIds);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setFollowedIds(next);
  };

  const NavItem = ({ active, onClick, icon: Icon, label }: any) => (
    <button
      onClick={onClick}
      className={`flex flex-col items-center justify-center space-y-1 p-2 transition-all ${
        active ? 'text-blue-600 scale-110' : 'text-slate-400 hover:text-slate-900'
      }`}
    >
      <Icon size={22} strokeWidth={active ? 2.5 : 2} />
      <span className={`text-[9px] font-black uppercase tracking-tighter ${active ? 'opacity-100' : 'opacity-70'}`}>
        {label}
      </span>
    </button>
  );

  if (showSplash) {
    return (
      <div className="fixed inset-0 z-[100] bg-white flex flex-col items-center justify-center overflow-hidden">
        <div className="animate-bounce">
          <div className="w-32 h-32 bg-blue-600 rounded-[2rem] flex items-center justify-center mb-8 shadow-2xl shadow-blue-200 rotate-6 transform transition-transform hover:rotate-12">
            <HardHat size={64} className="text-white" strokeWidth={2} />
          </div>
        </div>
        <h1 className="text-6xl font-black tracking-tighter text-black mb-4 animate-pulse">KOOLIE</h1>
        <div className="flex items-center space-x-3 opacity-60">
          <div className="h-[2px] w-8 bg-black"></div>
          <p className="text-black text-xs font-black uppercase tracking-[0.3em]">Building Futures</p>
          <div className="h-[2px] w-8 bg-black"></div>
        </div>
        
        <div className="absolute bottom-12">
          <div className="w-8 h-8 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin"></div>
        </div>
      </div>
    );
  }

  if (showLangSelector) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 text-center animate-in fade-in zoom-in duration-300">
        <div className="w-24 h-24 bg-blue-600 rounded-2xl flex items-center justify-center mb-8 shadow-2xl rotate-3 shadow-blue-200">
          <HardHat size={48} className="text-white" />
        </div>
        <h1 className="text-4xl font-black mb-2 tracking-tighter text-black">KOOLIE</h1>
        <p className="text-slate-500 mb-12 font-medium">{t.selectLang}</p>
        
        <div className="space-y-4 w-full max-w-xs">
          <button
            onClick={() => handleLangSelect('EN')}
            className="w-full py-4 bg-black text-white rounded-xl font-bold text-lg hover:bg-slate-800 transition-all active:scale-95 shadow-xl shadow-slate-200"
          >
            English
          </button>
          <button
            onClick={() => handleLangSelect('TA')}
            className="w-full py-4 bg-blue-600 text-white rounded-xl font-bold text-lg hover:bg-blue-700 transition-all active:scale-95 shadow-xl shadow-blue-100"
          >
            தமிழ்
          </button>
        </div>
      </div>
    );
  }

  if (view === 'LOGIN') {
    return <Login lang={lang} onLoginSuccess={handleLoginSuccess} />;
  }

  if (view === 'PROFILE_SETUP') {
    return <ProfileSetup lang={lang} role={role} onComplete={handleProfileComplete} />;
  }

  if (view === 'POST_JOB') {
    return <PostJob lang={lang} onBack={() => setView('HOME')} onPost={() => setView('HOME')} />;
  }

  if (view === 'JOB_DETAILS' && selectedJob) {
    return <JobDetails lang={lang} job={selectedJob} onBack={() => setView('HOME')} />;
  }

  if (view === 'MATERIAL_DETAILS' && selectedMaterial) {
    return <MaterialDetails lang={lang} material={selectedMaterial} onBack={() => setView('MATERIALS')} />;
  }

  if (view === 'PROFILE_SETTINGS') {
    return (
      <ProfileSettings 
        lang={lang} 
        role={role} 
        onBack={() => setView('HOME')} 
        onLogout={() => setView('LOGIN')}
        onLangChange={() => setLang(lang === 'EN' ? 'TA' : 'EN')}
      />
    );
  }

  return (
    <div className="min-h-screen pb-24 flex flex-col max-w-md mx-auto bg-white shadow-2xl relative animate-in fade-in duration-500">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100 px-4 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="bg-black p-1.5 rounded-lg">
            <HardHat size={20} className="text-white" />
          </div>
          <div>
            <h1 className="text-xl font-black leading-tight tracking-tighter text-black">{t.appName}</h1>
            <p className="text-[10px] text-blue-600 uppercase tracking-widest font-black">
              {role === 'PROVIDER' ? t.provider : t.worker}
            </p>
          </div>
        </div>
        
        <div className="flex items-center space-x-3">
          <button 
            onClick={() => setLang(lang === 'EN' ? 'TA' : 'EN')}
            className="p-2 rounded-full bg-slate-100 text-slate-900 hover:bg-slate-200 transition-colors"
          >
            <Globe size={18} />
          </button>
          <button 
            onClick={() => setView('PROFILE_SETTINGS')}
            className="p-2 rounded-full bg-slate-100 text-slate-900 hover:bg-slate-200 transition-colors"
          >
            <UserIcon size={18} />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto bg-slate-50/30">
        {view === 'HOME' && (
          <Dashboard 
            lang={lang} 
            role={role} 
            followedIds={followedIds} 
            onToggleFollow={toggleFollow}
            onJobClick={handleJobClick}
          />
        )}
        {view === 'COMMUNITY' && (
          <Community 
            lang={lang} 
            followedIds={followedIds} 
            onToggleFollow={toggleFollow} 
          />
        )}
        {view === 'MATERIALS' && (
          <MaterialFinder 
            lang={lang} 
            onItemClick={handleMaterialClick}
          />
        )}
        {view === 'ADMIN' && <AdminPanel lang={lang} />}
      </main>

      {/* Floating Action Button */}
      {view === 'HOME' && role === 'PROVIDER' && (
        <button 
          onClick={() => setView('POST_JOB')}
          className="fixed bottom-24 right-6 w-14 h-14 bg-blue-600 text-white rounded-full shadow-2xl shadow-blue-300 flex items-center justify-center hover:bg-blue-700 active:scale-90 transition-all z-40"
        >
          <Plus size={32} />
        </button>
      )}

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t border-slate-100 px-4 py-2 flex justify-between items-center z-50 shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
        <NavItem 
          active={view === 'HOME'} 
          onClick={() => setView('HOME')} 
          icon={Briefcase} 
          label={t.findWork} 
        />
        <NavItem 
          active={view === 'COMMUNITY'} 
          onClick={() => setView('COMMUNITY')} 
          icon={ImageIcon} 
          label={t.community} 
        />
        <NavItem 
          active={view === 'MATERIALS'} 
          onClick={() => setView('MATERIALS')} 
          icon={Package} 
          label={t.materials} 
        />
        <NavItem 
          active={view === 'ADMIN'} 
          onClick={() => setView('ADMIN')} 
          icon={Lock} 
          label={t.admin} 
        />
      </nav>
    </div>
  );
};

export default App;

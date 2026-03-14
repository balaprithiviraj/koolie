
import React, { useState, useEffect } from 'react';
import { Language, UserRole } from '../types';
import { TRANSLATIONS, MOCK_JOBS, MOCK_WORKERS } from '../constants';
import { 
  Search, 
  MapPin, 
  Calendar, 
  Phone, 
  ShieldCheck, 
  Star,
  Clock,
  Sparkles,
  UserPlus,
  UserCheck
} from 'lucide-react';
import { getSmartMatchingInsights } from '../services/geminiService';

interface DashboardProps {
  lang: Language;
  role: UserRole;
  followedIds: Set<string>;
  onToggleFollow: (id: string) => void;
  onJobClick?: (jobId: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ lang, role, followedIds, onToggleFollow, onJobClick }) => {
  const t = TRANSLATIONS[lang];
  const [searchTerm, setSearchTerm] = useState('');
  const [insight, setInsight] = useState<string | null>(null);
  const [loadingInsight, setLoadingInsight] = useState(false);

  useEffect(() => {
    const fetchInsight = async () => {
      setLoadingInsight(true);
      const text = await getSmartMatchingInsights(
        "Mason and Electrician", 
        "Modern residential construction with smart home wiring"
      );
      setInsight(text || null);
      setLoadingInsight(false);
    };
    fetchInsight();
  }, []);

  return (
    <div className="p-4 space-y-6">
      {/* AI Insight Box */}
      {insight && (
        <div className="bg-gradient-to-br from-blue-600 to-black rounded-2xl p-5 shadow-xl text-white relative overflow-hidden shadow-blue-200">
          <div className="flex items-center space-x-2 mb-2 text-blue-200">
            <Sparkles size={18} className="animate-pulse" />
            <span className="text-[10px] font-black uppercase tracking-widest">{t.industry4}</span>
          </div>
          <p className="text-sm text-white/90 font-medium leading-relaxed relative z-10">
            {loadingInsight ? "AI is analyzing the market..." : insight}
          </p>
          <Sparkles size={80} className="absolute -right-8 -bottom-8 text-white/5" />
        </div>
      )}

      {/* Search Bar */}
      <div className="relative group">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors" size={18} />
        <input 
          type="text"
          placeholder={t.search}
          className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all outline-none shadow-sm"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* List Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-black tracking-tight text-black italic">
            {role === 'WORKER' ? t.nearbyJobs : t.nearbyWorkers}
          </h2>
          <span className="text-[10px] text-blue-600 font-black bg-blue-50 px-2.5 py-1 rounded-full border border-blue-100 uppercase tracking-tight">
            {role === 'WORKER' ? MOCK_JOBS.length : MOCK_WORKERS.length} Available
          </span>
        </div>

        {role === 'WORKER' ? (
          <div className="space-y-4">
            {MOCK_JOBS.map((job) => (
              <div key={job.id} className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm hover:shadow-md hover:border-blue-200 transition-all group">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-slate-900 leading-snug group-hover:text-blue-600 transition-colors">{job.title}</h3>
                  <span className="text-xs font-black text-blue-600">₹{job.wage}/day</span>
                </div>
                <div className="flex items-center text-slate-500 text-[10px] font-bold uppercase tracking-wider space-x-4 mb-4">
                  <span className="flex items-center"><MapPin size={12} className="mr-1 text-blue-600" /> {job.location}</span>
                  <span className="flex items-center"><Calendar size={12} className="mr-1 text-blue-600" /> {job.duration}</span>
                </div>
                <div className="flex items-center space-x-2 pt-4 border-t border-slate-50">
                  <button className="flex-1 bg-blue-600 text-white py-2.5 rounded-xl font-bold text-xs flex items-center justify-center space-x-1 hover:bg-blue-700 active:scale-95 transition-all">
                    <Phone size={14} /> <span>{t.call}</span>
                  </button>
                  <button 
                    onClick={() => onJobClick?.(job.id)}
                    className="flex-1 border border-black text-black py-2.5 rounded-xl font-bold text-xs hover:bg-black hover:text-white active:scale-95 transition-all"
                  >
                    Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {MOCK_WORKERS.map((worker) => {
              const isFollowing = followedIds.has(worker.id);
              return (
                <div key={worker.id} className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm hover:border-black/10 transition-all">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="w-14 h-14 rounded-2xl bg-slate-100 overflow-hidden flex-shrink-0 border-2 border-blue-50 rotate-2">
                      <img src={`https://picsum.photos/seed/${worker.id}/100`} alt={worker.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h3 className="font-bold text-black">{worker.name}</h3>
                        <div className="flex items-center text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded text-[10px] font-black border border-blue-100">
                          <Star size={10} fill="currentColor" className="mr-0.5" /> 4.8
                        </div>
                      </div>
                      <div className="flex items-center text-slate-500 text-xs space-x-2 mt-0.5">
                        <span className="font-black text-black uppercase tracking-tighter">{worker.skill}</span>
                        <span>•</span>
                        <span className="font-medium">{worker.experience} Yrs Exp</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between py-2.5 border-y border-slate-50 text-[10px] font-black uppercase tracking-wider mb-4">
                    <div className="flex items-center text-slate-600">
                      <MapPin size={12} className="mr-1 text-blue-600" /> {worker.location}
                    </div>
                    <div className="text-blue-600">₹{worker.dailyWage}/day</div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <button className="flex-1 bg-black text-white py-2.5 rounded-xl font-bold text-xs flex items-center justify-center space-x-1.5 hover:bg-slate-800 transition-all active:scale-95">
                      <Phone size={14} /> <span>{t.call}</span>
                    </button>
                    <button 
                      onClick={() => onToggleFollow(worker.id)}
                      className={`px-4 h-10 rounded-xl font-black text-[10px] uppercase tracking-widest flex items-center justify-center space-x-1.5 transition-all ${
                        isFollowing 
                        ? 'bg-slate-100 text-slate-500' 
                        : 'bg-blue-50 text-blue-600 hover:bg-blue-100 border border-blue-200 shadow-sm shadow-blue-50'
                      }`}
                    >
                      {isFollowing ? <UserCheck size={14} /> : <UserPlus size={14} />}
                      <span>{isFollowing ? t.following : t.follow}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;


import React, { useState, useEffect } from 'react';
import { Language } from '../types';
import { TRANSLATIONS } from '../constants';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';
import { 
  Users, 
  Briefcase, 
  TrendingUp, 
  ShieldCheck, 
  Cpu,
  RefreshCcw,
  Zap,
  Rocket
} from 'lucide-react';
import { getMarketAnalysis } from '../services/geminiService';

interface AdminPanelProps { lang: Language; }

const data = [
  { name: 'Mason', count: 120 },
  { name: 'Helper', count: 250 },
  { name: 'Painter', count: 85 },
  { name: 'Plumber', count: 65 },
  { name: 'Welder', count: 45 },
];

// Orange, Black, and Gray color scale for Recharts
const COLORS = ['#2563eb', '#000000', '#4b5563', '#3b82f6', '#111827'];

const AdminPanel: React.FC<AdminPanelProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang];
  const [marketTrends, setMarketTrends] = useState<string>('Loading market intelligence...');
  const [refreshing, setRefreshing] = useState(false);

  const fetchTrends = async () => {
    setRefreshing(true);
    const result = await getMarketAnalysis();
    setMarketTrends(result || "Error loading analysis.");
    setRefreshing(false);
  };

  useEffect(() => { fetchTrends(); }, []);

  return (
    <div className="p-4 space-y-6 pb-24 bg-white">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-black italic tracking-tighter text-black">ADMIN PANEL</h2>
          <p className="text-blue-600 text-[10px] font-black uppercase tracking-widest">Platform Command Center</p>
        </div>
        <button 
          onClick={fetchTrends}
          className={`p-2.5 rounded-2xl bg-slate-100 text-black transition-all hover:bg-black hover:text-white ${refreshing ? 'animate-spin' : ''}`}
        >
          <RefreshCcw size={20} />
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-blue-600 p-5 rounded-[1.5rem] shadow-xl shadow-blue-100 text-white">
          <Users className="text-blue-200 mb-2" size={24} />
          <div className="text-3xl font-black tracking-tighter italic">1.2k</div>
          <div className="text-[9px] font-black uppercase tracking-widest text-blue-100 opacity-80 mt-1">{t.totalWorkers}</div>
        </div>
        <div className="bg-black p-5 rounded-[1.5rem] shadow-xl shadow-slate-200 text-white">
          <Briefcase className="text-blue-600 mb-2" size={24} />
          <div className="text-3xl font-black tracking-tighter italic">458</div>
          <div className="text-[9px] font-black uppercase tracking-widest text-slate-400 mt-1">{t.totalJobs}</div>
        </div>
        <div className="bg-white border-2 border-slate-100 p-5 rounded-[1.5rem] text-black">
          <TrendingUp className="text-blue-600 mb-2" size={24} />
          <div className="text-3xl font-black tracking-tighter italic">₹84k</div>
          <div className="text-[9px] font-black uppercase tracking-widest text-slate-500 mt-1">{t.revenue}</div>
        </div>
        <div className="bg-white border-2 border-blue-600 p-5 rounded-[1.5rem] text-blue-600">
          <Zap className="text-black mb-2" size={24} />
          <div className="text-3xl font-black tracking-tighter italic">98%</div>
          <div className="text-[9px] font-black uppercase tracking-widest text-blue-400 mt-1">Fill Rate</div>
        </div>
      </div>

      {/* Skills Chart */}
      <div className="bg-white border border-slate-100 rounded-[2rem] p-6 shadow-sm">
        <h3 className="font-black mb-6 text-black flex items-center uppercase tracking-widest text-xs italic">
          <Briefcase size={16} className="mr-2 text-blue-600" />
          Skill Distribution
        </h3>
        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis 
                dataKey="name" 
                axisLine={false} 
                tickLine={false} 
                tick={{fontSize: 9, fill: '#000', fontWeight: 'bold'}} 
              />
              <YAxis hide />
              <Tooltip 
                cursor={{fill: '#fff7ed'}}
                contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 25px -5px rgba(234, 88, 12, 0.1)', fontSize: '12px', fontWeight: 'bold'}}
              />
              <Bar dataKey="count" radius={[6, 6, 0, 0]} barSize={25}>
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* AI Market Intelligence */}
      <div className="bg-black text-white rounded-[2rem] p-6 space-y-4 relative overflow-hidden border-l-8 border-blue-600 shadow-2xl">
        <div className="flex items-center space-x-2 text-blue-600 relative z-10">
          <Cpu size={20} />
          <span className="text-[10px] font-black uppercase tracking-[0.2em] italic">GEMINI INSIGHTS</span>
        </div>
        <div className="text-sm text-slate-300 leading-relaxed relative z-10 font-medium italic">
          {refreshing ? (
            <div className="space-y-2 animate-pulse">
              <div className="h-4 bg-slate-800 rounded w-3/4"></div>
              <div className="h-4 bg-slate-800 rounded w-full"></div>
              <div className="h-4 bg-slate-800 rounded w-5/6"></div>
            </div>
          ) : (
            marketTrends
          )}
        </div>
        <Cpu size={120} className="absolute -right-12 -bottom-12 text-white/5 rotate-12" />
      </div>

      {/* Developers Credit */}
      <div className="pt-10 border-t-2 border-dashed border-slate-100">
        <div className="bg-blue-50/50 rounded-[2.5rem] p-8 text-center border-2 border-blue-600/10 group hover:border-blue-600 transition-all duration-500">
          <div className="inline-flex p-4 bg-black rounded-2xl text-blue-600 mb-6 group-hover:scale-110 group-hover:rotate-12 transition-all shadow-2xl shadow-blue-100">
            <Rocket size={32} strokeWidth={2.5} />
          </div>
          <div className="text-[10px] text-blue-600 font-black uppercase tracking-[0.3em] mb-2 italic">Developed & Founded by</div>
          <div className="text-2xl font-black text-black leading-tight tracking-tighter">TAKKARANA TECH & TEAM</div>
          <p className="text-[11px] text-slate-500 mt-4 font-black uppercase tracking-widest italic opacity-50 group-hover:opacity-100 transition-opacity">
            Innovation in every keystroke
          </p>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;

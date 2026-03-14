
import React, { useState } from 'react';
import { Language, Skill } from '../types';
import { TRANSLATIONS } from '../constants';
import { ArrowLeft, Calendar, IndianRupee, MapPin, Users, CheckCircle2 } from 'lucide-react';

interface PostJobProps {
  lang: Language;
  onBack: () => void;
  onPost: () => void;
}

const PostJob: React.FC<PostJobProps> = ({ lang, onBack, onPost }) => {
  const t = TRANSLATIONS[lang];
  
  const [title, setTitle] = useState('');
  const [skill, setSkill] = useState<Skill | ''>('');
  const [count, setCount] = useState('1');
  const [duration, setDuration] = useState('');
  const [wage, setWage] = useState('');
  const [location, setLocation] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onPost();
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col animate-in slide-in-from-right duration-300">
      {/* Header */}
      <div className="bg-white border-b border-slate-100 px-4 py-4 flex items-center space-x-4 sticky top-0 z-50">
        <button onClick={onBack} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
          <ArrowLeft size={24} className="text-slate-900" />
        </button>
        <h1 className="text-xl font-black text-slate-900 tracking-tight">{t.createJob}</h1>
      </div>

      <div className="flex-1 p-4 pb-24 max-w-md mx-auto w-full">
        <form onSubmit={handleSubmit} className="space-y-6">
          
          <div className="space-y-2">
            <label className="text-xs font-black uppercase tracking-widest text-slate-500 ml-1">
              {t.jobTitle}
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-3.5 bg-white border border-slate-200 rounded-xl font-bold focus:ring-2 focus:ring-blue-500 outline-none transition-all shadow-sm"
              placeholder="e.g. House Painting Needed"
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-black uppercase tracking-widest text-slate-500 ml-1">
              {t.selectSkill}
            </label>
            <select
              value={skill}
              onChange={(e) => setSkill(e.target.value as Skill)}
              className="w-full px-4 py-3.5 bg-white border border-slate-200 rounded-xl font-bold focus:ring-2 focus:ring-blue-500 outline-none transition-all shadow-sm appearance-none"
              required
            >
              <option value="">Required Skill...</option>
              {Object.values(Skill).map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-slate-500 ml-1">
                {t.workerCount}
              </label>
              <div className="relative">
                <Users className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input
                  type="number"
                  value={count}
                  onChange={(e) => setCount(e.target.value)}
                  className="w-full pl-11 pr-4 py-3.5 bg-white border border-slate-200 rounded-xl font-bold focus:ring-2 focus:ring-blue-500 outline-none transition-all shadow-sm"
                  min="1"
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-slate-500 ml-1">
                {t.durationDays}
              </label>
              <div className="relative">
                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input
                  type="text"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  className="w-full pl-11 pr-4 py-3.5 bg-white border border-slate-200 rounded-xl font-bold focus:ring-2 focus:ring-blue-500 outline-none transition-all shadow-sm"
                  placeholder="e.g. 5 Days"
                  required
                />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-black uppercase tracking-widest text-slate-500 ml-1">
              {t.dailyWageRs}
            </label>
            <div className="relative">
              <IndianRupee className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input
                type="number"
                value={wage}
                onChange={(e) => setWage(e.target.value)}
                className="w-full pl-11 pr-4 py-3.5 bg-white border border-slate-200 rounded-xl font-bold focus:ring-2 focus:ring-blue-500 outline-none transition-all shadow-sm"
                placeholder="900"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-black uppercase tracking-widest text-slate-500 ml-1">
              {t.locationArea}
            </label>
            <div className="relative">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full pl-11 pr-4 py-3.5 bg-white border border-slate-200 rounded-xl font-bold focus:ring-2 focus:ring-blue-500 outline-none transition-all shadow-sm"
                placeholder="e.g. Anna Nagar, Madurai"
                required
              />
            </div>
          </div>

          <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-slate-100 max-w-md mx-auto">
            <button
              type="submit"
              className="w-full py-4 bg-black text-white rounded-xl font-bold text-lg hover:bg-slate-800 transition-all active:scale-95 shadow-xl shadow-slate-200 flex items-center justify-center space-x-2"
            >
              <CheckCircle2 size={20} />
              <span>{t.submitJob}</span>
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default PostJob;

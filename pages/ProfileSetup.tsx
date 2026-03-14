
import React, { useState } from 'react';
import { Language, UserRole, Skill } from '../types';
import { TRANSLATIONS } from '../constants';
import { MapPin, Save, User, Briefcase, IndianRupee, Clock, CheckCircle2 } from 'lucide-react';

interface ProfileSetupProps {
  lang: Language;
  role: UserRole;
  onComplete: () => void;
}

const ProfileSetup: React.FC<ProfileSetupProps> = ({ lang, role, onComplete }) => {
  const t = TRANSLATIONS[lang];
  
  // Form State
  const [name, setName] = useState('');
  const [skill, setSkill] = useState<Skill | ''>('');
  const [experience, setExperience] = useState('');
  const [wage, setWage] = useState('');
  const [location, setLocation] = useState('');
  const [available, setAvailable] = useState(true);
  const [providerType, setProviderType] = useState<'OWNER' | 'CONTRACTOR'>('OWNER');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, save to backend here
    onComplete();
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col p-4 animate-in fade-in slide-in-from-bottom-8 duration-500">
      <div className="flex-1 max-w-md mx-auto w-full pb-20">
        
        <div className="mb-8 mt-4">
          <h1 className="text-2xl font-black text-slate-900 tracking-tight mb-2">{t.setupProfile}</h1>
          <div className="flex items-center space-x-2 text-sm font-bold text-blue-600 uppercase tracking-widest">
            {role === 'WORKER' ? <User size={16} /> : <Briefcase size={16} />}
            <span>{role === 'WORKER' ? t.workerRole : t.providerRole}</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* Common: Name */}
          <div className="space-y-2">
            <label className="text-xs font-black uppercase tracking-widest text-slate-500 ml-1">
              {t.fullName}
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3.5 bg-white border border-slate-200 rounded-xl font-bold focus:ring-2 focus:ring-blue-500 outline-none transition-all shadow-sm"
              placeholder="e.g. Raja Kumar"
              required
            />
          </div>

          {/* Common: Location */}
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

          {role === 'WORKER' && (
            <>
              {/* Worker: Skill */}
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
                  <option value="">Select Skill...</option>
                  {Object.values(Skill).map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>

              {/* Worker: Experience & Wage */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-slate-500 ml-1">
                    {t.yearsExp}
                  </label>
                  <div className="relative">
                    <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input
                      type="number"
                      value={experience}
                      onChange={(e) => setExperience(e.target.value)}
                      className="w-full pl-11 pr-4 py-3.5 bg-white border border-slate-200 rounded-xl font-bold focus:ring-2 focus:ring-blue-500 outline-none transition-all shadow-sm"
                      placeholder="0"
                      required
                    />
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
              </div>

              {/* Worker: Availability Toggle */}
              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${available ? 'bg-green-100 text-green-600' : 'bg-slate-100 text-slate-400'}`}>
                    <CheckCircle2 size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">{t.availableToday}</h3>
                    <p className="text-xs text-slate-500 font-medium">Show in search results</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setAvailable(!available)}
                  className={`w-12 h-7 rounded-full transition-colors relative ${available ? 'bg-green-500' : 'bg-slate-300'}`}
                >
                  <div className={`w-5 h-5 bg-white rounded-full absolute top-1 transition-transform ${available ? 'left-6' : 'left-1'}`} />
                </button>
              </div>
            </>
          )}

          {role === 'PROVIDER' && (
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-slate-500 ml-1">
                {t.providerType}
              </label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setProviderType('OWNER')}
                  className={`p-4 rounded-xl border-2 font-bold text-sm transition-all ${
                    providerType === 'OWNER' 
                      ? 'border-blue-500 bg-blue-50 text-blue-700' 
                      : 'border-slate-200 bg-white text-slate-500 hover:border-slate-300'
                  }`}
                >
                  {t.houseOwner}
                </button>
                <button
                  type="button"
                  onClick={() => setProviderType('CONTRACTOR')}
                  className={`p-4 rounded-xl border-2 font-bold text-sm transition-all ${
                    providerType === 'CONTRACTOR' 
                      ? 'border-blue-500 bg-blue-50 text-blue-700' 
                      : 'border-slate-200 bg-white text-slate-500 hover:border-slate-300'
                  }`}
                >
                  {t.contractor}
                </button>
              </div>
            </div>
          )}

          <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-slate-100 max-w-md mx-auto">
            <button
              type="submit"
              className="w-full py-4 bg-blue-600 text-white rounded-xl font-bold text-lg hover:bg-blue-700 transition-all active:scale-95 shadow-xl shadow-blue-200 flex items-center justify-center space-x-2"
            >
              <Save size={20} />
              <span>{t.saveProfile}</span>
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default ProfileSetup;

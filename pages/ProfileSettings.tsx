
import React from 'react';
import { Language, UserRole } from '../types';
import { TRANSLATIONS } from '../constants';
import { ArrowLeft, User, Phone, MapPin, Globe, LogOut, HelpCircle, ChevronRight, Shield } from 'lucide-react';

interface ProfileSettingsProps {
  lang: Language;
  role: UserRole;
  onBack: () => void;
  onLogout: () => void;
  onLangChange: () => void;
}

const ProfileSettings: React.FC<ProfileSettingsProps> = ({ lang, role, onBack, onLogout, onLangChange }) => {
  const t = TRANSLATIONS[lang];

  const MenuItem = ({ icon: Icon, label, onClick, danger = false }: any) => (
    <button 
      onClick={onClick}
      className="w-full flex items-center justify-between p-4 bg-white border border-slate-100 rounded-2xl hover:border-slate-200 hover:shadow-md transition-all active:scale-95 group"
    >
      <div className="flex items-center space-x-4">
        <div className={`p-2.5 rounded-xl ${danger ? 'bg-red-50 text-red-500' : 'bg-slate-50 text-slate-900 group-hover:bg-black group-hover:text-white transition-colors'}`}>
          <Icon size={20} />
        </div>
        <span className={`font-bold ${danger ? 'text-red-500' : 'text-slate-900'}`}>{label}</span>
      </div>
      <ChevronRight size={18} className="text-slate-300" />
    </button>
  );

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col animate-in slide-in-from-right duration-300">
      {/* Header */}
      <div className="bg-white px-4 py-4 flex items-center space-x-4 sticky top-0 z-50 border-b border-slate-100">
        <button onClick={onBack} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
          <ArrowLeft size={24} className="text-slate-900" />
        </button>
        <h1 className="text-xl font-black text-slate-900 tracking-tight">Profile & Settings</h1>
      </div>

      <div className="flex-1 p-4 space-y-8 pb-24 max-w-md mx-auto w-full">
        
        {/* Profile Card */}
        <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-100 flex flex-col items-center text-center">
          <div className="w-24 h-24 bg-slate-100 rounded-full mb-4 flex items-center justify-center border-4 border-white shadow-lg shadow-slate-100 relative">
            <User size={40} className="text-slate-400" />
            <div className="absolute bottom-0 right-0 bg-green-500 w-6 h-6 rounded-full border-4 border-white"></div>
          </div>
          <h2 className="text-xl font-black text-slate-900">Raja Kumar</h2>
          <p className="text-sm text-slate-500 font-medium mb-4">{role === 'WORKER' ? 'Mason • 10 Yrs Exp' : 'Job Provider'}</p>
          
          <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-slate-400 bg-slate-50 px-3 py-1.5 rounded-full">
            <MapPin size={12} />
            <span>Madurai, TN</span>
          </div>
        </div>

        {/* Menu */}
        <div className="space-y-3">
          <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 ml-2 mb-2">Account</h3>
          <MenuItem icon={User} label="Edit Profile" onClick={() => {}} />
          <MenuItem icon={Globe} label={`Language: ${lang === 'EN' ? 'English' : 'தமிழ்'}`} onClick={onLangChange} />
          <MenuItem icon={Shield} label="Privacy & Security" onClick={() => {}} />
        </div>

        <div className="space-y-3">
          <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 ml-2 mb-2">Support</h3>
          <MenuItem icon={HelpCircle} label="Help & Support" onClick={() => {}} />
          <MenuItem icon={LogOut} label="Logout" onClick={onLogout} danger />
        </div>

        <div className="text-center pt-8">
          <p className="text-[10px] font-black uppercase tracking-widest text-slate-300">Version 1.0.0</p>
        </div>

      </div>
    </div>
  );
};

export default ProfileSettings;

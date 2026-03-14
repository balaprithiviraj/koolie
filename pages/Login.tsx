
import React, { useState } from 'react';
import { Language, UserRole } from '../types';
import { TRANSLATIONS } from '../constants';
import { Briefcase, User as UserIcon, ArrowRight, ShieldCheck, HardHat } from 'lucide-react';

interface LoginProps {
  lang: Language;
  onLoginSuccess: (role: UserRole) => void;
}

const Login: React.FC<LoginProps> = ({ lang, onLoginSuccess }) => {
  const t = TRANSLATIONS[lang];
  const [step, setStep] = useState<'PHONE' | 'OTP' | 'ROLE'>('PHONE');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [role, setRole] = useState<UserRole>('WORKER');

  const handlePhoneSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.length >= 10) {
      setStep('OTP');
    }
  };

  const handleOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.length === 4) {
      setStep('ROLE');
    }
  };

  const handleRoleSelect = (selectedRole: UserRole) => {
    setRole(selectedRole);
    onLoginSuccess(selectedRole);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col p-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex-1 flex flex-col justify-center max-w-sm mx-auto w-full">
        
        {/* Header */}
        <div className="mb-10 text-center">
          <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-blue-200 rotate-3">
            <HardHat size={32} className="text-white" />
          </div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">{t.appName}</h1>
          <p className="text-slate-500 text-sm font-medium mt-1">{t.tagline}</p>
        </div>

        {step === 'PHONE' && (
          <form onSubmit={handlePhoneSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-slate-500 ml-1">
                {t.enterMobile}
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">+91</span>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                  className="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-xl text-lg font-bold tracking-widest focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all shadow-sm"
                  placeholder="98765 43210"
                  autoFocus
                />
              </div>
            </div>
            <button
              type="submit"
              disabled={phone.length < 10}
              className="w-full py-4 bg-black text-white rounded-xl font-bold text-lg hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-95 shadow-xl shadow-slate-200 flex items-center justify-center space-x-2"
            >
              <span>{t.getOtp}</span>
              <ArrowRight size={20} />
            </button>
          </form>
        )}

        {step === 'OTP' && (
          <form onSubmit={handleOtpSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-slate-500 ml-1">
                {t.verifyOtp}
              </label>
              <input
                type="text"
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 4))}
                className="w-full px-4 py-4 bg-white border border-slate-200 rounded-xl text-center text-2xl font-black tracking-[1em] focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all shadow-sm"
                placeholder="••••"
                autoFocus
              />
              <div className="text-right">
                <button type="button" onClick={() => setStep('PHONE')} className="text-xs font-bold text-blue-600 hover:text-blue-700">
                  {t.resend}
                </button>
              </div>
            </div>
            <button
              type="submit"
              disabled={otp.length < 4}
              className="w-full py-4 bg-black text-white rounded-xl font-bold text-lg hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-95 shadow-xl shadow-slate-200 flex items-center justify-center space-x-2"
            >
              <span>{t.verifyOtp}</span>
              <ShieldCheck size={20} />
            </button>
          </form>
        )}

        {step === 'ROLE' && (
          <div className="space-y-4">
            <label className="text-xs font-black uppercase tracking-widest text-slate-500 ml-1 block text-center mb-6">
              {t.selectRole}
            </label>
            
            <button
              onClick={() => handleRoleSelect('WORKER')}
              className="w-full p-6 bg-white border-2 border-slate-100 rounded-2xl flex items-center space-x-4 hover:border-blue-500 hover:shadow-xl hover:shadow-blue-100 transition-all group text-left"
            >
              <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center group-hover:bg-blue-600 transition-colors">
                <UserIcon size={28} className="text-blue-600 group-hover:text-white" />
              </div>
              <div>
                <h3 className="text-lg font-black text-slate-900">{t.workerRole}</h3>
                <p className="text-xs text-slate-500 font-medium mt-1">Find jobs, daily wages</p>
              </div>
            </button>

            <button
              onClick={() => handleRoleSelect('PROVIDER')}
              className="w-full p-6 bg-white border-2 border-slate-100 rounded-2xl flex items-center space-x-4 hover:border-black hover:shadow-xl hover:shadow-slate-200 transition-all group text-left"
            >
              <div className="w-14 h-14 bg-slate-100 rounded-full flex items-center justify-center group-hover:bg-black transition-colors">
                <Briefcase size={28} className="text-slate-900 group-hover:text-white" />
              </div>
              <div>
                <h3 className="text-lg font-black text-slate-900">{t.providerRole}</h3>
                <p className="text-xs text-slate-500 font-medium mt-1">Hire workers, post jobs</p>
              </div>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Login;

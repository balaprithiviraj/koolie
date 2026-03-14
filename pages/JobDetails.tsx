
import React from 'react';
import { Language, JobPost } from '../types';
import { TRANSLATIONS } from '../constants';
import { ArrowLeft, MapPin, Calendar, IndianRupee, Phone, User, Clock, ShieldCheck } from 'lucide-react';

interface JobDetailsProps {
  lang: Language;
  job: JobPost;
  onBack: () => void;
}

const JobDetails: React.FC<JobDetailsProps> = ({ lang, job, onBack }) => {
  const t = TRANSLATIONS[lang];

  return (
    <div className="min-h-screen bg-white flex flex-col animate-in slide-in-from-right duration-300">
      {/* Header */}
      <div className="bg-white px-4 py-4 flex items-center space-x-4 sticky top-0 z-50 border-b border-slate-100">
        <button onClick={onBack} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
          <ArrowLeft size={24} className="text-slate-900" />
        </button>
        <h1 className="text-xl font-black text-slate-900 tracking-tight">{t.jobDetails}</h1>
      </div>

      <div className="flex-1 overflow-y-auto pb-24">
        {/* Map Placeholder */}
        <div className="w-full h-48 bg-slate-100 flex items-center justify-center relative overflow-hidden">
          <MapPin size={48} className="text-slate-300" />
          <div className="absolute inset-0 bg-gradient-to-t from-white to-transparent opacity-50"></div>
        </div>

        <div className="px-5 -mt-6 relative z-10">
          <div className="bg-white rounded-[2rem] shadow-xl shadow-slate-200 border border-slate-100 p-6 space-y-6">
            
            {/* Title & Wage */}
            <div>
              <div className="flex justify-between items-start mb-2">
                <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-[10px] font-black uppercase tracking-widest">
                  {job.skillRequired}
                </span>
                <span className="text-xs text-slate-400 font-bold uppercase tracking-widest">{job.timestamp}</span>
              </div>
              <h2 className="text-2xl font-black text-slate-900 leading-tight mb-2">{job.title}</h2>
              <div className="flex items-center text-blue-600 font-black text-xl">
                <IndianRupee size={20} className="mr-1" />
                {job.wage} <span className="text-xs text-slate-400 font-bold ml-1 uppercase tracking-wider">/ Day</span>
              </div>
            </div>

            <hr className="border-slate-100" />

            {/* Key Details Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                <div className="flex items-center space-x-2 text-slate-400 mb-1">
                  <Calendar size={14} />
                  <span className="text-[10px] font-black uppercase tracking-widest">{t.durationDays}</span>
                </div>
                <p className="font-bold text-slate-900">{job.duration}</p>
              </div>
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                <div className="flex items-center space-x-2 text-slate-400 mb-1">
                  <User size={14} />
                  <span className="text-[10px] font-black uppercase tracking-widest">{t.workerCount}</span>
                </div>
                <p className="font-bold text-slate-900">{job.workerCount} Workers</p>
              </div>
            </div>

            {/* Location */}
            <div className="flex items-start space-x-3">
              <div className="bg-blue-50 p-2 rounded-full">
                <MapPin size={20} className="text-blue-600" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 text-sm uppercase tracking-wide">Location</h3>
                <p className="text-slate-500 text-sm font-medium mt-0.5">{job.location}</p>
              </div>
            </div>

            {/* Provider Info */}
            <div className="bg-black text-white p-4 rounded-2xl flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center">
                  <User size={20} className="text-white" />
                </div>
                <div>
                  <p className="text-[10px] text-white/60 font-black uppercase tracking-widest">{t.postedBy}</p>
                  <p className="font-bold text-white">{job.providerName}</p>
                </div>
              </div>
              <ShieldCheck size={20} className="text-green-400" />
            </div>

          </div>
        </div>
      </div>

      {/* Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-slate-100 max-w-md mx-auto flex items-center space-x-3">
        <button className="flex-1 py-4 bg-blue-600 text-white rounded-xl font-bold text-lg hover:bg-blue-700 transition-all active:scale-95 shadow-xl shadow-blue-200 flex items-center justify-center space-x-2">
          <Phone size={20} />
          <span>{t.call}</span>
        </button>
        <button className="flex-1 py-4 bg-black text-white rounded-xl font-bold text-lg hover:bg-slate-800 transition-all active:scale-95 shadow-xl shadow-slate-200 flex items-center justify-center space-x-2">
          <span>{t.applyNow}</span>
        </button>
      </div>
    </div>
  );
};

export default JobDetails;

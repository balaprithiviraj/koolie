
import React from 'react';
import { Language, ConstructionMaterial } from '../types';
import { TRANSLATIONS } from '../constants';
import { ArrowLeft, MapPin, Phone, ShieldCheck, Info, Truck, Star, Calendar, DollarSign } from 'lucide-react';

interface MaterialDetailsProps {
  lang: Language;
  material: ConstructionMaterial;
  onBack: () => void;
}

const MaterialDetails: React.FC<MaterialDetailsProps> = ({ lang, material, onBack }) => {
  const t = TRANSLATIONS[lang];

  return (
    <div className="min-h-screen bg-white flex flex-col animate-in slide-in-from-right duration-300">
      {/* Header */}
      <div className="bg-white px-4 py-4 flex items-center space-x-4 sticky top-0 z-50 border-b border-slate-100">
        <button onClick={onBack} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
          <ArrowLeft size={24} className="text-slate-900" />
        </button>
        <h1 className="text-xl font-black text-slate-900 tracking-tight">
          {lang === 'EN' ? 'Item Details' : 'பொருள் விவரங்கள்'}
        </h1>
      </div>

      <div className="flex-1 overflow-y-auto pb-24">
        {/* Image Placeholder */}
        <div className="w-full h-64 bg-slate-100 flex items-center justify-center relative overflow-hidden">
          <img 
            src={`https://picsum.photos/seed/${material.id}/800/600`} 
            alt={material.name} 
            className="w-full h-full object-cover"
          />
          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest text-slate-900 border border-white/20 shadow-sm">
            {material.category}
          </div>
        </div>

        <div className="px-5 -mt-6 relative z-10">
          <div className="bg-white rounded-[2rem] shadow-xl shadow-blue-100 border border-slate-100 p-6 space-y-6">
            
            {/* Title & Price */}
            <div>
              <div className="flex justify-between items-start mb-2">
                {material.isAvailable ? (
                  <span className="flex items-center text-[10px] text-green-600 font-black uppercase tracking-widest bg-green-50 px-2.5 py-1 rounded-full border border-green-100">
                    <ShieldCheck size={12} className="mr-1" /> Available Now
                  </span>
                ) : (
                  <span className="flex items-center text-[10px] text-red-600 font-black uppercase tracking-widest bg-red-50 px-2.5 py-1 rounded-full border border-red-100">
                    <ShieldCheck size={12} className="mr-1" /> Booked
                  </span>
                )}
                <div className="flex items-center text-orange-500">
                  <Star size={14} fill="currentColor" />
                  <span className="text-xs font-bold ml-1 text-slate-900">4.5</span>
                </div>
              </div>
              
              <h2 className="text-2xl font-black text-slate-900 leading-tight mb-1">
                {lang === 'EN' ? material.name : material.nameTa}
              </h2>
              {lang === 'TA' && <p className="text-sm text-slate-500 font-medium mb-2">{material.name}</p>}
              
              <div className="flex items-baseline text-blue-600 font-black text-3xl mt-4">
                <span className="text-lg mr-1">₹</span>
                {material.rentPrice || material.priceRange} 
                <span className="text-xs text-slate-400 font-bold ml-2 uppercase tracking-wider">
                  {material.rentPrice ? '/ Day' : 'Price Range'}
                </span>
              </div>
            </div>

            <hr className="border-slate-100" />

            {/* Specifications */}
            {material.specifications && (
              <div className="space-y-3">
                <h3 className="text-xs font-black uppercase tracking-widest text-slate-400">Specifications</h3>
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex items-start space-x-3">
                  <Info size={18} className="text-blue-600 mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-slate-700 font-medium leading-relaxed">
                    {material.specifications}
                  </p>
                </div>
              </div>
            )}

            {/* Shop Info */}
            <div className="space-y-3">
              <h3 className="text-xs font-black uppercase tracking-widest text-slate-400">Supplier Details</h3>
              <div className="bg-white border border-slate-200 p-4 rounded-2xl flex items-center justify-between">
                <div>
                  <p className="font-black text-slate-900 text-sm">{material.shopName}</p>
                  <div className="flex items-center text-xs text-slate-500 font-bold mt-1">
                    <MapPin size={12} className="mr-1 text-blue-600" />
                    {material.distance} km away
                  </div>
                </div>
                <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center text-blue-600">
                  <Truck size={20} />
                </div>
              </div>
            </div>

            {/* Delivery Info */}
            <div className="flex items-center space-x-3 text-xs font-medium text-slate-500 bg-blue-50/50 p-3 rounded-xl border border-blue-100">
              <ShieldCheck size={16} className="text-blue-600" />
              <span>Verified Supplier • Instant Booking Available</span>
            </div>

          </div>
        </div>
      </div>

      {/* Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-slate-100 max-w-md mx-auto flex items-center space-x-3">
        <button className="flex-1 py-4 bg-white border-2 border-slate-200 text-slate-900 rounded-xl font-bold text-lg hover:bg-slate-50 transition-all active:scale-95 flex items-center justify-center space-x-2">
          <Phone size={20} />
          <span>{t.call}</span>
        </button>
        <button className="flex-[2] py-4 bg-blue-600 text-white rounded-xl font-bold text-lg hover:bg-blue-700 transition-all active:scale-95 shadow-xl shadow-blue-200 flex items-center justify-center space-x-2">
          <Calendar size={20} />
          <span>{material.rentPrice ? 'Rent Now' : 'Buy Now'}</span>
        </button>
      </div>
    </div>
  );
};

export default MaterialDetails;


import React from 'react';

interface HeroProps {
  onShopNow: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onShopNow }) => {
  return (
    <div className="relative h-[80vh] w-full flex items-center justify-center overflow-hidden bg-slate-900 pt-16">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1605405748313-a416a1b84491?auto=format&fit=crop&q=80&w=1920" 
          className="w-full h-full object-cover opacity-60 scale-105"
          alt="Hero background"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent"></div>
      </div>
      
      <div className="relative z-10 text-center px-4 max-w-3xl">
        <span className="text-blue-400 font-semibold tracking-widest text-sm uppercase mb-4 block">Summer 2024</span>
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight leading-tight">
          Elevated Protection for Your Devices
        </h1>
        <p className="text-lg md:text-xl text-slate-300 mb-10 font-light leading-relaxed">
          The intersection of minimalist luxury and military-grade durability. 
          Crafted for those who demand excellence.
        </p>
        <button 
          onClick={onShopNow}
          className="bg-white text-slate-900 px-10 py-4 rounded-full font-semibold hover:bg-blue-600 hover:text-white transition-all duration-300 shadow-xl active:scale-95"
        >
          Shop the Collection
        </button>
      </div>
    </div>
  );
};

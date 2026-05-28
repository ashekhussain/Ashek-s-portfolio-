import React from 'react';

export const RibbonDivider = () => {
  return (
    <div className="relative w-[150vw] h-64 -ml-[25vw] my-32 overflow-hidden flex items-center justify-center -rotate-3 z-30">
      {/* Black 3D Vinyl Ribbon */}
      <div className="absolute inset-x-0 h-32 bg-dark shadow-[0_30px_60px_rgba(0,0,0,0.4)] border-y border-white/10 flex items-center overflow-hidden">
        {/* Subtle highlights to simulate vinyl texture */}
        <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/10 to-transparent pointer-events-none" />
        
        {/* Stickers Container */}
        <div className="w-full flex justify-around px-20">
          <div className="bg-primary px-6 py-2 rounded-full transform -rotate-6 shadow-[0_10px_20px_rgba(255,214,0,0.3)] border-2 border-dark z-10 transition-transform hover:scale-110">
            <span className="font-display font-extrabold text-dark uppercase tracking-tight text-sm sm:text-xl">Thumbnail Designer</span>
          </div>
          <div className="bg-primary px-6 py-2 rounded-full transform rotate-3 shadow-[0_10px_20px_rgba(255,214,0,0.3)] border-2 border-dark z-10 transition-transform hover:scale-110 mt-4 hidden sm:block">
            <span className="font-display font-extrabold text-dark uppercase tracking-tight text-sm sm:text-xl">YouTube</span>
          </div>
          <div className="bg-primary px-6 py-2 rounded-full transform -rotate-2 shadow-[0_10px_20px_rgba(255,214,0,0.3)] border-2 border-dark z-10 transition-transform hover:scale-110 -mt-4 hidden md:block">
            <span className="font-display font-extrabold text-dark uppercase tracking-tight text-sm sm:text-xl">Instagram</span>
          </div>
          <div className="bg-primary px-6 py-2 rounded-full transform rotate-6 shadow-[0_10px_20px_rgba(255,214,0,0.3)] border-2 border-dark z-10 transition-transform hover:scale-110">
            <span className="font-display font-extrabold text-dark uppercase tracking-tight text-sm sm:text-xl">Ads</span>
          </div>
        </div>
      </div>
    </div>
  );
};

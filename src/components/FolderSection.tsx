import { motion } from 'motion/react';
import React from 'react';

interface FolderSectionProps {
  number: string;
  title: string;
  children: React.ReactNode;
}

export const FolderSection = ({ number, title, children }: FolderSectionProps) => {
  return (
    <div className="relative w-full flex flex-col items-center py-20">
      {/* The Connection Logic */}
      <div className="flex flex-col items-center relative z-10 w-full mb-10">
        {/* Top Circular Brand Logo */}
        <div className="w-16 h-16 rounded-full bg-navy flex items-center justify-center shadow-[0_10px_30px_rgba(29,15,78,0.4)] z-20">
          <div className="w-8 h-8 rounded-full border-2 border-primary" />
        </div>
        
        {/* Wavy Translucent Gray Lines */}
        <div className="relative w-64 h-32 -mt-4 z-10">
          <svg className="w-full h-full" viewBox="0 0 256 128" fill="none" preserveAspectRatio="none">
            <path d="M128 0 C 128 64, 32 64, 32 128" stroke="rgba(0,0,0,0.1)" strokeWidth="2" fill="none" vectorEffect="non-scaling-stroke"/>
            <path d="M128 0 C 128 64, 64 64, 64 128" stroke="rgba(0,0,0,0.15)" strokeWidth="2" fill="none" vectorEffect="non-scaling-stroke"/>
            <path d="M128 0 C 128 64, 96 64, 96 128" stroke="rgba(0,0,0,0.1)" strokeWidth="2" fill="none" vectorEffect="non-scaling-stroke"/>
            <path d="M128 0 C 128 64, 128 64, 128 128" stroke="rgba(0,0,0,0.2)" strokeWidth="2" fill="none" vectorEffect="non-scaling-stroke"/>
            <path d="M128 0 C 128 64, 160 64, 160 128" stroke="rgba(0,0,0,0.1)" strokeWidth="2" fill="none" vectorEffect="non-scaling-stroke"/>
            <path d="M128 0 C 128 64, 192 64, 192 128" stroke="rgba(0,0,0,0.15)" strokeWidth="2" fill="none" vectorEffect="non-scaling-stroke"/>
            <path d="M128 0 C 128 64, 224 64, 224 128" stroke="rgba(0,0,0,0.1)" strokeWidth="2" fill="none" vectorEffect="non-scaling-stroke"/>
          </svg>
        </div>

        {/* 3D Folder Representation */}
        <div className="relative mt-[-20px] z-20 w-[90%] max-w-[800px] perspective-[1000px]">
          <motion.div 
            initial={{ rotateX: 20, y: 50, opacity: 0 }}
            whileInView={{ rotateX: 0, y: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full relative"
          >
            {/* Folder Back */}
            <div className="absolute inset-0 bg-navy/80 rounded-3xl -rotate-2 transform origin-bottom border border-white/10 shadow-2xl" />
            
            {/* Folder Cards (Mockups sticking out) */}
            <div className="absolute inset-0 flex justify-center gap-4 -translate-y-16 -rotate-1">
              <div className="w-1/4 h-full bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 shadow-xl" />
              <div className="w-1/3 h-full bg-dark/40 backdrop-blur-md rounded-2xl border border-white/10 shadow-lg translate-y-8" />
              <div className="w-1/4 h-full bg-primary/20 backdrop-blur-md rounded-2xl border border-primary/30 shadow-xl" />
            </div>

            {/* Folder Front */}
            <div className="relative w-full h-48 sm:h-64 bg-gradient-to-br from-[#8a2be2]/60 to-navy/80 backdrop-blur-2xl rounded-3xl border border-white/30 shadow-[0_30px_60px_rgba(29,15,78,0.5)] overflow-hidden">
               {/* 3D Glass Highlights */}
               <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/20 to-transparent pointer-events-none" />
               <div className="absolute -top-32 -right-32 w-64 h-64 bg-white/20 blur-3xl rounded-full pointer-events-none" />
            </div>

            {/* Sticker on Folder Front */}
            <div className="absolute bottom-6 left-6 sm:bottom-10 sm:left-10 flex flex-col transform -rotate-3 hover:rotate-0 transition-transform">
              <div className="bg-primary text-dark px-4 py-1 font-display font-black text-2xl sm:text-4xl shadow-xl uppercase leading-none rounded-t-sm border-2 border-dark">
                {number}
              </div>
              <div className="bg-dark text-primary px-4 py-2 font-display font-extrabold text-xl sm:text-3xl shadow-xl uppercase leading-none rounded-b-sm border-2 border-dark border-t-0">
                {title}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="w-full max-w-[1200px] z-30 relative px-4">
        {children}
      </div>
    </div>
  );
};

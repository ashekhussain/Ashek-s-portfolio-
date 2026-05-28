import { Play } from 'lucide-react';
import { motion } from 'motion/react';

const navItems = [
  'Social Creative',
  'Web Banner',
  'YouTube Thumbnail',
  'Reels Thumbnail',
  'ADS Creative',
  'Team Work',
];

export const TableOfContents = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="hidden xl:flex flex-col w-64 rounded-[40px] overflow-hidden sticky top-24 z-50 glass-dark shrink-0"
    >
      <div className="bg-primary pt-8 pb-6 px-6 relative overflow-hidden">
        <h2 className="text-dark font-display font-extrabold text-2xl uppercase tracking-tighter leading-none relative z-10">
          Table<br />Of<br />Content
        </h2>
        {/* Glow effect inside header */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/50 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      </div>
      
      <div className="p-4 flex flex-col gap-3">
        {navItems.map((item, idx) => (
          <button 
            key={item}
            className="group flex items-center justify-between w-full bg-white/5 hover:bg-white/10 border border-white/5 transition-colors p-3 pr-4 rounded-full"
          >
            <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(255,255,255,0.3)] group-hover:shadow-[0_0_20px_rgba(255,255,255,0.6)] transition-shadow">
              <Play className="w-4 h-4 text-dark translate-x-0.5 fill-dark" />
            </div>
            <span className="text-white font-sans text-sm font-medium ml-3 text-right">
              {item}
            </span>
          </button>
        ))}
      </div>
    </motion.div>
  );
};

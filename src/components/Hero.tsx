import { motion } from 'motion/react';
import { Layers, Zap, MapPin } from 'lucide-react';

export const Hero = () => {
  return (
    <section className="relative w-full min-h-screen flex flex-col items-center justify-center pt-24 pb-32 overflow-hidden">
      {/* Massive 2026 Watermark */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center pointer-events-none z-0">
        <h1 className="text-[30vw] font-display font-extrabold text-lavender/30 leading-none tracking-tighter select-none">
          2026
        </h1>
      </div>

      <div className="relative z-10 flex flex-col items-center">
        {/* Background Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.03)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none z-0 mix-blend-multiply" />

        {/* Header Text */}
        <div className="text-center mb-8 relative z-10">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-8xl font-display font-extrabold text-navy tracking-tighter leading-none"
          >
            Ashek Hussain
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl md:text-2xl font-sans font-light text-navy/70 mt-2 uppercase tracking-widest"
          >
            Creative Designer
          </motion.p>
        </div>

        {/* Hero Frame */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative w-[320px] md:w-[400px] h-[480px] md:h-[600px] rounded-[40px] md:rounded-[60px] bg-white/10 backdrop-blur-2xl shadow-[0_30px_60px_rgba(0,0,0,0.15)] border-t-[1.5px] border-l-[1.5px] border-white/80 border-r border-b border-white/10 flex items-center justify-center overflow-hidden z-10"
        >
          {/* Inner Content */}
          <div className="absolute inset-2 md:inset-3 rounded-[32px] md:rounded-[50px] overflow-hidden">
            <img 
              src="https://plain-apac-prod-public.komododecks.com/202605/28/Cm3cpvhAyJzAVJ4iANZF/image.webp" 
              alt="Ashek Hussain"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          
          {/* Floating Orbit Elements */}
          <div className="absolute top-[15%] -left-8 glass-dark px-4 py-2 rounded-full flex items-center gap-2 shadow-2xl animate-[bounce_4s_infinite]">
            <Layers className="w-4 h-4 text-primary" />
            <span className="text-white text-xs font-medium uppercase tracking-wider">Design</span>
          </div>
          
          <div className="absolute bottom-[20%] -right-10 glass-dark px-4 py-2 rounded-full flex items-center gap-2 shadow-2xl animate-[bounce_5s_infinite_0.5s]">
            <Zap className="w-4 h-4 text-primary" />
            <span className="text-white text-xs font-medium uppercase tracking-wider">Deliver</span>
          </div>

          <div className="absolute top-[60%] -left-6 glass-dark px-4 py-2 rounded-full flex items-center gap-2 shadow-2xl animate-[bounce_6s_infinite_1s]">
            <MapPin className="w-4 h-4 text-primary" />
            <span className="text-white text-xs font-medium uppercase tracking-wider">Location</span>
          </div>
        </motion.div>
      </div>

      {/* Marquee Ticker */}
      <div className="absolute bottom-0 w-full bg-primary/20 backdrop-blur-sm border-t border-y-primary/30 py-3 overflow-hidden flex whitespace-nowrap">
        <motion.div 
          animate={{ x: [0, -1000] }}
          transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
          className="flex font-display font-bold text-dark/80 text-xl tracking-widest uppercase"
        >
          {[...Array(10)].map((_, i) => (
            <span key={i} className="mx-4">ASHEK HUSSAIN • THUMBNAIL DESIGNER • YOUTUBE • INSTAGRAM • ADS •</span>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

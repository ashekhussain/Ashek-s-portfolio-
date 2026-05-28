import { Bookmark, Link } from 'lucide-react';
import { motion } from 'motion/react';

export const WebBanner = () => {
  const bannerImages = [
    "https://plain-apac-prod-public.komododecks.com/202605/28/Cg4dEgHIw91EOWNcJECp/image.png",
    "https://plain-apac-prod-public.komododecks.com/202605/28/YpcE5isiAfwIcv5DaPI3/image.jpg",
    "https://plain-apac-prod-public.komododecks.com/202605/28/NGbES8hZipDcUTcfbzTf/image.jpg"
  ];

  return (
    <div className="relative w-full min-h-screen my-32 overflow-hidden flex flex-col items-center">
      {/* Dark, vertically ribbed 3D metallic texture */}
      <div className="absolute inset-0 z-0 bg-dark ribbed-bg" />

      {/* Floating Glass Header */}
      <motion.div 
        initial={{ y: -50, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        className="relative z-20 mt-20 mb-16 glass-dark rounded-[40px] px-8 py-6 w-[90%] max-w-[800px] flex flex-col items-center border border-white/20 shadow-[0_40px_80px_rgba(0,0,0,0.6)]"
      >
        <h2 className="text-white font-display font-black text-5xl md:text-6xl uppercase tracking-tight text-center">
          Web Banner
        </h2>
        <p className="text-white/60 font-sans mt-4 max-w-md text-center">
          High-performance digital banner concepts designed for modern saas marketing and conversion optimization.
        </p>
      </motion.div>

      {/* Hardware Mockup */}
      <div className="relative z-10 w-full max-w-[1000px] px-4 flex justify-center mb-24">
        {/* Simple CSS MacBook Mockup */}
        <div className="w-full max-w-[800px] perspective-[1500px]">
          <motion.div 
            initial={{ rotateX: 20, y: 100, opacity: 0 }}
            whileInView={{ rotateX: 0, y: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="w-full relative shadow-[0_50px_100px_rgba(0,0,0,0.8)]"
          >
            {/* Screen */}
            <div className="w-full aspect-[16/10] bg-dark rounded-t-3xl border-[8px] border-black overflow-hidden relative relative z-10">
               {/* UI Dashboard Image inside screen */}
               <img 
                 src="https://plain-apac-prod-public.komododecks.com/202605/28/O5q9dIQ80ICnwJbJw243/image.jpg" 
                 alt="UI Dashboard" 
                 className="w-full h-full object-cover"
                 referrerPolicy="no-referrer"
               />
               <div className="absolute inset-0 bg-red-900/20 mix-blend-color" />
               <div className="absolute inset-0 bg-gradient-to-b from-white/10 to-transparent pointer-events-none" />
            </div>
            {/* Base (Bottom of laptop) */}
            <div className="w-[110%] h-6 bg-gradient-to-b from-gray-300 to-gray-500 rounded-b-[40px] -ml-[5%] relative z-0 flex justify-center">
               {/* Indent for opening */}
               <div className="w-32 h-2 bg-gray-400 rounded-b-md absolute top-0" />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Grid: Masonry Web Banners */}
      <div className="relative z-10 w-full max-w-[1200px] px-2 md:px-4">
        <div className="columns-3 md:columns-3 lg:columns-4 gap-2 md:gap-4 space-y-2 md:space-y-4 w-full">
          {[...Array(12)].map((_, i) => {
            // Mix aspects for masonry
            const aspect = i % 3 === 0 ? 'aspect-square' : i % 2 === 0 ? 'aspect-[4/3]' : 'aspect-video';
            const itemSrc = bannerImages[i % bannerImages.length];
            return (
              <div key={i} className={`w-full ${aspect} bg-black rounded-[10px] md:rounded-2xl overflow-hidden shadow-2xl border border-white/10 group cursor-pointer inline-block`}>
                <div className="w-full h-full relative">
                  <img 
                    src={itemSrc} 
                    alt="Web Banner Thumbnail" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-dark/40 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-white font-sans text-[8px] md:text-xs uppercase tracking-widest border border-white/20 px-2 py-0.5 md:px-3 md:py-1 rounded-full backdrop-blur-md">
                      View full
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

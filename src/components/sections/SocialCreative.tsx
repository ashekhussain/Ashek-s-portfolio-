export const SocialCreative = () => {
  const tags = [
    'Educational', 'Interactive', 'Promotional', 'Engaging', 
    'Awareness', 'Conversion', 'Storytelling', 'Viral'
  ];

  const creativeImages = [
    "https://plain-apac-prod-public.komododecks.com/202605/28/jmx4kkGAwoAm5vLelH9R/image.jpg",
    "https://plain-apac-prod-public.komododecks.com/202605/28/bxpA2IPJmk2WYl31kEDT/image.jpg",
    "https://plain-apac-prod-public.komododecks.com/202605/28/CZJzaAQybwlXtl21wVGc/image.jpg",
    "https://plain-apac-prod-public.komododecks.com/202605/28/8DzkELy6T4XKVat9xFLb/image.jpg",
    "https://plain-apac-prod-public.komododecks.com/202605/28/Cm3cpvhAyJzAVJ4iANZF/image.webp",
    "https://plain-apac-prod-public.komododecks.com/202605/28/abvOjW1MU3RPPZeXaNt6/image.jpg",
    "https://plain-apac-prod-public.komododecks.com/202605/28/AWHtTv0PpZ8Ad7FTeOq8/image.jpg",
    "https://plain-apac-prod-public.komododecks.com/202605/28/j8618nq89YgvuiRH11hd/image.jpg",
  ];

  return (
    <div className="flex flex-col items-center w-full mt-10">
      {/* Tag Cloud Web */}
      <div className="relative w-[300px] h-[300px] md:w-[500px] md:h-[500px] flex items-center justify-center mb-20 z-10">
        <div className="w-16 h-16 md:w-24 md:h-24 rounded-full bg-dark flex items-center justify-center border-4 border-primary z-20 shadow-2xl">
          <span className="text-primary font-display font-bold">CORE</span>
        </div>
        
        {tags.map((tag, i) => {
          const angle = (i * 360) / tags.length;
          const radius = typeof window !== 'undefined' && window.innerWidth < 768 ? 120 : 200;
          const rad = (angle * Math.PI) / 180;
          const x = Math.cos(rad) * radius;
          const y = Math.sin(rad) * radius;
          
          return (
            <div key={tag} className="absolute inset-0 z-10 pointer-events-none">
              {/* Connecting Line */}
              <svg className="absolute inset-0 w-full h-full">
                <line 
                  x1="50%" y1="50%" 
                  x2={`calc(50% + ${x}px)`} y2={`calc(50% + ${y}px)`} 
                  stroke="rgba(0,0,0,0.1)" strokeWidth="2" 
                />
              </svg>
              {/* Tag Pill */}
              <div 
                className="absolute pointer-events-auto flex items-center justify-center"
                style={{ 
                  transform: `translate(calc(${x}px - 50%), calc(${y}px - 50%))`,
                  top: '50%', left: '50%'
                }}
              >
                <div className="bg-navy text-white px-4 py-1.5 rounded-full text-xs font-sans font-medium uppercase tracking-wider whitespace-nowrap shadow-lg border border-white/10 hover:scale-110 transition-transform">
                  {tag}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Symmetrical Grid */}
      <div className="grid grid-cols-3 gap-2 md:gap-6 w-full">
        {creativeImages.map((imgSrc, index) => (
          <div key={index} className="aspect-square bg-dark rounded-[10px] sm:rounded-[20px] md:rounded-[30px] overflow-hidden group relative shadow-2xl border border-white/10 p-1 md:p-2">
            <div className="w-full h-full rounded-[6px] sm:rounded-[14px] md:rounded-[22px] bg-gradient-to-br from-navy to-dark overflow-hidden relative">
               <img 
                 src={imgSrc} 
                 alt={`Creative Card ${index + 1}`} 
                 className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700"
                 referrerPolicy="no-referrer"
               />
               <div className="absolute inset-x-0 bottom-0 p-2 md:p-6 bg-gradient-to-t from-dark to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                 <h3 className="text-white font-display font-bold text-[8px] sm:text-sm md:text-xl uppercase leading-tight">Campaign {index + 1}</h3>
                 <p className="text-white/60 font-sans text-[6px] sm:text-[10px] md:text-sm">High-Contrast Design</p>
               </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

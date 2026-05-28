import React from 'react';

export const MetaAds = () => {
  const adImages = [
    "https://plain-apac-prod-public.komododecks.com/202605/28/9iMNAiCzWM8awBmx1wqW/image.png",
    "https://plain-apac-prod-public.komododecks.com/202605/28/gOkkN4HwtrRyvR8Y4AF4/image.jpg",
    "https://plain-apac-prod-public.komododecks.com/202605/28/xkoMRGHsmfUmcZEWTqDn/image.jpg",
    "https://plain-apac-prod-public.komododecks.com/202605/28/oNGaEkE0aY8RQEnb1j9s/image.jpg"
  ];

  return (
    <div className="flex flex-col items-center w-full mt-10">
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-12 w-full">
        {adImages.map((imgUrl, idx) => (
          <div key={idx} className="flex flex-nowrap gap-2 md:gap-4 items-center justify-center p-4 md:p-8 glass-dark rounded-[20px] md:rounded-[40px] relative overflow-hidden group">
            <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            {/* 1:1 Square */}
            <div className="w-[28%] md:w-[150px] aspect-square rounded-[10px] md:rounded-2xl bg-dark/80 border border-white/20 shadow-2xl overflow-hidden z-10 shrink-0 relative">
               <img src={imgUrl} alt="Ad Square" referrerPolicy="no-referrer" className="w-full h-full object-cover absolute inset-0" />
            </div>
            {/* 4:5 Portrait */}
            <div className="w-[30%] md:w-[160px] aspect-[4/5] rounded-[10px] md:rounded-2xl bg-dark/80 border border-white/20 shadow-[0_30px_60px_rgba(0,0,0,0.4)] overflow-hidden z-20 -ml-2 sm:-ml-4 xl:-ml-6 -rotate-2 xl:-rotate-3 shrink-0 relative">
               <img src={imgUrl} alt="Ad Portrait" referrerPolicy="no-referrer" className="w-full h-full object-cover absolute inset-0" />
            </div>
            {/* 9:16 Vertical */}
            <div className="w-[34%] md:w-[180px] aspect-[9/16] rounded-[10px] md:rounded-2xl bg-dark/80 border border-white/20 shadow-[0_40px_80px_rgba(0,0,0,0.5)] overflow-hidden z-30 -ml-2 sm:-ml-4 xl:-ml-8 rotate-1 xl:rotate-2 shrink-0 relative">
               <img src={imgUrl} alt="Ad Vertical" referrerPolicy="no-referrer" className="w-full h-full object-cover absolute inset-0" />
            </div>
          </div>
        ))}
      </div>
      
      <p className="mt-8 text-dark/50 font-sans text-sm uppercase tracking-widest text-center max-w-lg">
        Each design is structured for multiple ratios, scalability, and performance across platforms.
      </p>
    </div>
  );
};

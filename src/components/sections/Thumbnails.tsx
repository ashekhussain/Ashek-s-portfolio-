import { Play } from 'lucide-react';

export const Thumbnails = () => {
  const thumbImages = [
    "https://plain-apac-prod-public.komododecks.com/202605/28/aMQdCJQgMwVlL2gzCoH7/image.png",
    "https://plain-apac-prod-public.komododecks.com/202605/28/T6TKuTa0Y9C9252swtc7/image.jpg",
    "https://plain-apac-prod-public.komododecks.com/202605/28/26Wbi4dVLXaTiSaE6m6e/image.jpg",
    "https://plain-apac-prod-public.komododecks.com/202605/28/X2IwCUEUXvRIMxXs5Anh/image.jpg",
    "https://plain-apac-prod-public.komododecks.com/202605/28/f3BY0Of9wCrOjULNs1SZ/image.jpg",
    "https://plain-apac-prod-public.komododecks.com/202605/28/DixwD1hAbN76OH5hBF2n/image.jpg",
    "https://plain-apac-prod-public.komododecks.com/202605/28/EGT2TrtFo7ps5O2tTynK/image.jpg",
    "https://plain-apac-prod-public.komododecks.com/202605/28/pA6zz4K4KuiWYgUy5CjY/image.jpg",
    "https://plain-apac-prod-public.komododecks.com/202605/28/nMVz1FteZMm1coKCda8N/image.jpg",
    "https://plain-apac-prod-public.komododecks.com/202605/28/ZAjNX19nmCFALrkZfcC8/image.jpg",
    "https://plain-apac-prod-public.komododecks.com/202605/28/feidehO82ta8Qso35awC/image.jpg"
  ];

  return (
    <div className="grid grid-cols-2 gap-2 md:gap-8 w-full mt-10 px-2 md:px-4">
      {thumbImages.map((imgUrl, index) => (
        <div key={index} className="group relative aspect-video bg-dark rounded-[10px] md:rounded-[30px] overflow-hidden shadow-[0_30px_60px_rgba(0,0,0,0.3)] border border-white/10 cursor-pointer">
          <div className="w-full h-full relative z-0">
            <img 
               src={imgUrl} 
               alt={`Thumbnail ${index + 1}`} 
               className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90"
               referrerPolicy="no-referrer"
             />
             {/* Thumbnail Gradient Overlay */}
             <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/20 to-transparent opacity-60 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
          
          <div className="absolute inset-0 z-10 flex flex-col justify-end p-2 md:p-8">
            <h3 className="text-white font-display font-black text-[10px] sm:text-sm md:text-2xl uppercase leading-tight drop-shadow-xl transform translate-y-2 md:translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
              Transform Your Workflow in 2026
            </h3>
            
            {/* Play Button overlay that appears on hover */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 md:w-16 md:h-16 rounded-full bg-primary/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 scale-50 group-hover:scale-100 shadow-[0_0_30px_rgba(255,214,0,0.5)]">
              <Play className="w-3 h-3 md:w-6 md:h-6 text-dark fill-dark translate-x-0.5" />
            </div>
          </div>
          
          {/* Badge */}
          <div className="absolute top-2 left-2 md:top-6 md:left-6 bg-dark/80 backdrop-blur-md px-1 py-0.5 md:px-3 md:py-1 rounded-sm md:rounded-md border border-white/10 z-20">
            <span className="text-primary font-mono text-[8px] md:text-xs font-bold">12:45</span>
          </div>
        </div>
      ))}
    </div>
  );
};

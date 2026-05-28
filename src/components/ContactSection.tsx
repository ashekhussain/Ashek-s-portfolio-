import { Mail, Instagram } from 'lucide-react';
import { motion } from 'motion/react';

export const ContactSection = () => {
  return (
    <div className="w-full relative z-20 py-24 px-4 flex flex-col items-center justify-center -mt-16">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="w-full max-w-[600px] glass p-10 md:p-16 rounded-[40px] flex flex-col items-center text-center shadow-2xl border border-white/40"
      >
        <div className="w-20 h-20 bg-dark rounded-full mb-6 flex items-center justify-center border-4 border-primary shadow-[0_10px_20px_rgba(0,0,0,0.1)]">
          <Mail className="w-8 h-8 text-white" />
        </div>
        
        <h2 className="font-display font-extrabold text-4xl text-navy uppercase leading-tight mb-2">Let's Connect</h2>
        <p className="font-sans font-light text-navy/70 mb-10 text-lg">Ready to elevate your visual identity?</p>
        
        <div className="w-full flex flex-col gap-4">
          <a 
            href="mailto:ashekhussain8@gmail.com" 
            className="w-full py-4 bg-navy text-white rounded-full font-sans font-medium hover:bg-dark transition-colors border border-navy/20 shadow-lg flex items-center justify-center gap-3"
          >
            <Mail className="w-5 h-5 text-primary" />
            ashekhussain8@gmail.com
          </a>
          
          <a 
            href="https://www.instagram.com/ashek_editz?igsh=aHFnY210MTl5NnV3" 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-full py-4 bg-white text-navy rounded-full font-sans font-medium hover:bg-primary transition-colors border border-navy/10 shadow-md flex items-center justify-center gap-3 group"
          >
            <Instagram className="w-5 h-5 text-navy opacity-70 group-hover:opacity-100 transition-opacity" />
            @ashek_editz
          </a>
        </div>
      </motion.div>
    </div>
  );
};

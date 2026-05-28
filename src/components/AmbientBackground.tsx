import { memo } from 'react';

export const AmbientBackground = memo(() => {
  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none">
      {/* Massive soft blurred ambient background glowing orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-lavender/40 blur-[120px] mix-blend-multiply opacity-70" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-paleblue/50 blur-[130px] mix-blend-multiply opacity-80" />
      <div className="absolute top-[30%] left-[30%] w-[40vw] h-[40vw] rounded-full bg-primary/10 blur-[100px] mix-blend-screen opacity-50" />
    </div>
  );
});

AmbientBackground.displayName = 'AmbientBackground';

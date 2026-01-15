import { ReactNode } from 'react';

interface HUDFrameProps {
  children: ReactNode;
}

const HUDFrame = ({ children }: HUDFrameProps) => {
  return (
    <div className="relative w-full h-full scanlines">
      {/* Corner decorations */}
      <div className="absolute top-2 left-2 w-8 h-8 md:w-12 md:h-12 border-l-2 border-t-2 border-primary/40" 
           style={{ filter: 'drop-shadow(0 0 4px hsl(190 100% 50% / 0.5))' }} />
      <div className="absolute top-2 right-2 w-8 h-8 md:w-12 md:h-12 border-r-2 border-t-2 border-primary/40"
           style={{ filter: 'drop-shadow(0 0 4px hsl(190 100% 50% / 0.5))' }} />
      <div className="absolute bottom-2 left-2 w-8 h-8 md:w-12 md:h-12 border-l-2 border-b-2 border-primary/40"
           style={{ filter: 'drop-shadow(0 0 4px hsl(190 100% 50% / 0.5))' }} />
      <div className="absolute bottom-2 right-2 w-8 h-8 md:w-12 md:h-12 border-r-2 border-b-2 border-primary/40"
           style={{ filter: 'drop-shadow(0 0 4px hsl(190 100% 50% / 0.5))' }} />
      
      {/* Top border accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/3 h-0.5 bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
      
      {/* Bottom border accent */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/3 h-0.5 bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
      
      {/* Content */}
      <div className="relative z-10 w-full h-full p-4 md:p-6">
        {children}
      </div>
    </div>
  );
};

export default HUDFrame;

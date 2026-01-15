import { ChevronLeft, ChevronRight } from 'lucide-react';

interface TurnSignalsProps {
  left: boolean;
  right: boolean;
}

const TurnSignals = ({ left, right }: TurnSignalsProps) => {
  return (
    <div className="flex items-center justify-center gap-8 md:gap-16">
      <div className={`transition-all duration-150 ${left ? 'animate-blink' : 'opacity-20'}`}>
        <ChevronLeft 
          className={`w-8 h-8 md:w-12 md:h-12 ${left ? 'text-success' : 'text-primary/30'}`}
          strokeWidth={3}
          style={{ 
            filter: left ? 'drop-shadow(0 0 10px hsl(140 70% 45% / 0.8))' : 'none'
          }}
        />
      </div>
      
      <div className={`transition-all duration-150 ${right ? 'animate-blink' : 'opacity-20'}`}>
        <ChevronRight 
          className={`w-8 h-8 md:w-12 md:h-12 ${right ? 'text-success' : 'text-primary/30'}`}
          strokeWidth={3}
          style={{ 
            filter: right ? 'drop-shadow(0 0 10px hsl(140 70% 45% / 0.8))' : 'none'
          }}
        />
      </div>
    </div>
  );
};

export default TurnSignals;

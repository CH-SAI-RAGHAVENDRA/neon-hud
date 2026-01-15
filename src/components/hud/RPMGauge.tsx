import { useEffect, useState } from 'react';

interface RPMGaugeProps {
  rpm: number;
  maxRPM?: number;
  redline?: number;
}

const RPMGauge = ({ rpm, maxRPM = 8000, redline = 6500 }: RPMGaugeProps) => {
  const [displayRPM, setDisplayRPM] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setDisplayRPM(prev => {
        const diff = rpm - prev;
        if (Math.abs(diff) < 10) return rpm;
        return prev + diff * 0.15;
      });
    }, 16);
    return () => clearInterval(interval);
  }, [rpm]);

  const segments = 20;
  const activeSegments = Math.floor((displayRPM / maxRPM) * segments);
  const redlineStart = Math.floor((redline / maxRPM) * segments);

  return (
    <div className="hud-panel p-3 md:p-4 rounded">
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <span className="neon-text text-xs font-mono">RPM</span>
          <span className="neon-text-bright text-lg md:text-xl font-bold font-hud">
            {Math.round(displayRPM)}
          </span>
        </div>
        
        <div className="flex gap-0.5 md:gap-1 h-6 md:h-8">
          {[...Array(segments)].map((_, i) => {
            const isActive = i < activeSegments;
            const isRedzone = i >= redlineStart;
            
            return (
              <div
                key={i}
                className={`
                  flex-1 rounded-sm transition-all duration-75
                  ${isActive 
                    ? isRedzone 
                      ? 'indicator-danger' 
                      : 'indicator-active'
                    : isRedzone
                      ? 'bg-destructive/20'
                      : 'bg-primary/10'
                  }
                `}
              />
            );
          })}
        </div>
        
        <div className="flex justify-between text-[8px] md:text-[10px] font-mono opacity-50">
          <span>0</span>
          <span>4K</span>
          <span className="text-destructive">8K</span>
        </div>
      </div>
    </div>
  );
};

export default RPMGauge;

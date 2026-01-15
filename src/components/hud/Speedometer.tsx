import { useEffect, useState } from 'react';

interface SpeedometerProps {
  speed: number;
  maxSpeed?: number;
}

const Speedometer = ({ speed, maxSpeed = 240 }: SpeedometerProps) => {
  const [displaySpeed, setDisplaySpeed] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setDisplaySpeed(prev => {
        const diff = speed - prev;
        if (Math.abs(diff) < 1) return speed;
        return prev + diff * 0.1;
      });
    }, 16);
    return () => clearInterval(interval);
  }, [speed]);

  const percentage = (displaySpeed / maxSpeed) * 100;
  const strokeDasharray = 251.2; // circumference of circle with r=40
  const strokeDashoffset = strokeDasharray - (strokeDasharray * percentage * 0.75) / 100;
  const rotation = -135 + (percentage * 270) / 100;

  return (
    <div className="relative flex flex-col items-center justify-center">
      <svg 
        viewBox="0 0 100 100" 
        className="w-full h-full max-w-[200px] max-h-[200px] md:max-w-[280px] md:max-h-[280px]"
      >
        {/* Background arc */}
        <circle
          cx="50"
          cy="50"
          r="40"
          fill="none"
          strokeWidth="4"
          className="gauge-ring"
          strokeDasharray={strokeDasharray}
          strokeDashoffset={strokeDasharray * 0.25}
          transform="rotate(-135 50 50)"
          strokeLinecap="round"
        />
        
        {/* Progress arc */}
        <circle
          cx="50"
          cy="50"
          r="40"
          fill="none"
          strokeWidth="4"
          className="gauge-fill"
          strokeDasharray={strokeDasharray}
          strokeDashoffset={strokeDashoffset}
          transform="rotate(-135 50 50)"
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 0.1s ease-out' }}
        />
        
        {/* Tick marks */}
        {[...Array(13)].map((_, i) => {
          const angle = -135 + i * (270 / 12);
          const isMajor = i % 2 === 0;
          return (
            <line
              key={i}
              x1="50"
              y1={isMajor ? "14" : "16"}
              x2="50"
              y2="20"
              className="stroke-primary/40"
              strokeWidth={isMajor ? "1.5" : "0.5"}
              transform={`rotate(${angle} 50 50)`}
            />
          );
        })}
        
        {/* Speed labels */}
        {[0, 60, 120, 180, 240].map((label, i) => {
          const angle = (-135 + i * (270 / 4)) * (Math.PI / 180);
          const x = 50 + 30 * Math.cos(angle);
          const y = 50 + 30 * Math.sin(angle);
          return (
            <text
              key={label}
              x={x}
              y={y}
              className="fill-foreground/60 text-[5px] font-mono"
              textAnchor="middle"
              dominantBaseline="middle"
            >
              {label}
            </text>
          );
        })}
        
        {/* Needle */}
        <g transform={`rotate(${rotation} 50 50)`} style={{ transition: 'transform 0.1s ease-out' }}>
          <line
            x1="50"
            y1="50"
            x2="50"
            y2="18"
            className="stroke-primary"
            strokeWidth="2"
            strokeLinecap="round"
            style={{ filter: 'drop-shadow(0 0 6px hsl(190 100% 50% / 0.8))' }}
          />
          <circle
            cx="50"
            cy="50"
            r="4"
            className="fill-primary"
            style={{ filter: 'drop-shadow(0 0 8px hsl(190 100% 50% / 1))' }}
          />
        </g>
      </svg>
      
      {/* Digital readout */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pt-8 md:pt-12">
        <span className="neon-text-bright text-3xl md:text-5xl font-bold font-hud tracking-wider">
          {Math.round(displaySpeed)}
        </span>
        <span className="neon-text text-xs md:text-sm font-mono mt-1 opacity-70">KM/H</span>
      </div>
    </div>
  );
};

export default Speedometer;

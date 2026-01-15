import { Fuel, BatteryCharging } from 'lucide-react';

interface FuelGaugeProps {
  level: number; // 0-100
  isElectric?: boolean;
}

const FuelGauge = ({ level, isElectric = false }: FuelGaugeProps) => {
  const isLow = level < 20;
  const Icon = isElectric ? BatteryCharging : Fuel;

  return (
    <div className="hud-panel p-3 md:p-4 rounded">
      <div className="flex items-center gap-2 md:gap-3">
        <Icon 
          className={`w-4 h-4 md:w-5 md:h-5 ${isLow ? 'text-warning animate-blink' : 'text-primary'}`}
          style={{ filter: `drop-shadow(0 0 4px ${isLow ? 'hsl(45 100% 50% / 0.8)' : 'hsl(190 100% 50% / 0.8)'})` }}
        />
        
        <div className="flex-1">
          <div className="h-2 md:h-3 bg-primary/10 rounded-full overflow-hidden hud-border">
            <div 
              className={`h-full transition-all duration-500 rounded-full ${
                isLow ? 'bg-warning' : 'bg-primary'
              }`}
              style={{ 
                width: `${level}%`,
                boxShadow: isLow 
                  ? '0 0 10px hsl(45 100% 50% / 0.6)' 
                  : '0 0 10px hsl(190 100% 50% / 0.6)'
              }}
            />
          </div>
        </div>
        
        <span className={`neon-text text-sm md:text-base font-mono font-bold min-w-[3ch] text-right ${
          isLow ? 'text-warning' : ''
        }`}>
          {level}%
        </span>
      </div>
    </div>
  );
};

export default FuelGauge;

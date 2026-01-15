import { 
  AlertTriangle, 
  Lightbulb, 
  ThermometerSun,
  CircleAlert,
  Gauge
} from 'lucide-react';

interface WarningIndicatorsProps {
  engineWarning?: boolean;
  highBeam?: boolean;
  overheat?: boolean;
  tirePressure?: boolean;
  oilPressure?: boolean;
}

const WarningIndicators = ({ 
  engineWarning = false, 
  highBeam = false, 
  overheat = false,
  tirePressure = false,
  oilPressure = false
}: WarningIndicatorsProps) => {
  const indicators = [
    { icon: AlertTriangle, active: engineWarning, color: 'warning', label: 'Engine' },
    { icon: Lightbulb, active: highBeam, color: 'primary', label: 'High Beam' },
    { icon: ThermometerSun, active: overheat, color: 'destructive', label: 'Temp' },
    { icon: CircleAlert, active: tirePressure, color: 'warning', label: 'Tire' },
    { icon: Gauge, active: oilPressure, color: 'destructive', label: 'Oil' },
  ];

  return (
    <div className="flex items-center justify-center gap-3 md:gap-6">
      {indicators.map(({ icon: Icon, active, color, label }) => (
        <div 
          key={label}
          className={`flex flex-col items-center gap-1 transition-all duration-200 ${
            active ? '' : 'opacity-20'
          }`}
        >
          <Icon 
            className={`w-4 h-4 md:w-5 md:h-5 ${
              active 
                ? color === 'primary' 
                  ? 'text-primary' 
                  : color === 'warning'
                    ? 'text-warning animate-pulse'
                    : 'text-destructive animate-pulse'
                : 'text-muted-foreground'
            }`}
            style={{ 
              filter: active 
                ? `drop-shadow(0 0 6px ${
                    color === 'primary' 
                      ? 'hsl(190 100% 50% / 0.8)' 
                      : color === 'warning'
                        ? 'hsl(45 100% 50% / 0.8)'
                        : 'hsl(0 85% 55% / 0.8)'
                  })` 
                : 'none'
            }}
          />
          <span className="text-[8px] md:text-[10px] font-mono opacity-60">{label}</span>
        </div>
      ))}
    </div>
  );
};

export default WarningIndicators;

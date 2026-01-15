import { Thermometer, Clock, Navigation } from 'lucide-react';

interface InfoDisplayProps {
  temperature: number;
  time: string;
  distance: number;
}

const InfoDisplay = ({ temperature, time, distance }: InfoDisplayProps) => {
  return (
    <div className="hud-panel p-2 md:p-3 rounded">
      <div className="flex flex-col gap-2 md:gap-3">
        {/* Time */}
        <div className="flex items-center gap-2">
          <Clock className="w-3 h-3 md:w-4 md:h-4 text-primary" />
          <span className="neon-text-bright text-base md:text-lg font-mono font-bold">
            {time}
          </span>
        </div>
        
        {/* Temperature */}
        <div className="flex items-center gap-2">
          <Thermometer className="w-3 h-3 md:w-4 md:h-4 text-primary" />
          <span className="neon-text text-sm md:text-base font-mono">
            {temperature}°C
          </span>
        </div>
        
        {/* Trip Distance */}
        <div className="flex items-center gap-2">
          <Navigation className="w-3 h-3 md:w-4 md:h-4 text-primary" />
          <span className="neon-text text-sm md:text-base font-mono">
            {distance.toFixed(1)} km
          </span>
        </div>
      </div>
    </div>
  );
};

export default InfoDisplay;

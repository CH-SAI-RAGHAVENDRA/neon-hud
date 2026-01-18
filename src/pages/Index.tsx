import { useState, useEffect } from 'react';
import Speedometer from '@/components/hud/Speedometer';
import RPMGauge from '@/components/hud/RPMGauge';
import FuelGauge from '@/components/hud/FuelGauge';
import TurnSignals from '@/components/hud/TurnSignals';
import Compass from '@/components/hud/Compass';
import InfoDisplay from '@/components/hud/InfoDisplay';
import WarningIndicators from '@/components/hud/WarningIndicators';
import GearIndicator from '@/components/hud/GearIndicator';
import HUDFrame from '@/components/hud/HUDFrame';
import { Eye, EyeOff } from 'lucide-react';
import CameraBackground from '@/components/cameraBackground';


const Index = () => {
  // Simulated vehicle data
  const [speed, setSpeed] = useState(0);
  const [rpm, setRPM] = useState(800);
  const [fuel, setFuel] = useState(72);
  const [heading, setHeading] = useState(45);
  const [leftSignal, setLeftSignal] = useState(false);
  const [rightSignal, setRightSignal] = useState(false);
  const [gear, setGear] = useState<'P' | 'R' | 'N' | 'D'>('D');
  const [distance, setDistance] = useState(156.8);
  const [time, setTime] = useState('');
  const [highBeam, setHighBeam] = useState(false);
  const [driveMode, setDriveMode] = useState(false);

  // Update time
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Simulate driving data
  useEffect(() => {
    const interval = setInterval(() => {
      setSpeed(prev => {
        const change = (Math.random() - 0.4) * 8;
        return Math.max(0, Math.min(180, prev + change));
      });

      setRPM(prev => {
        const change = (Math.random() - 0.4) * 400;
        return Math.max(800, Math.min(7000, prev + change));
      });

      setHeading(prev => {
        const change = (Math.random() - 0.5) * 5;
        return (prev + change + 360) % 360;
      });

      setDistance(prev => prev + 0.01);
    }, 200);

    return () => clearInterval(interval);
  }, []);

  // Toggle turn signals demo
  useEffect(() => {
    const interval = setInterval(() => {
      const random = Math.random();
      if (random < 0.1) {
        setLeftSignal(true);
        setRightSignal(false);
        setTimeout(() => setLeftSignal(false), 3000);
      } else if (random > 0.9) {
        setRightSignal(true);
        setLeftSignal(false);
        setTimeout(() => setRightSignal(false), 3000);
      }
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // Toggle high beam demo
  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.8) {
        setHighBeam(true);
        setTimeout(() => setHighBeam(false), 2000);
      }
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-full min-h-screen bg-transparent relative overflow-hidden flex items-center justify-center">


      {/* Drive Mode Toggle */}
      <button
        onClick={() => setDriveMode(!driveMode)}
        className={`absolute top-4 right-4 z-50 flex items-center gap-2 px-3 py-2 rounded-lg border transition-all duration-300 ${
          driveMode
            ? 'bg-primary/20 border-primary/60 text-primary'
            : 'bg-background/30 border-primary/30 text-primary/70 hover:border-primary/50'
        }`}
        style={{
          filter: driveMode
            ? 'drop-shadow(0 0 8px hsl(190 100% 50% / 0.6))'
            : 'none',
        }}
      >
        {driveMode ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
        <span className="text-xs font-mono uppercase tracking-wider">
          {driveMode ? 'Drive' : 'Normal'}
        </span>
      </button>

      {/* HUD Layer */}
      <div
        className="relative z-10 w-[95vw]"
      >
        {/* Background Video Feed (Drive Mode Only) */}
        <div className="absolute inset-0 flex items-center justify-center -z-10">
          <CameraBackground active={driveMode} />
        </div>

        <div className={`transition-opacity duration-500 ${driveMode ? 'opacity-30' : 'opacity-100'}`}>
        <HUDFrame>
          <div className="h-full flex flex-col justify-between animate-flicker">

            {/* Top row */}
            <div className="flex items-start justify-between">
              <div className="flex-1" />
              <TurnSignals left={leftSignal} right={rightSignal} />
              <div className="flex-1 flex justify-end">
                <WarningIndicators highBeam={highBeam} />
              </div>
            </div>

            {/* Middle row */}
            <div className="flex-1 flex items-center justify-between gap-2 md:gap-4 py-2 md:py-4">
              <div className="flex flex-col gap-2 md:gap-4 w-[25%] md:w-[20%]">
                <RPMGauge rpm={rpm} />
                <FuelGauge level={fuel} isElectric />
              </div>

              <div className="flex-1 flex items-center justify-center max-w-[40%] md:max-w-[50%]">
                <Speedometer speed={speed} />
              </div>

              <div className="flex flex-col gap-2 md:gap-4 w-[25%] md:w-[20%]">
                <Compass heading={heading} />
                <InfoDisplay
                  temperature={24}
                  time={time}
                  distance={distance}
                />
              </div>
            </div>

            {/* Bottom row */}
            <div className="flex items-end justify-center pb-2">
              <GearIndicator gear={gear} />
            </div>

          </div>
        </HUDFrame>
        </div>
      </div>
    </div>
  );
};

export default Index;

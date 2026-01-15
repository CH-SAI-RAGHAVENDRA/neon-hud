interface GearIndicatorProps {
  gear: 'P' | 'R' | 'N' | 'D' | '1' | '2' | '3' | '4' | '5' | '6';
}

const GearIndicator = ({ gear }: GearIndicatorProps) => {
  const gears = ['P', 'R', 'N', 'D'];
  
  return (
    <div className="hud-panel p-2 md:p-3 rounded">
      <div className="flex items-center gap-2 md:gap-4">
        {gears.map((g) => (
          <span
            key={g}
            className={`
              text-lg md:text-2xl font-bold font-hud transition-all duration-200
              ${gear === g 
                ? 'neon-text-bright scale-110' 
                : 'text-muted-foreground/30'
              }
            `}
          >
            {g}
          </span>
        ))}
        
        {/* Numeric gear display for manual */}
        {['1', '2', '3', '4', '5', '6'].includes(gear) && (
          <div className="ml-2 md:ml-4 pl-2 md:pl-4 border-l border-primary/30">
            <span className="neon-text-bright text-2xl md:text-3xl font-bold font-hud">
              {gear}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default GearIndicator;

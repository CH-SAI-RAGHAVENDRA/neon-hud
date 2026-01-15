interface CompassProps {
  heading: number; // 0-360
}

const Compass = ({ heading }: CompassProps) => {
  const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  const directionIndex = Math.round(heading / 45) % 8;
  const currentDirection = directions[directionIndex];

  return (
    <div className="hud-panel p-2 md:p-3 rounded flex items-center gap-2 md:gap-3">
      <div className="relative w-10 h-10 md:w-12 md:h-12">
        <svg viewBox="0 0 50 50" className="w-full h-full">
          {/* Outer ring */}
          <circle
            cx="25"
            cy="25"
            r="22"
            fill="none"
            className="stroke-primary/30"
            strokeWidth="1"
          />
          
          {/* Direction markers */}
          {['N', 'E', 'S', 'W'].map((dir, i) => {
            const angle = i * 90 - 90;
            const rad = angle * (Math.PI / 180);
            const x = 25 + 18 * Math.cos(rad);
            const y = 25 + 18 * Math.sin(rad);
            return (
              <text
                key={dir}
                x={x}
                y={y}
                className="fill-primary/50 text-[6px] font-mono"
                textAnchor="middle"
                dominantBaseline="middle"
              >
                {dir}
              </text>
            );
          })}
          
          {/* Needle */}
          <g 
            transform={`rotate(${heading} 25 25)`}
            style={{ transition: 'transform 0.3s ease-out' }}
          >
            <polygon
              points="25,8 23,25 27,25"
              className="fill-primary"
              style={{ filter: 'drop-shadow(0 0 4px hsl(190 100% 50% / 0.8))' }}
            />
            <polygon
              points="25,42 23,25 27,25"
              className="fill-primary/30"
            />
          </g>
          
          <circle cx="25" cy="25" r="3" className="fill-primary/50" />
        </svg>
      </div>
      
      <div className="flex flex-col">
        <span className="neon-text-bright text-lg md:text-xl font-bold font-hud">
          {currentDirection}
        </span>
        <span className="neon-text text-xs font-mono opacity-60">
          {heading.toFixed(0)}°
        </span>
      </div>
    </div>
  );
};

export default Compass;

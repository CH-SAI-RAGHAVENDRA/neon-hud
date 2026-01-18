import React from 'react';

interface CameraBackgroundProps {
  active: boolean;
}

const CameraBackground: React.FC<CameraBackgroundProps> = ({ active }) => {
  return (
    <div
      className={`absolute inset-0 z-0 transition-opacity duration-700 flex items-center justify-center ${
        active ? 'opacity-100' : 'opacity-0 pointer-events-none'
      }`}
    >
      <img
        src="http://localhost:8000/stream/0"
        className="w-full h-full pointer-events-none object-cover"
        style={{
          border: 'none',
          filter: 'contrast(1.1) saturate(1.1)',
        }}
        alt="Camera Feed"
      />
    </div>
  );
};

export default CameraBackground;

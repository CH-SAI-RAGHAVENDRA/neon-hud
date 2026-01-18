import React from 'react';

interface CameraBackgroundProps {
  active: boolean;
}

const CameraBackground: React.FC<CameraBackgroundProps> = ({ active }) => {
  return (
    <div
      className={`fixed inset-0 z-0 transition-opacity duration-700 ${
        active ? 'opacity-100' : 'opacity-0 pointer-events-none'
      }`}
    >
      <iframe
        src="http://localhost:8000/stream/0"
        className="w-full h-full pointer-events-none"
        style={{
          border: 'none',
          objectFit: 'cover',
          filter: 'brightness(0.85) contrast(1.1) saturate(1.1)',
        }}
        allow="autoplay"
      />
    </div>
  );
};

export default CameraBackground;

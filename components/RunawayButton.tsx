
import React, { useState, useCallback } from 'react';

interface RunawayButtonProps {
  label: string;
  onClick: () => void;
}

const RunawayButton: React.FC<RunawayButtonProps> = ({ label, onClick }) => {
  const [position, setPosition] = useState({ top: 'auto', left: 'auto' });
  const [isMoved, setIsMoved] = useState(false);

  const handleInteraction = useCallback(() => {
    const randomTop = Math.floor(Math.random() * 80) + 10;
    const randomLeft = Math.floor(Math.random() * 80) + 10;
    
    setPosition({ top: `${randomTop}%`, left: `${randomLeft}%` });
    setIsMoved(true);
  }, []);

  return (
    <button
      onMouseEnter={handleInteraction}
      onClick={handleInteraction}
      style={isMoved ? { position: 'fixed', top: position.top, left: position.left, transition: 'all 0.2s ease' } : {}}
      className="px-8 py-3 bg-gray-200 text-gray-700 font-semibold rounded-full shadow-md hover:shadow-lg transition-all z-50"
    >
      {label}
    </button>
  );
};

export default RunawayButton;

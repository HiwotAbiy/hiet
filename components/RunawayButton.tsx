
import React, { useState, useCallback } from 'react';

interface RunawayButtonProps {
  label: string;
  onClick: () => void;
}

const RunawayButton: React.FC<RunawayButtonProps> = ({ label, onClick }) => {
  const [position, setPosition] = useState({ top: 'auto', left: 'auto' });
  const [isMoved, setIsMoved] = useState(false);

  const handleInteraction = useCallback(() => {
    // Generate a new position that is somewhat far from current
    const randomTop = Math.floor(Math.random() * 70) + 15;
    const randomLeft = Math.floor(Math.random() * 70) + 15;
    
    setPosition({ top: `${randomTop}%`, left: `${randomLeft}%` });
    setIsMoved(true);
    if (onClick) onClick();
  }, [onClick]);

  return (
    <button
      onMouseEnter={handleInteraction}
      onClick={handleInteraction}
      style={isMoved ? { 
        position: 'fixed', 
        top: position.top, 
        left: position.left, 
        transition: 'all 0.15s cubic-bezier(0.34, 1.56, 0.64, 1)',
        transform: 'translate(-50%, -50%)'
      } : {}}
      className="px-8 py-3 bg-gray-100 text-gray-500 font-bold rounded-full shadow-inner border border-gray-200 transition-all z-[100] active:scale-90"
    >
      {label}
    </button>
  );
};

export default RunawayButton;

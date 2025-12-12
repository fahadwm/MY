import React, { useState } from 'react';

interface RoseProps {
  delay: number;
  isVisible: boolean;
  scale?: number;
}

export const Rose: React.FC<RoseProps> = ({ delay, isVisible, scale = 1 }) => {
  const [isRevealed, setIsRevealed] = useState(false);

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent clicking through to other elements if overlapped
    if (!isRevealed) {
      setIsRevealed(true);
    }
  };

  return (
    <div
      className={`
        relative w-16 h-16 sm:w-20 sm:h-20
        flex items-center justify-center 
        transition-all duration-1000 ease-out
        ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}
      `}
      style={{ 
        transitionDelay: `${delay + 500}ms`, // Wait for envelope to start opening
        transform: isVisible ? `scale(${scale})` : `scale(0.5) translateY(50px)`
      }} 
    >
      <button
        onClick={handleClick}
        className="w-full h-full flex items-center justify-center relative focus:outline-none group"
        disabled={!isVisible}
      >
        {/* The Rose Emoji */}
        <div
          className={`
            absolute inset-0 flex items-center justify-center
            text-4xl sm:text-5xl cursor-pointer select-none
            transition-all duration-500 filter drop-shadow-md
            ${isRevealed ? 'opacity-0 scale-0 rotate-180' : 'opacity-100 scale-100 hover:scale-110'}
          `}
        >
          🌹
        </div>

        {/* The Message */}
        {/* z-50 ensures the message pops OVER neighboring flowers */}
        <div
          className={`
            absolute inset-0 flex items-center justify-center z-50
            transition-all duration-500
            ${isRevealed ? 'opacity-100 scale-125' : 'opacity-0 scale-0'}
          `}
        >
          <div className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full shadow-lg border border-pink-100 animate-pop whitespace-nowrap">
             <span className="font-cursive text-pink-600 font-bold text-lg sm:text-xl">
              I love you
             </span>
          </div>
        </div>
      </button>
    </div>
  );
};
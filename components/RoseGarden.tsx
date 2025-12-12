import React from 'react';
import { Rose } from './Rose';

interface RoseGardenProps {
  isOpen: boolean;
}

export const RoseGarden: React.FC<RoseGardenProps> = ({ isOpen }) => {
  // Positions for a "Bouquet" shape (coordinates in %)
  // x: horizontal offset from center, y: vertical offset from top of bouquet
  const roses = [
    { id: 1, x: 0, y: 0, scale: 1.1 },    // Top Center
    { id: 2, x: -20, y: 15, scale: 1 },   // Mid Left
    { id: 3, x: 20, y: 15, scale: 1 },    // Mid Right
    { id: 4, x: -35, y: 35, scale: 0.9 }, // Low Far Left
    { id: 5, x: 35, y: 35, scale: 0.9 },  // Low Far Right
    { id: 6, x: 0, y: 30, scale: 1 },     // Low Center
    { id: 7, x: -15, y: -15, scale: 0.9 },// High Left
    { id: 8, x: 15, y: -15, scale: 0.9 }, // High Right
  ];

  return (
    <div className="relative w-48 h-48 sm:w-64 sm:h-64">
      {roses.map((rose, index) => (
        <div
          key={rose.id}
          className="absolute transform -translate-x-1/2 -translate-y-1/2 transition-all duration-500"
          style={{
            left: `50%`,
            top: `50%`, // Base position
            // We use standard styles for layout positioning, but inline styles for the specific bouquet offsets
            marginLeft: `${rose.x}%`,
            marginTop: `${rose.y}%`,
            zIndex: 10 - index, // Top roses usually in back visually for layering? Or front. Let's stack them naturally.
          }}
        >
          <Rose 
            delay={index * 100} 
            isVisible={isOpen} 
            scale={rose.scale}
          />
        </div>
      ))}
    </div>
  );
};
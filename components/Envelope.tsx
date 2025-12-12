import React, { useState } from 'react';
import { RoseGarden } from './RoseGarden';

export const Envelope: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleOpen = () => {
    if (!isOpen) setIsOpen(true);
  };

  return (
    <div className="relative w-[300px] h-[200px] sm:w-[350px] sm:h-[240px] flex justify-center items-end cursor-pointer group select-none" onClick={toggleOpen}>
      
      {/* Layer 1: The Back of the Envelope */}
      <div className="absolute inset-0 bg-pink-900 rounded-b-lg shadow-2xl z-0"></div>

      {/* Layer 2: The Bouquet (Hidden inside initially, rises up when open) */}
      <div 
        className={`absolute w-full flex justify-center z-10 transition-transform duration-[1500ms] ease-in-out ${
          isOpen ? '-translate-y-32 sm:-translate-y-40' : 'translate-y-4'
        }`}
      >
        <RoseGarden isOpen={isOpen} />
      </div>

      {/* Layer 3: The Front Pocket (SVG to create the envelope shape) */}
      {/* This sits ON TOP of the bouquet (z-20) to hide the stems */}
      <svg 
        className="absolute inset-0 z-20 pointer-events-none drop-shadow-lg" 
        viewBox="0 0 350 240" 
        preserveAspectRatio="none"
      >
        {/* Left Flap */}
        <path d="M0 0 L175 130 L0 240 Z" fill="#db2777" /> {/* pink-600 */}
        {/* Right Flap */}
        <path d="M350 0 L175 130 L350 240 Z" fill="#db2777" /> {/* pink-600 */}
        {/* Bottom Flap (Lighter to create depth) */}
        <path d="M0 240 L175 150 L350 240 Z" fill="#ec4899" /> {/* pink-500 */}
      </svg>

      {/* Layer 4: The Top Flap (The lid) */}
      {/* Rotates open on click */}
      <div 
        className={`absolute top-0 w-full h-1/2 z-30 transition-all duration-700 ease-in-out origin-top transform-style-3d ${
          isOpen ? 'rotate-x-180 z-0' : 'rotate-x-0 delay-100 z-30 group-hover:brightness-110'
        }`}
        style={{ transformOrigin: 'top' }}
      >
         <svg className="w-full h-full" viewBox="0 0 350 120" preserveAspectRatio="none">
           <path d="M0 0 L175 120 L350 0 L0 0 Z" fill="#be185d" /> {/* pink-700 */}
         </svg>
      </div>

      {/* Shadow for depth when on surface */}
      <div className="absolute -bottom-4 w-[90%] h-4 bg-black/20 blur-md rounded-[100%] z-[-1]"></div>
    </div>
  );
};
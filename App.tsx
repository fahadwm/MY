import React from 'react';
import { Envelope } from './components/Envelope';

export default function App() {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-rose-100 via-pink-200 to-rose-300 flex items-center justify-center overflow-hidden relative">
      
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-10 left-10 text-rose-400 opacity-20 text-4xl animate-float" style={{ animationDelay: '0s' }}>♥</div>
        <div className="absolute bottom-20 right-20 text-pink-500 opacity-20 text-6xl animate-float" style={{ animationDelay: '1s' }}>♥</div>
        <div className="absolute top-1/3 right-10 text-rose-300 opacity-20 text-5xl animate-float" style={{ animationDelay: '2s' }}>♥</div>
        <div className="absolute top-1/4 left-1/4 text-pink-400 opacity-10 text-8xl animate-pulse">♥</div>
      </div>

      <div className="z-10 w-full flex flex-col items-center justify-center p-4">
        <Envelope />
        
        <p className="mt-24 font-serif text-rose-800 opacity-60 text-sm animate-pulse">
          (Click the envelope)
        </p>
      </div>
    </div>
  );
}
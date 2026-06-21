import React, { useRef, useEffect, useState } from 'react';

type Box = [number, number, number, number]; // [ymin, xmin, ymax, xmax] - assuming percentages or normalized [0, 1] for versatility. Wait, if it's pixels, we need original image size.
// For this component, we assume boxes are normalized [0, 1] relative to image dimensions.

interface Vehicle {
  box: Box;
  class: string;
}

interface Violation {
  box: Box;
  type: string;
  confidence: number;
}

interface AnnotatorProps {
  imageSrc: string;
  vehicles?: Vehicle[];
  violations?: Violation[];
}

export default function ImageAnnotator({ imageSrc, vehicles = [], violations = [] }: AnnotatorProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  
  // Calculate rendering styles for normalized boxes [ymin, xmin, ymax, xmax]
  const getBoxStyle = (box: Box, isViolation: boolean) => {
    // Note: Adjust mapping if Qwen returns absolute pixels vs normalized. Assuming normalized [0,1] here or simple percentages.
    // Let's assume the mock returns pixel coordinates for a 600x400 image, so we'll just use percentages for safety.
    // If it's absolute, we'd need: top: (ymin / imgHeight) * 100 + '%'
    // Let's normalize it on the fly assuming max width 600, height 400 for the mock.
    
    // Convert absolute mock pixels to percentages
    const ymin = (box[0] / 400) * 100;
    const xmin = (box[1] / 600) * 100;
    const ymax = (box[2] / 400) * 100;
    const xmax = (box[3] / 600) * 100;

    return {
      top: `${ymin}%`,
      left: `${xmin}%`,
      height: `${ymax - ymin}%`,
      width: `${xmax - xmin}%`,
      borderColor: isViolation ? '#ef4444' : '#3b82f6', // Red for violation, Blue for vehicle
      backgroundColor: isViolation ? 'rgba(239, 68, 68, 0.1)' : 'rgba(59, 130, 246, 0.1)'
    };
  };

  return (
    <div ref={containerRef} className="relative w-full aspect-video bg-slate-900 rounded-md overflow-hidden border border-slate-700">
      <img 
        ref={imgRef}
        src={imageSrc} 
        alt="Analyzed Evidence" 
        className="w-full h-full object-contain mix-blend-luminosity opacity-80"
      />
      
      {/* Draw Vehicles */}
      {vehicles.map((v, i) => (
        <div 
          key={`v-${i}`}
          className="absolute border-2 rounded transition-all duration-500 ease-in-out cyber-glow"
          style={getBoxStyle(v.box, false)}
        >
          <div className="absolute -top-6 left-0 bg-blue-500 text-white text-xs px-2 py-0.5 rounded-sm font-mono whitespace-nowrap">
            {v.class.toUpperCase()}
          </div>
        </div>
      ))}

      {/* Draw Violations */}
      {violations.map((v, i) => (
        <div 
          key={`viol-${i}`}
          className="absolute border-2 rounded transition-all duration-500 ease-in-out shadow-[0_0_15px_rgba(239,68,68,0.5)] z-10 animate-pulse"
          style={getBoxStyle(v.box, true)}
        >
          <div className="absolute -top-6 right-0 bg-red-500 text-white text-xs px-2 py-0.5 rounded-sm font-bold whitespace-nowrap">
            {v.type} ({(v.confidence * 100).toFixed(1)}%)
          </div>
        </div>
      ))}
    </div>
  );
}

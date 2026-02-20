import React from 'react';

const VideoCallIllustration = () => {
  return (
    <div className="flex items-center justify-center w-full max-w-md mx-auto p-4">
      <svg
        viewBox="0 0 500 500"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto drop-shadow-xl"
      >
        {/* --- LAPTOP BODY --- */}
        {/* Base/Keyboard Area */}
        <path d="M150 350 L450 350 L380 430 L50 430 Z" className="fill-slate-800" />
        <path d="M170 360 L430 360 L370 410 L80 410 Z" className="fill-slate-700" />
        
        {/* Main Screen Frame */}
        <path d="M150 150 L450 150 L450 350 L150 350 Z" className="fill-slate-900" />
        {/* Main Screen Inner Display (Purple Gradient Style) */}
        <path d="M160 160 L440 160 L440 340 L160 340 Z" className="fill-purple-600/20" />

        {/* --- FLOATING VIDEO WINDOWS --- */}
        {/* Top Left Window */}
        <g className="animate-pulse">
          <rect x="180" y="175" width="100" height="70" rx="4" className="fill-white shadow-md" />
          <circle cx="205" cy="205" r="18" className="fill-slate-200" />
          <rect x="230" y="200" width="40" height="5" rx="2" className="fill-slate-100" />
        </g>

        {/* Middle Right Window */}
        <g className="animate-bounce" style={{ animationDuration: '4s' }}>
          <rect x="310" y="210" width="100" height="70" rx="4" className="fill-white shadow-md" />
          <circle cx="335" cy="240" r="18" className="fill-indigo-400" />
          <rect x="360" y="235" width="40" height="5" rx="2" className="fill-slate-100" />
        </g>

        {/* Bottom Center Window */}
        <g transform="translate(0, -10)">
          <rect x="220" y="260" width="100" height="70" rx="4" className="fill-white shadow-md" />
          <circle cx="245" cy="290" r="18" className="fill-slate-300" />
          <rect x="270" y="285" width="40" height="5" rx="2" className="fill-slate-100" />
        </g>

        {/* --- CHARACTER --- */}
        <g transform="translate(380, 320)">
          {/* Body */}
          {/* <path d="M20 100 Q40 40 60 100 Z" className="fill-purple-700" /> */}
          {/* Head */}
          {/* <circle cx="40" cy="35" r="15" className="fill-slate-300" /> */}
          {/* Arms reaching for screen */}
          {/* <path d="M25 60 L-10 45" className="stroke-slate-300 stroke-[6] stroke-linecap-round" /> */}
        </g>

        {/* --- ACCESSORIES --- */}
        {/* Potted Plant */}
        <g transform="translate(100, 380)">
          <path d="M0 20 L20 20 L15 40 L5 40 Z" className="fill-purple-400" />
          <path d="M10 20 C-10 0 10 -10 10 20 M10 20 C30 0 10 -10 10 20" className="fill-emerald-500" />
        </g>

        {/* UI Control Bar (Isometric on keyboard) */}
        <path d="M200 375 L380 375 L375 390 L205 390 Z" className="fill-indigo-500" />
        <circle cx="240" cy="382" r="3" className="fill-white" />
        <circle cx="290" cy="382" r="3" className="fill-white" />
        <circle cx="340" cy="382" r="3" className="fill-red-400" />
      </svg>
    </div>
  );
};

export default VideoCallIllustration;
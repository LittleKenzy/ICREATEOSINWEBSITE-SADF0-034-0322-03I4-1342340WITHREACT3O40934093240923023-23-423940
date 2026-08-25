import React from 'react';
import { useOS } from '../../context/OSContext';
import { CyberIcon } from '../ui/CyberIcon';

export const DesktopIcon = ({ appId, title, icon, badgeText }) => {
  const { openWindow, openWindows } = useOS();
  const isOpen = openWindows.some(w => w.id === appId && !w.isMinimized);

  return (
    <button
      onClick={() => openWindow(appId)}
      className="group relative flex flex-col items-center justify-center w-24 h-24 p-2 rounded-lg border border-transparent hover:border-[#00f0ff]/40 hover:bg-[#00f0ff]/10 transition-all duration-200 focus:outline-none cursor-pointer"
    >
      {/* Active Dot indicator */}
      {isOpen && (
        <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[#39ff14] shadow-[0_0_8px_#39ff14] animate-pulse" />
      )}

      {/* Icon Frame */}
      <div className="relative w-12 h-12 flex items-center justify-center rounded-lg bg-[#0a121e]/90 border border-[#00f0ff]/30 shadow-[0_0_12px_rgba(0,240,255,0.15)] group-hover:scale-110 group-hover:border-[#39ff14] group-hover:shadow-[0_0_18px_rgba(57,255,20,0.4)] transition-all duration-200">
        <CyberIcon name={icon} className="w-7 h-7 text-[#00f0ff] group-hover:text-[#39ff14] transition-colors" />
        
        {/* Glow corner accents */}
        <span className="absolute top-0 left-0 w-1.5 h-1.5 border-t-2 border-l-2 border-[#00f0ff] group-hover:border-[#39ff14]" />
        <span className="absolute bottom-0 right-0 w-1.5 h-1.5 border-b-2 border-r-2 border-[#00f0ff] group-hover:border-[#39ff14]" />
      </div>

      {/* Label */}
      <span className="mt-2 text-[11px] font-mono font-medium tracking-wide text-gray-200 group-hover:text-[#39ff14] text-center line-clamp-1 drop-shadow-md">
        {title}
      </span>

      {badgeText && (
        <span className="mt-0.5 text-[9px] font-mono text-[#39ff14] bg-[#39ff14]/10 px-1 rounded border border-[#39ff14]/30">
          {badgeText}
        </span>
      )}
    </button>
  );
};

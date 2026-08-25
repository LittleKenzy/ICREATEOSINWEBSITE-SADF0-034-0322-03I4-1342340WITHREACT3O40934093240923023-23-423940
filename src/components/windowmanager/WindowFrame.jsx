import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { useOS } from '../../context/OSContext';
import { CyberIcon } from '../ui/CyberIcon';

export const WindowFrame = ({ window: win, children }) => {
  const { closeWindow, minimizeWindow, maximizeWindow, focusWindow, activeWindowId } = useOS();
  const constraintsRef = useRef(null);

  if (win.isMinimized) return null;

  const isActive = activeWindowId === win.id;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 15 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, y: 15 }}
      transition={{ duration: 0.2 }}
      drag={!win.isMaximized}
      dragMomentum={false}
      onMouseDown={() => focusWindow(win.id)}
      style={{
        zIndex: win.zIndex,
        position: 'absolute',
        top: win.isMaximized ? 36 : win.position.y,
        left: win.isMaximized ? 0 : win.position.x,
        width: win.isMaximized ? '100vw' : win.width,
        height: win.isMaximized ? 'calc(100vh - 84px)' : win.height,
      }}
      className={`flex flex-col bg-[#050508]/90 backdrop-blur-md rounded-t-sm border transition-shadow duration-300 overflow-hidden ${
        isActive 
          ? 'border-[#00f0ff] shadow-[0_0_25px_rgba(0,240,255,0.3),inset_0_0_15px_rgba(0,240,255,0.08)]' 
          : 'border-[#00f0ff]/30 shadow-[0_10px_30px_rgba(0,0,0,0.8)]'
      }`}
    >
      {/* Sci-Fi Header Bar */}
      <div 
        className="flex items-center justify-between px-3 py-1.5 bg-[#0a121e]/90 border-b border-[#00f0ff]/30 select-none cursor-move group"
      >
        {/* Left Title & Status Indicator */}
        <div className="flex items-center space-x-2 text-xs font-mono tracking-wider text-[#00f0ff]">
          <span className={`w-2 h-2 rounded-full ${isActive ? 'bg-[#39ff14] shadow-[0_0_8px_#39ff14] animate-pulse' : 'bg-gray-500'}`} />
          <CyberIcon name={win.icon} className="w-4 h-4 text-[#39ff14]" />
          <span className="font-semibold text-gray-100 uppercase">{win.title}</span>
          <span className="text-[10px] text-[#00f0ff]/50 hidden sm:inline">[PID: {win.id.slice(0, 8)}]</span>
        </div>

        {/* Center Tech Lines */}
        <div className="hidden md:flex items-center space-x-1 opacity-40">
          <div className="w-12 h-[2px] bg-gradient-to-r from-transparent via-[#00f0ff] to-transparent" />
          <div className="w-1.5 h-1.5 bg-[#39ff14] rotate-45" />
          <div className="w-12 h-[2px] bg-gradient-to-r from-transparent via-[#00f0ff] to-transparent" />
        </div>

        {/* Right Window Controls */}
        <div className="flex items-center space-x-1.5">
          <button
            onClick={(e) => { e.stopPropagation(); minimizeWindow(win.id); }}
            title="Minimize"
            className="w-6 h-6 flex items-center justify-center rounded border border-[#00f0ff]/20 bg-[#050508]/60 text-gray-400 hover:text-[#00f0ff] hover:border-[#00f0ff] hover:bg-[#00f0ff]/20 transition"
          >
            <CyberIcon name="minimize" className="w-3 h-3" />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); maximizeWindow(win.id); }}
            title="Maximize"
            className="w-6 h-6 flex items-center justify-center rounded border border-[#00f0ff]/20 bg-[#050508]/60 text-gray-400 hover:text-[#39ff14] hover:border-[#39ff14] hover:bg-[#39ff14]/20 transition"
          >
            <CyberIcon name="maximize" className="w-3 h-3" />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); closeWindow(win.id); }}
            title="Terminate Process"
            className="w-6 h-6 flex items-center justify-center rounded border border-[#ff007f]/30 bg-[#050508]/60 text-gray-400 hover:text-[#ff007f] hover:border-[#ff007f] hover:bg-[#ff007f]/30 transition"
          >
            <CyberIcon name="close" className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Window Body Container */}
      <div className="relative flex-1 overflow-auto p-4 text-[#00f0ff] font-mono text-sm bg-gradient-to-b from-transparent via-[#050508]/50 to-[#020204]/90">
        {/* Subtle Scanline Overlay */}
        <div className="absolute inset-0 crt-scanlines pointer-events-none opacity-20" />
        <div className="relative z-10 h-full flex flex-col">
          {children}
        </div>
      </div>
    </motion.div>
  );
};

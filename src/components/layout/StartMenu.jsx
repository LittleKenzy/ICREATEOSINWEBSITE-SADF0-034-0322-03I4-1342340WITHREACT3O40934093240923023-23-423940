import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useOS, APPS } from '../../context/OSContext';
import { CyberIcon } from '../ui/CyberIcon';
import { CyberBadge } from '../ui/CyberBadge';

export const StartMenu = () => {
  const { 
    startMenuOpen, 
    setStartMenuOpen, 
    openWindow, 
    agent, 
    currentLevelInfo,
    missions,
    toggleMatrixRain
  } = useOS();

  if (!startMenuOpen) return null;

  const appList = Object.values(APPS);
  const activeMissions = missions.filter(m => m.columnId !== 'COMPLETED').length;

  return (
    <AnimatePresence>
      <div 
        className="fixed inset-0 z-40"
        onClick={() => setStartMenuOpen(false)}
      >
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ duration: 0.15 }}
          onClick={(e) => e.stopPropagation()}
          className="absolute bottom-12 left-2 w-80 sm:w-96 bg-[#050508]/95 backdrop-blur-xl border border-[#00f0ff] rounded-t-lg shadow-[0_0_35px_rgba(0,240,255,0.25)] p-4 font-mono text-xs overflow-hidden"
        >
          {/* Top Cyber Banner */}
          <div className="flex items-center justify-between pb-3 border-b border-[#00f0ff]/30">
            <div className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#39ff14] shadow-[0_0_10px_#39ff14] animate-pulse" />
              <div>
                <div className="font-bold text-gray-100 uppercase tracking-widest text-sm">{agent.name}</div>
                <div className="text-[10px] text-[#00f0ff]">{agent.callsign} // {currentLevelInfo.title}</div>
              </div>
            </div>
            <CyberBadge text={`RANK ${currentLevelInfo.level}`} color="green" />
          </div>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 gap-2 my-3 p-2 bg-[#0a121e] rounded border border-[#00f0ff]/20 text-[11px]">
            <div>
              <span className="text-gray-500">Active Tasks:</span>
              <span className="ml-1 font-bold text-[#00f0ff]">{activeMissions} pending</span>
            </div>
            <div>
              <span className="text-gray-500">Clearance:</span>
              <span className="ml-1 font-bold text-[#39ff14]">SEC-LEVEL 5</span>
            </div>
          </div>

          {/* Core System Applications List */}
          <div className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-2">
            AVAILABLE INTERNAL MODULES
          </div>

          <div className="space-y-1 max-h-64 overflow-y-auto pr-1">
            {appList.map(app => (
              <button
                key={app.id}
                onClick={() => openWindow(app.id)}
                className="w-full flex items-center justify-between p-2 rounded border border-transparent hover:border-[#00f0ff]/40 hover:bg-[#00f0ff]/10 text-left transition group cursor-pointer"
              >
                <div className="flex items-center space-x-3">
                  <div className="p-1.5 rounded bg-[#0a121e] border border-[#00f0ff]/30 text-[#00f0ff] group-hover:text-[#39ff14] group-hover:border-[#39ff14]">
                    <CyberIcon name={app.icon} className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-bold text-gray-200 group-hover:text-[#00f0ff]">{app.title}</div>
                    <div className="text-[9px] text-gray-500">System module // Ready</div>
                  </div>
                </div>
                <span className="text-[10px] text-[#39ff14] opacity-0 group-hover:opacity-100 transition-opacity">LAUNCH &gt;</span>
              </button>
            ))}
          </div>

          {/* Footer Controls */}
          <div className="mt-3 pt-3 border-t border-[#00f0ff]/30 flex items-center justify-between">
            <button
              onClick={toggleMatrixRain}
              className="flex items-center space-x-1.5 px-3 py-1 rounded border border-[#39ff14]/40 bg-[#39ff14]/10 text-[#39ff14] hover:bg-[#39ff14]/20 transition"
            >
              <CyberIcon name="matrix" className="w-3.5 h-3.5" />
              <span>MATRIX RAIN MODE</span>
            </button>
            <span className="text-[9px] text-gray-500 font-mono">OS BUILD 3.08.99</span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

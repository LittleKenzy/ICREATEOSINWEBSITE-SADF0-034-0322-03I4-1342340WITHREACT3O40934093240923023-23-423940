import React from 'react';
import { useOS, APPS } from '../../context/OSContext';
import { CyberIcon } from '../ui/CyberIcon';
import { StartMenu } from './StartMenu';

export const BottomTaskbar = () => {
  const { 
    openWindows, 
    activeWindowId, 
    focusWindow, 
    minimizeWindow, 
    startMenuOpen, 
    setStartMenuOpen,
    openWindow,
    notifications
  } = useOS();

  return (
    <>
      <StartMenu />

      {/* Floating Toast Notification Container */}
      <div className="fixed top-12 right-4 z-50 flex flex-col space-y-2 pointer-events-none max-w-sm">
        {notifications.map(n => (
          <div 
            key={n.id}
            className={`p-3 rounded border backdrop-blur-md shadow-lg pointer-events-auto font-mono text-xs animate-bounce ${
              n.type === 'success' || n.type === 'xp'
                ? 'border-[#39ff14] bg-[#050508]/90 text-[#39ff14] shadow-[0_0_15px_rgba(57,255,20,0.3)]'
                : 'border-[#00f0ff] bg-[#050508]/90 text-[#00f0ff] shadow-[0_0_15px_rgba(0,240,255,0.3)]'
            }`}
          >
            <div className="flex items-center justify-between font-bold text-sm">
              <span>{n.title}</span>
              <span className="text-[10px] opacity-60">{n.timestamp}</span>
            </div>
            <div className="mt-1 text-gray-300 text-[11px]">{n.message}</div>
          </div>
        ))}
      </div>

      {/* Bottom Taskbar Container */}
      <footer className="h-11 w-full bg-[#050508]/95 backdrop-blur-md border-t border-[#00f0ff]/30 px-2 flex items-center justify-between z-40 select-none shadow-[0_-2px_15px_rgba(0,240,255,0.15)]">
        {/* Start Button & Quick Launchers */}
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setStartMenuOpen(!startMenuOpen)}
            className={`flex items-center space-x-2 px-3 py-1 rounded font-mono font-bold text-xs tracking-wider border transition cursor-pointer cyber-clip-sm ${
              startMenuOpen
                ? 'bg-[#00f0ff] text-[#050508] border-[#00f0ff] shadow-[0_0_15px_#00f0ff]'
                : 'bg-[#0a121e] text-[#00f0ff] border-[#00f0ff]/40 hover:border-[#00f0ff] hover:bg-[#00f0ff]/20'
            }`}
          >
            <CyberIcon name="terminal" className="w-4 h-4" />
            <span>AGENT MENU</span>
          </button>

          <div className="h-5 w-[1px] bg-[#00f0ff]/20 mx-1 hidden sm:block" />

          {/* Quick Launch Icons */}
          <div className="hidden sm:flex items-center space-x-1">
            <button
              onClick={() => openWindow('MISSION_BOARD')}
              title="Mission Board (Kanban)"
              className="p-1.5 rounded hover:bg-[#00f0ff]/20 border border-transparent hover:border-[#00f0ff]/40 text-gray-400 hover:text-[#39ff14] transition"
            >
              <CyberIcon name="kanban" className="w-4 h-4" />
            </button>
            <button
              onClick={() => openWindow('ENCRYPTED_NOTES')}
              title="Encrypted Notes (Notion-lite)"
              className="p-1.5 rounded hover:bg-[#00f0ff]/20 border border-transparent hover:border-[#00f0ff]/40 text-gray-400 hover:text-[#00f0ff] transition"
            >
              <CyberIcon name="note" className="w-4 h-4" />
            </button>
            <button
              onClick={() => openWindow('AVATAR_CREATOR')}
              title="Cyber Avatar Creator"
              className="p-1.5 rounded hover:bg-[#00f0ff]/20 border border-transparent hover:border-[#00f0ff]/40 text-gray-400 hover:text-[#ff007f] transition"
            >
              <CyberIcon name="avatar" className="w-4 h-4" />
            </button>
            <button
              onClick={() => openWindow('NEURAL_BEATS')}
              title="Neural Beats Audio Player"
              className="p-1.5 rounded hover:bg-[#00f0ff]/20 border border-transparent hover:border-[#00f0ff]/40 text-gray-400 hover:text-[#39ff14] transition"
            >
              <CyberIcon name="music" className="w-4 h-4" />
            </button>
            <button
              onClick={() => openWindow('TERMINAL')}
              title="Cyber Terminal CLI"
              className="p-1.5 rounded hover:bg-[#00f0ff]/20 border border-transparent hover:border-[#00f0ff]/40 text-gray-400 hover:text-[#00f0ff] transition"
            >
              <CyberIcon name="terminal" className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Active Open Windows Task List */}
        <div className="flex-1 flex items-center space-x-1.5 px-3 overflow-x-auto">
          {openWindows.map(win => {
            const isActive = activeWindowId === win.id && !win.isMinimized;
            return (
              <button
                key={win.id}
                onClick={() => {
                  if (isActive) {
                    minimizeWindow(win.id);
                  } else {
                    focusWindow(win.id);
                  }
                }}
                className={`flex items-center space-x-2 px-3 py-1 rounded text-xs font-mono max-w-[160px] truncate border transition cursor-pointer ${
                  isActive
                    ? 'bg-[#00f0ff]/20 border-[#00f0ff] text-[#00f0ff] shadow-[0_0_10px_rgba(0,240,255,0.3)]'
                    : win.isMinimized
                    ? 'bg-[#050508]/50 border-gray-800 text-gray-500 hover:text-gray-300'
                    : 'bg-[#0a121e] border-[#00f0ff]/30 text-gray-300 hover:border-[#00f0ff]'
                }`}
              >
                <CyberIcon name={win.icon} className="w-3.5 h-3.5 shrink-0 text-[#39ff14]" />
                <span className="truncate">{win.title}</span>
              </button>
            );
          })}
        </div>

        {/* Right Info Indicator */}
        <div className="hidden lg:flex items-center space-x-2 text-[10px] text-gray-500 font-mono">
          <span className="w-1.5 h-1.5 rounded-full bg-[#39ff14] animate-ping" />
          <span>CYBER-AGENT OS v3.08</span>
        </div>
      </footer>
    </>
  );
};

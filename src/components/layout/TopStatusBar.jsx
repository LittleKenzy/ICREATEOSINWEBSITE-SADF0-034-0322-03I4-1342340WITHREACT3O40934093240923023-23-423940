import React, { useState, useEffect } from 'react';
import { useOS } from '../../context/OSContext';
import { CyberIcon } from '../ui/CyberIcon';
import { CyberBadge } from '../ui/CyberBadge';

export const TopStatusBar = () => {
  const { 
    agent, 
    currentLevelInfo, 
    isPlayingMusic, 
    isPlayingRain, 
    toggleMusic, 
    toggleRain,
    matrixRainActive,
    toggleMatrixRain,
    openWindow 
  } = useOS();

  const [time, setTime] = useState('');
  const [cpuLoad, setCpuLoad] = useState(24);
  const [ramLoad, setRamLoad] = useState(48);
  const [netSpeed, setNetSpeed] = useState(128);

  // Digital Clock & Hardware Gauges Fluctuation
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const hours = String(now.getHours()).padStart(2, '0');
      const mins = String(now.getMinutes()).padStart(2, '0');
      const secs = String(now.getSeconds()).padStart(2, '0');
      setTime(`${hours}:${mins}:${secs} UTC`);
    };

    updateTime();
    const interval = setInterval(() => {
      updateTime();
      // Fluctuate CPU between 15% and 65%
      setCpuLoad(prev => Math.min(95, Math.max(12, Math.floor(prev + (Math.random() * 8 - 4)))));
      // Fluctuate RAM between 40% and 75%
      setRamLoad(prev => Math.min(90, Math.max(35, Math.floor(prev + (Math.random() * 4 - 2)))));
      // Net speed fluctuation
      setNetSpeed(Math.floor(100 + Math.random() * 150));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <header className="h-9 w-full bg-[#050508]/90 backdrop-blur-md border-b border-[#00f0ff]/30 px-3 flex items-center justify-between text-xs font-mono select-none z-50 shadow-[0_2px_15px_rgba(0,240,255,0.15)]">
      {/* Left: OS Title & Agent Rank Dossier Pill */}
      <div className="flex items-center space-x-3">
        <button
          onClick={() => openWindow('AGENT_PROFILE')}
          className="flex items-center space-x-2 px-2 py-0.5 rounded border border-[#39ff14]/40 bg-[#39ff14]/10 hover:bg-[#39ff14]/20 text-[#39ff14] transition cursor-pointer"
        >
          <span className="w-2 h-2 rounded-full bg-[#39ff14] shadow-[0_0_8px_#39ff14] animate-pulse" />
          <span className="font-bold tracking-wider">{agent.name}</span>
          <CyberBadge text={`LVL ${currentLevelInfo.level}`} color="green" size="xs" />
        </button>

        {/* XP Progress Bar */}
        <div className="hidden lg:flex items-center space-x-2 bg-[#0a121e] px-2 py-0.5 rounded border border-[#00f0ff]/20">
          <span className="text-[10px] text-gray-400">XP: {agent.xp} / {currentLevelInfo.nextLevelXp}</span>
          <div className="w-20 h-1.5 bg-[#050508] rounded-full overflow-hidden border border-[#00f0ff]/30">
            <div 
              className="h-full bg-gradient-to-r from-[#00f0ff] to-[#39ff14] transition-all duration-500 shadow-[0_0_8px_#39ff14]"
              style={{ width: `${currentLevelInfo.percentage}%` }}
            />
          </div>
        </div>
      </div>

      {/* Center: Realtime Hardware Metrics */}
      <div className="hidden md:flex items-center space-x-4 text-[11px] text-gray-300">
        <div className="flex items-center space-x-1.5">
          <span className="text-gray-500">CPU:</span>
          <span className={`font-semibold ${cpuLoad > 70 ? 'text-[#ff007f]' : 'text-[#39ff14]'}`}>{cpuLoad}%</span>
          <div className="w-10 h-1.5 bg-[#050508] rounded overflow-hidden border border-gray-700">
            <div className="h-full bg-[#39ff14]" style={{ width: `${cpuLoad}%` }} />
          </div>
        </div>

        <div className="flex items-center space-x-1.5">
          <span className="text-gray-500">RAM:</span>
          <span className="font-semibold text-[#00f0ff]">{ramLoad}%</span>
          <div className="w-10 h-1.5 bg-[#050508] rounded overflow-hidden border border-gray-700">
            <div className="h-full bg-[#00f0ff]" style={{ width: `${ramLoad}%` }} />
          </div>
        </div>

        <div className="flex items-center space-x-1.5 text-gray-400">
          <span className="text-gray-500">NET:</span>
          <span className="text-gray-200">{netSpeed} KB/s</span>
        </div>
      </div>

      {/* Right: Quick Toggles & World Clock */}
      <div className="flex items-center space-x-2">
        {/* Matrix Effect Toggle */}
        <button
          onClick={toggleMatrixRain}
          title="Toggle Matrix Code Rain Overlay"
          className={`px-2 py-0.5 rounded border text-[11px] font-mono transition flex items-center space-x-1 ${
            matrixRainActive 
              ? 'bg-[#39ff14]/20 border-[#39ff14] text-[#39ff14] shadow-[0_0_10px_rgba(57,255,20,0.5)]' 
              : 'bg-[#0a121e] border-[#00f0ff]/30 text-gray-400 hover:text-[#00f0ff]'
          }`}
        >
          <CyberIcon name="matrix" className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">MATRIX</span>
        </button>

        {/* Neural Music & Focus Rain Audio Toggles */}
        <button
          onClick={toggleMusic}
          title="Toggle Neural Beats Music"
          className={`p-1 rounded border transition ${
            isPlayingMusic 
              ? 'bg-[#00f0ff]/20 border-[#00f0ff] text-[#00f0ff] animate-pulse shadow-[0_0_8px_#00f0ff]' 
              : 'bg-[#0a121e] border-gray-700 text-gray-400 hover:text-[#00f0ff]'
          }`}
        >
          <CyberIcon name="music" className="w-3.5 h-3.5" />
        </button>

        <button
          onClick={toggleRain}
          title="Toggle Cyber Storm Rain Ambient Noise"
          className={`p-1 rounded border transition ${
            isPlayingRain 
              ? 'bg-[#39ff14]/20 border-[#39ff14] text-[#39ff14] shadow-[0_0_8px_#39ff14]' 
              : 'bg-[#0a121e] border-gray-700 text-gray-400 hover:text-[#39ff14]'
          }`}
        >
          <CyberIcon name="rain" className="w-3.5 h-3.5" />
        </button>

        {/* Digital Clock */}
        <div className="px-2 py-0.5 rounded bg-[#0a121e] border border-[#00f0ff]/30 text-[#00f0ff] font-bold tracking-wider text-[11px] shadow-[0_0_8px_rgba(0,240,255,0.2)]">
          {time || '00:00:00 UTC'}
        </div>
      </div>
    </header>
  );
};

import React, { useState, useEffect } from 'react';
import { useOS } from '../../context/OSContext';
import { CyberIcon } from '../ui/CyberIcon';
import { CyberBadge } from '../ui/CyberBadge';

export const SystemMonitor = () => {
  const { openWindows, closeWindow } = useOS();
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    const logEvents = [
      'QUANTUM ENCRYPTION SHIELD: 100% INTEGRITY',
      'NEURAL BEATS AUDIO BUFFER: SYNCHRONIZED',
      'FIREWALL PARALLEL PROXIES: 8 ACTIVE',
      'MEMORY HEAP CLEANUP: EXECUTED',
      'LOCAL STORAGE SYNC: COMPLETE',
    ];

    const interval = setInterval(() => {
      const randomEvt = logEvents[Math.floor(Math.random() * logEvents.length)];
      const timestamp = new Date().toLocaleTimeString();
      setLogs(prev => [`[${timestamp}] ${randomEvt}`, ...prev.slice(0, 7)]);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-full flex flex-col font-mono text-xs">
      {/* Module Header Toolbar */}
      <div className="flex items-center justify-between pb-3 border-b border-[#00f0ff]/30 mb-3">
        <div>
          <h2 className="text-base font-bold text-gray-100 uppercase tracking-widest flex items-center space-x-2">
            <CyberIcon name="cpu" className="w-5 h-5 text-[#39ff14]" />
            <span>SYSTEM MONITOR // PROCESS MANAGER</span>
          </h2>
          <p className="text-[11px] text-gray-400">Real-time hardware telemetry and task control center.</p>
        </div>
      </div>

      <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4 overflow-y-auto pr-1">
        {/* Active Open Windows Process List */}
        <div className="bg-[#0a121e]/80 rounded border border-[#00f0ff]/20 p-3 flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-gray-200 tracking-wider mb-2 flex items-center justify-between">
              <span>ACTIVE OS PROCESSES</span>
              <CyberBadge text={`${openWindows.length} RUNNING`} color="cyan" size="xs" />
            </h3>

            <div className="space-y-2">
              {openWindows.map(w => (
                <div key={w.id} className="p-2 bg-[#050508] rounded border border-gray-800 flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <CyberIcon name={w.icon} className="w-4 h-4 text-[#39ff14]" />
                    <span className="font-bold text-gray-200">{w.title}</span>
                  </div>
                  <button
                    onClick={() => closeWindow(w.id)}
                    className="px-2 py-0.5 rounded border border-[#ff007f]/40 bg-[#ff007f]/10 text-[#ff007f] hover:bg-[#ff007f]/30 text-[10px]"
                  >
                    KILL
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Live Event Telemetry Stream */}
        <div className="bg-[#0a121e]/80 rounded border border-[#00f0ff]/20 p-3 flex flex-col">
          <h3 className="font-bold text-gray-200 tracking-wider mb-2">SYSTEM LOG TELEMETRY</h3>
          <div className="flex-1 bg-[#050508] rounded border border-[#00f0ff]/20 p-3 overflow-y-auto space-y-1 font-mono text-[10px] text-[#39ff14]">
            {logs.map((log, idx) => (
              <div key={idx} className="leading-tight">{log}</div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

import React from 'react';
import { useOS } from '../../context/OSContext';
import { CyberIcon } from '../ui/CyberIcon';
import { CyberBadge } from '../ui/CyberBadge';
import { RANKS } from '../../utils/storage';

export const AgentProfile = () => {
  const { agent, currentLevelInfo, missions, notes } = useOS();

  const completedMissions = missions.filter(m => m.columnId === 'COMPLETED').length;

  return (
    <div className="h-full flex flex-col font-mono text-xs">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-[#00f0ff]/30 mb-3">
        <div>
          <h2 className="text-base font-bold text-gray-100 uppercase tracking-widest flex items-center space-x-2">
            <CyberIcon name="badge" className="w-5 h-5 text-[#39ff14]" />
            <span>AGENT DOSSIER // SECURITY CLEARANCE RANK</span>
          </h2>
          <p className="text-[11px] text-gray-400">Agent profile summary, XP level progression, and security privileges.</p>
        </div>
      </div>

      {/* Main Grid */}
      <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-4 overflow-y-auto pr-1">
        {/* Left Dossier Card */}
        <div className="bg-[#0a121e]/90 rounded border border-[#00f0ff]/30 p-4 flex flex-col items-center text-center justify-between">
          <div className="w-24 h-24 rounded border-2 border-[#39ff14] bg-[#050508] overflow-hidden shadow-[0_0_15px_rgba(57,255,20,0.3)] mb-3 flex items-center justify-center">
            {agent.avatarUrl ? (
              <img src={agent.avatarUrl} alt="Avatar" className="w-full h-full object-cover" />
            ) : (
              <CyberIcon name="avatar" className="w-12 h-12 text-[#00f0ff]" />
            )}
          </div>

          <h3 className="font-bold text-gray-100 text-sm uppercase tracking-wider">{agent.name}</h3>
          <div className="text-[#39ff14] text-[11px] font-bold mb-1">{agent.callsign}</div>
          <CyberBadge text={`RANK ${currentLevelInfo.level} - ${currentLevelInfo.title}`} color="green" />

          <div className="mt-4 w-full pt-3 border-t border-gray-800 space-y-1.5 text-left text-[11px]">
            <div><span className="text-gray-500">SECTOR:</span> <span className="text-gray-200">{agent.department}</span></div>
            <div><span className="text-gray-500">CLEARANCE:</span> <span className="text-[#39ff14]">{agent.clearance}</span></div>
            <div><span className="text-gray-500">TOTAL XP:</span> <span className="text-[#00f0ff] font-bold">{agent.xp} XP</span></div>
          </div>
        </div>

        {/* Right Rank Progression Tiers */}
        <div className="md:col-span-2 bg-[#0a121e]/80 rounded border border-[#00f0ff]/20 p-4 flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-gray-200 tracking-wider mb-3">SECURITY RANK PROGRESSION TIERS</h3>
            
            <div className="space-y-2">
              {RANKS.map(r => {
                const isUnlocked = agent.xp >= r.minXp;
                const isCurrent = currentLevelInfo.level === r.level;
                return (
                  <div
                    key={r.level}
                    className={`p-2.5 rounded border flex items-center justify-between transition ${
                      isCurrent
                        ? 'border-[#39ff14] bg-[#39ff14]/15 text-[#39ff14] shadow-[0_0_10px_rgba(57,255,20,0.3)]'
                        : isUnlocked
                        ? 'border-[#00f0ff]/40 bg-[#00f0ff]/5 text-gray-200'
                        : 'border-gray-900 bg-[#050508]/60 text-gray-600'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <span className={`w-2 h-2 rounded-full ${isUnlocked ? 'bg-[#39ff14]' : 'bg-gray-700'}`} />
                      <div>
                        <span className="font-bold">LVL {r.level}: {r.title}</span>
                        <span className="ml-2 text-[10px] opacity-70">({r.minXp} XP required)</span>
                      </div>
                    </div>
                    {isCurrent ? (
                      <span className="text-[10px] font-bold uppercase tracking-widest">[ACTIVE RANK]</span>
                    ) : isUnlocked ? (
                      <span className="text-[10px] text-[#39ff14]">UNLOCKED ✓</span>
                    ) : (
                      <span className="text-[10px] text-gray-600">LOCKED 🔒</span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Quick Accomplishment Stats */}
          <div className="mt-4 pt-3 border-t border-gray-800 grid grid-cols-2 gap-3 text-center">
            <div className="p-2 bg-[#050508] rounded border border-[#00f0ff]/20">
              <div className="text-[10px] text-gray-500">MISSIONS COMPLETED</div>
              <div className="font-bold text-sm text-[#39ff14]">{completedMissions}</div>
            </div>
            <div className="p-2 bg-[#050508] rounded border border-[#00f0ff]/20">
              <div className="text-[10px] text-gray-500">CLASSIFIED INTEL FILES</div>
              <div className="font-bold text-sm text-[#00f0ff]">{notes.length}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

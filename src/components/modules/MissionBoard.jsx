import React, { useState } from 'react';
import { useOS } from '../../context/OSContext';
import { CyberIcon } from '../ui/CyberIcon';
import { CyberBadge } from '../ui/CyberBadge';

export const MissionBoard = () => {
  const { missions, addMission, moveMission, deleteMission } = useOS();
  const [showAddModal, setShowAddModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newPriority, setNewPriority] = useState('HIGH');
  const [newXp, setNewXp] = useState(100);

  const columns = [
    { id: 'ASSIGNED', title: 'ASSIGNED MISSIONS', color: 'cyan' },
    { id: 'IN_PROGRESS', title: 'IN PROGRESS', color: 'yellow' },
    { id: 'COMPLETED', title: 'COMPLETED', color: 'green' },
  ];

  const handleCreateMission = (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    addMission({
      title: newTitle,
      description: newDesc,
      priority: newPriority,
      rewardXp: newXp,
    });
    setNewTitle('');
    setNewDesc('');
    setShowAddModal(false);
  };

  const getPriorityColor = (p) => {
    switch (p) {
      case 'CRITICAL': return 'red';
      case 'HIGH': return 'pink';
      case 'MEDIUM': return 'cyan';
      default: return 'green';
    }
  };

  return (
    <div className="h-full flex flex-col font-mono text-xs">
      {/* Module Header Toolbar */}
      <div className="flex items-center justify-between pb-3 border-b border-[#00f0ff]/30 mb-4">
        <div>
          <h2 className="text-base font-bold text-gray-100 uppercase tracking-widest flex items-center space-x-2">
            <CyberIcon name="kanban" className="w-5 h-5 text-[#39ff14]" />
            <span>MISSION BOARD // KANBAN SUITE</span>
          </h2>
          <p className="text-[11px] text-gray-400">Complete missions to earn XP and advance Agent Security Rank.</p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="px-3 py-1.5 rounded border border-[#39ff14] bg-[#39ff14]/15 hover:bg-[#39ff14]/30 text-[#39ff14] font-bold transition flex items-center space-x-1.5 cursor-pointer shadow-[0_0_10px_rgba(57,255,20,0.3)]"
        >
          <span>+ NEW MISSION</span>
        </button>
      </div>

      {/* Columns Container */}
      <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-4 overflow-y-auto pr-1">
        {columns.map(col => {
          const colMissions = missions.filter(m => m.columnId === col.id);
          return (
            <div 
              key={col.id}
              className="flex flex-col bg-[#0a121e]/80 rounded border border-[#00f0ff]/20 p-3 h-full overflow-hidden"
            >
              {/* Column Header */}
              <div className="flex items-center justify-between pb-2 mb-3 border-b border-[#00f0ff]/20">
                <span className="font-bold text-gray-200 tracking-wider text-xs flex items-center space-x-2">
                  <span className={`w-2 h-2 rounded-full ${col.id === 'COMPLETED' ? 'bg-[#39ff14]' : col.id === 'IN_PROGRESS' ? 'bg-[#ffe600]' : 'bg-[#00f0ff]'}`} />
                  <span>{col.title}</span>
                </span>
                <span className="text-[10px] bg-[#050508] px-2 py-0.5 rounded border border-[#00f0ff]/20 text-gray-400 font-bold">
                  {colMissions.length}
                </span>
              </div>

              {/* Cards Scrollable Area */}
              <div className="flex-1 overflow-y-auto space-y-3 pr-1">
                {colMissions.length === 0 ? (
                  <div className="p-4 border border-dashed border-gray-800 rounded text-center text-gray-600 text-[11px]">
                    No active operations in this queue.
                  </div>
                ) : (
                  colMissions.map(m => (
                    <div 
                      key={m.id}
                      className="p-3 bg-[#050508]/90 rounded border border-[#00f0ff]/30 hover:border-[#39ff14] transition-all shadow-[0_0_10px_rgba(0,0,0,0.5)] group relative"
                    >
                      {/* Priority Tag & XP Badge */}
                      <div className="flex items-center justify-between mb-2">
                        <CyberBadge text={m.priority} color={getPriorityColor(m.priority)} size="xs" />
                        <span className="text-[10px] text-[#39ff14] font-bold bg-[#39ff14]/10 px-1.5 py-0.5 rounded border border-[#39ff14]/30">
                          +{m.rewardXp} XP
                        </span>
                      </div>

                      {/* Card Content */}
                      <h4 className="font-bold text-gray-100 text-sm mb-1 group-hover:text-[#00f0ff]">{m.title}</h4>
                      <p className="text-gray-400 text-[11px] mb-3 line-clamp-2">{m.description}</p>

                      {/* Action Controls */}
                      <div className="flex items-center justify-between pt-2 border-t border-gray-800 text-[10px]">
                        <button
                          onClick={() => deleteMission(m.id)}
                          className="text-gray-600 hover:text-[#ff007f] transition"
                          title="Abort Mission"
                        >
                          ABORT
                        </button>

                        <div className="flex items-center space-x-1">
                          {m.columnId !== 'ASSIGNED' && (
                            <button
                              onClick={() => moveMission(m.id, m.columnId === 'COMPLETED' ? 'IN_PROGRESS' : 'ASSIGNED')}
                              className="px-2 py-0.5 rounded border border-gray-700 bg-gray-900 hover:border-[#00f0ff] text-gray-300 transition"
                            >
                              &lt; BACK
                            </button>
                          )}
                          {m.columnId !== 'COMPLETED' && (
                            <button
                              onClick={() => moveMission(m.id, m.columnId === 'ASSIGNED' ? 'IN_PROGRESS' : 'COMPLETED')}
                              className="px-2 py-0.5 rounded border border-[#39ff14]/40 bg-[#39ff14]/10 text-[#39ff14] hover:bg-[#39ff14]/30 transition font-bold"
                            >
                              {m.columnId === 'ASSIGNED' ? 'START &gt;' : 'COMPLETE ✓'}
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Create Mission Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-[#050508]/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-[#0a121e] border border-[#00f0ff] p-5 rounded-lg shadow-[0_0_30px_rgba(0,240,255,0.3)]">
            <h3 className="text-base font-bold text-[#00f0ff] uppercase tracking-wider mb-4 border-b border-[#00f0ff]/30 pb-2">
              ASSIGN NEW OPERATION
            </h3>

            <form onSubmit={handleCreateMission} className="space-y-3">
              <div>
                <label className="block text-gray-400 text-[11px] mb-1">MISSION TITLE</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Infiltrate Node Bravo"
                  className="w-full bg-[#050508] border border-[#00f0ff]/30 rounded p-2 text-gray-100 focus:border-[#39ff14] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-gray-400 text-[11px] mb-1">DIRECTIVE DETAILS</label>
                <textarea
                  rows="3"
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  placeholder="Operation details and target specifics..."
                  className="w-full bg-[#050508] border border-[#00f0ff]/30 rounded p-2 text-gray-100 focus:border-[#39ff14] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-gray-400 text-[11px] mb-1">PRIORITY</label>
                  <select
                    value={newPriority}
                    onChange={(e) => setNewPriority(e.target.value)}
                    className="w-full bg-[#050508] border border-[#00f0ff]/30 rounded p-2 text-gray-100 focus:border-[#39ff14] focus:outline-none"
                  >
                    <option value="CRITICAL">CRITICAL</option>
                    <option value="HIGH">HIGH</option>
                    <option value="MEDIUM">MEDIUM</option>
                    <option value="LOW">LOW</option>
                  </select>
                </div>

                <div>
                  <label className="block text-gray-400 text-[11px] mb-1">XP REWARD</label>
                  <input
                    type="number"
                    min="10"
                    max="500"
                    value={newXp}
                    onChange={(e) => setNewXp(e.target.value)}
                    className="w-full bg-[#050508] border border-[#00f0ff]/30 rounded p-2 text-gray-100 focus:border-[#39ff14] focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end space-x-2 pt-3 border-t border-[#00f0ff]/30">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-3 py-1.5 rounded border border-gray-700 text-gray-400 hover:text-gray-200"
                >
                  CANCEL
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded border border-[#39ff14] bg-[#39ff14]/20 text-[#39ff14] hover:bg-[#39ff14]/40 font-bold"
                >
                  CONFIRM ASSIGNMENT
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

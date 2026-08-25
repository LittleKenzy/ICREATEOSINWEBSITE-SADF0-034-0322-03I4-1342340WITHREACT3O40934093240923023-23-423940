import React, { useState, useRef } from 'react';
import { useOS } from '../../context/OSContext';
import { CyberIcon } from '../ui/CyberIcon';
import { CyberBadge } from '../ui/CyberBadge';

export const AvatarCreator = () => {
  const { agent, updateAgentProfile, currentLevelInfo, addNotification } = useOS();

  const [callsign, setCallsign] = useState(agent.callsign || 'CYBER-PHANTOM');
  const [department, setDepartment] = useState(agent.department || 'COVERT NET-SEC');
  const [hudFilter, setHudFilter] = useState('matrix'); // 'matrix' | 'cyan' | 'glitch' | 'target'
  const [customImage, setCustomImage] = useState(agent.avatarUrl || null);

  const cardRef = useRef(null);

  // Preset cyber avatars if user has not uploaded custom image
  const presets = [
    { id: 'p1', label: 'CYBER NETRUNNER', color: '#39ff14' },
    { id: 'p2', label: 'MATRIX OPERATIVE', color: '#00f0ff' },
    { id: 'p3', label: 'GHOST SENTINEL', color: '#ff007f' },
  ];

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setCustomImage(event.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSyncProfile = () => {
    updateAgentProfile({
      callsign,
      department,
      avatarUrl: customImage,
      hudFilter,
    });
  };

  const handleExportCardPng = () => {
    // Generate simple dynamic SVG/Data URL PNG card snapshot
    const canvas = document.createElement('canvas');
    canvas.width = 450;
    canvas.height = 280;
    const ctx = canvas.getContext('2d');

    // Background
    ctx.fillStyle = '#050508';
    ctx.fillRect(0, 0, 450, 280);

    // Border
    ctx.strokeStyle = hudFilter === 'matrix' ? '#39ff14' : '#00f0ff';
    ctx.lineWidth = 4;
    ctx.strokeRect(10, 10, 430, 260);

    // Text Header
    ctx.fillStyle = '#00f0ff';
    ctx.font = 'bold 16px "JetBrains Mono", monospace';
    ctx.fillText(`CYBER-AGENT OS // ID CARD`, 30, 45);

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 20px "JetBrains Mono", monospace';
    ctx.fillText(agent.name, 30, 80);

    ctx.fillStyle = '#39ff14';
    ctx.font = '14px "JetBrains Mono", monospace';
    ctx.fillText(`CALLSIGN: ${callsign}`, 30, 110);
    ctx.fillText(`DEPT: ${department}`, 30, 135);
    ctx.fillText(`CLEARANCE: ${agent.clearance}`, 30, 160);
    ctx.fillText(`RANK: LVL ${currentLevelInfo.level} - ${currentLevelInfo.title}`, 30, 185);

    const link = document.createElement('a');
    link.download = `AGENT_ID_${agent.name}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();

    addNotification('ID CARD GENERATED', 'Downloaded Agent ID Card PNG artifact.', 'success');
  };

  return (
    <div className="h-full flex flex-col font-mono text-xs">
      {/* Module Header Toolbar */}
      <div className="flex items-center justify-between pb-3 border-b border-[#00f0ff]/30 mb-3">
        <div>
          <h2 className="text-base font-bold text-gray-100 uppercase tracking-widest flex items-center space-x-2">
            <CyberIcon name="avatar" className="w-5 h-5 text-[#ff007f]" />
            <span>CYBER-AVATAR CREATOR // HUD CARD ENGINE</span>
          </h2>
          <p className="text-[11px] text-gray-400">Design sci-fi HUD photo identity card and sync with global OS profile.</p>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={handleExportCardPng}
            className="px-3 py-1.5 rounded border border-[#00f0ff]/40 bg-[#00f0ff]/10 hover:bg-[#00f0ff]/25 text-[#00f0ff] font-bold transition flex items-center space-x-1 cursor-pointer"
          >
            <span>DOWNLOAD PNG</span>
          </button>
          <button
            onClick={handleSyncProfile}
            className="px-3 py-1.5 rounded border border-[#39ff14] bg-[#39ff14]/20 hover:bg-[#39ff14]/35 text-[#39ff14] font-bold transition flex items-center space-x-1.5 cursor-pointer shadow-[0_0_10px_rgba(57,255,20,0.4)]"
          >
            <span>SYNC TO OS PROFILE ✓</span>
          </button>
        </div>
      </div>

      {/* Main Studio Grid */}
      <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-5 overflow-y-auto pr-1">
        {/* Left: Interactive Preview Identity Card */}
        <div className="flex flex-col items-center justify-center p-4 bg-[#0a121e]/90 rounded border border-[#00f0ff]/30 relative overflow-hidden">
          {/* Glowing HUD Card Frame */}
          <div 
            ref={cardRef}
            className="w-full max-w-sm bg-[#050508] border-2 rounded-lg p-5 relative overflow-hidden shadow-[0_0_30px_rgba(0,240,255,0.25)] transition-all"
            style={{
              borderColor: hudFilter === 'matrix' ? '#39ff14' : hudFilter === 'glitch' ? '#ff007f' : '#00f0ff'
            }}
          >
            {/* HUD Corner Tech Lines */}
            <span className="absolute top-1 left-1 w-4 h-4 border-t-2 border-l-2 border-current" />
            <span className="absolute top-1 right-1 w-4 h-4 border-t-2 border-r-2 border-current" />
            <span className="absolute bottom-1 left-1 w-4 h-4 border-b-2 border-l-2 border-current" />
            <span className="absolute bottom-1 right-1 w-4 h-4 border-b-2 border-r-2 border-current" />

            {/* Top Card Header */}
            <div className="flex items-center justify-between pb-2 border-b border-gray-800 mb-4">
              <div className="flex items-center space-x-2">
                <CyberIcon name="shield" className="w-4 h-4 text-[#39ff14]" />
                <span className="font-bold text-gray-200 tracking-widest text-xs">CYBER SEC-ID</span>
              </div>
              <CyberBadge text={`RANK ${currentLevelInfo.level}`} color="green" size="xs" />
            </div>

            {/* Avatar Photo Frame with HUD Overlay */}
            <div className="flex items-start space-x-4">
              <div className="relative w-28 h-32 rounded border border-[#00f0ff]/40 bg-[#0a121e] overflow-hidden shrink-0 flex items-center justify-center group">
                {customImage ? (
                  <img src={customImage} alt="Avatar" className="w-full h-full object-cover" />
                ) : (
                  <div className="flex flex-col items-center justify-center text-gray-500 text-[10px]">
                    <CyberIcon name="avatar" className="w-12 h-12 text-[#00f0ff]/50 mb-1" />
                    <span>NO PHOTO</span>
                  </div>
                )}

                {/* HUD Filter Overlays */}
                {hudFilter === 'matrix' && (
                  <div className="absolute inset-0 bg-[#39ff14]/15 crt-scanlines pointer-events-none mix-blend-overlay border border-[#39ff14]/40" />
                )}
                {hudFilter === 'cyan' && (
                  <div className="absolute inset-0 bg-[#00f0ff]/20 pointer-events-none border border-[#00f0ff]/50" />
                )}
                {hudFilter === 'glitch' && (
                  <div className="absolute inset-0 bg-[#ff007f]/20 animate-pulse pointer-events-none border border-[#ff007f]" />
                )}
                {hudFilter === 'target' && (
                  <div className="absolute inset-0 border-2 border-[#39ff14] rounded-full scale-75 animate-ping pointer-events-none opacity-40" />
                )}
              </div>

              {/* Identity Metadata */}
              <div className="flex-1 space-y-1.5 text-[11px]">
                <div>
                  <div className="text-gray-500 text-[9px]">AGENT NAME</div>
                  <div className="font-bold text-gray-100 uppercase">{agent.name}</div>
                </div>
                <div>
                  <div className="text-gray-500 text-[9px]">CALLSIGN</div>
                  <div className="font-semibold text-[#39ff14]">{callsign}</div>
                </div>
                <div>
                  <div className="text-gray-500 text-[9px]">DEPARTMENT</div>
                  <div className="text-[#00f0ff]">{department}</div>
                </div>
                <div>
                  <div className="text-gray-500 text-[9px]">TITLE</div>
                  <div className="text-gray-300 font-bold">{currentLevelInfo.title}</div>
                </div>
              </div>
            </div>

            {/* Card Barcode Footer */}
            <div className="mt-4 pt-2 border-t border-gray-800 flex items-center justify-between text-[9px] text-gray-500">
              <div className="tracking-widest font-bold text-[#00f0ff]">[||||| ||| |||| |||||]</div>
              <div>CLEARANCE: LEVEL 5</div>
            </div>
          </div>
        </div>

        {/* Right: Controls & Customizer */}
        <div className="flex flex-col bg-[#0a121e]/80 rounded border border-[#00f0ff]/20 p-4 space-y-4 overflow-y-auto">
          {/* Photo Source Selector */}
          <div>
            <label className="block text-gray-300 font-bold mb-2">1. PHOTO SOURCE</label>
            <div className="flex items-center space-x-2">
              <label className="flex-1 px-3 py-2 rounded border border-[#00f0ff]/40 bg-[#050508] text-center text-[#00f0ff] font-bold cursor-pointer hover:border-[#39ff14] transition">
                <span>UPLOAD CUSTOM IMAGE</span>
                <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
              </label>
              {customImage && (
                <button
                  onClick={() => setCustomImage(null)}
                  className="px-3 py-2 rounded border border-gray-700 bg-gray-900 text-gray-400 hover:text-white"
                >
                  CLEAR
                </button>
              )}
            </div>
          </div>

          {/* HUD Filter Overlay Selection */}
          <div>
            <label className="block text-gray-300 font-bold mb-2">2. HUD MATRIX FILTER</label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'matrix', name: 'MATRIX GREEN SCAN', color: '#39ff14' },
                { id: 'cyan', name: 'CYBER CYAN RETICLE', color: '#00f0ff' },
                { id: 'glitch', name: 'GLITCH CHROMATIC', color: '#ff007f' },
                { id: 'target', name: 'NEURAL TARGETING', color: '#ffe600' },
              ].map(f => (
                <button
                  key={f.id}
                  onClick={() => setHudFilter(f.id)}
                  className={`p-2 rounded border text-left font-bold text-[10px] transition ${
                    hudFilter === f.id
                      ? 'border-[#39ff14] bg-[#39ff14]/15 text-[#39ff14] shadow-[0_0_10px_rgba(57,255,20,0.3)]'
                      : 'border-gray-800 bg-[#050508] text-gray-400 hover:border-gray-600'
                  }`}
                >
                  {f.name}
                </button>
              ))}
            </div>
          </div>

          {/* Metadata Controls */}
          <div>
            <label className="block text-gray-300 font-bold mb-2">3. DOSSIER METADATA</label>
            <div className="space-y-3">
              <div>
                <label className="block text-gray-500 text-[10px] mb-1">CALLSIGN SIGNATURE</label>
                <input
                  type="text"
                  value={callsign}
                  onChange={(e) => setCallsign(e.target.value)}
                  className="w-full bg-[#050508] border border-[#00f0ff]/30 rounded p-2 text-gray-100 focus:border-[#39ff14] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-gray-500 text-[10px] mb-1">DEPARTMENT SECTOR</label>
                <input
                  type="text"
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  className="w-full bg-[#050508] border border-[#00f0ff]/30 rounded p-2 text-gray-100 focus:border-[#39ff14] focus:outline-none"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

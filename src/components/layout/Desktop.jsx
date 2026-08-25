import React from 'react';
import { useOS, APPS } from '../../context/OSContext';
import { TopStatusBar } from './TopStatusBar';
import { BottomTaskbar } from './BottomTaskbar';
import { DesktopIcon } from '../windowmanager/DesktopIcon';
import { WindowFrame } from '../windowmanager/WindowFrame';
import { MatrixRain } from '../ui/MatrixRain';

// Modules mapping
import { MissionBoard } from '../modules/MissionBoard';
import { EncryptedNotes } from '../modules/EncryptedNotes';
import { AvatarCreator } from '../modules/AvatarCreator';
import { NeuralBeats } from '../modules/NeuralBeats';
import { CyberTerminal } from '../modules/CyberTerminal';
import { SystemMonitor } from '../modules/SystemMonitor';
import { AgentProfile } from '../modules/AgentProfile';

export const Desktop = () => {
  const { openWindows, matrixRainActive, missions } = useOS();

  const activeMissionsCount = missions.filter(m => m.columnId !== 'COMPLETED').length;

  const renderModuleContent = (appId) => {
    switch (appId) {
      case 'mission_board':
        return <MissionBoard />;
      case 'encrypted_notes':
        return <EncryptedNotes />;
      case 'avatar_creator':
        return <AvatarCreator />;
      case 'neural_beats':
        return <NeuralBeats />;
      case 'terminal':
        return <CyberTerminal />;
      case 'system_monitor':
        return <SystemMonitor />;
      case 'agent_profile':
        return <AgentProfile />;
      default:
        return <div>Module component loading error...</div>;
    }
  };

  return (
    <div className="relative h-screen w-screen bg-[#050508] bg-hex-grid flex flex-col justify-between overflow-hidden select-none font-mono">
      {/* Matrix Code Rain Canvas Overlay */}
      {matrixRainActive && <MatrixRain opacity={0.75} />}

      {/* CRT Scanline FX */}
      <div className="absolute inset-0 crt-scanlines pointer-events-none opacity-40 z-10" />

      {/* Top Status Bar */}
      <TopStatusBar />

      {/* Main Desktop Space */}
      <main className="relative flex-1 p-4 overflow-hidden z-20">
        {/* Desktop Icons Grid */}
        <div className="grid grid-flow-col grid-rows-6 gap-4 auto-cols-max z-0">
          <DesktopIcon 
            appId="mission_board" 
            title="Mission Board" 
            icon="kanban" 
            badgeText={activeMissionsCount > 0 ? `${activeMissionsCount} TASKS` : null}
          />
          <DesktopIcon appId="encrypted_notes" title="Encrypted Vault" icon="note" />
          <DesktopIcon appId="avatar_creator" title="Avatar Creator" icon="avatar" />
          <DesktopIcon appId="neural_beats" title="Neural Beats" icon="music" />
          <DesktopIcon appId="terminal" title="Cyber Terminal" icon="terminal" />
          <DesktopIcon appId="system_monitor" title="Sys Monitor" icon="cpu" />
          <DesktopIcon appId="agent_profile" title="Agent Dossier" icon="badge" />
        </div>

        {/* Windows Manager Container */}
        {openWindows.map(win => (
          <WindowFrame key={win.id} window={win}>
            {renderModuleContent(win.id)}
          </WindowFrame>
        ))}
      </main>

      {/* Bottom Taskbar */}
      <BottomTaskbar />
    </div>
  );
};

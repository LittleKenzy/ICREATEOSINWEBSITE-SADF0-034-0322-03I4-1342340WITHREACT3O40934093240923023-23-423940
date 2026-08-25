import React, { useState, useEffect, useRef } from 'react';
import { useOS, APPS } from '../../context/OSContext';
import { CyberIcon } from '../ui/CyberIcon';
import { playSound } from '../../utils/soundFX';

export const CyberTerminal = () => {
  const { 
    agent, 
    currentLevelInfo, 
    addXP, 
    toggleMatrixRain, 
    openWindow, 
    addMission, 
    addNote, 
    missions,
    notes,
    themeMode,
    setThemeMode
  } = useOS();

  const [inputVal, setInputVal] = useState('');
  const [history, setHistory] = useState([
    { type: 'banner', text: 'CYBER-AGENT TERMINAL CLI v3.08 [ONLINE]' },
    { type: 'system', text: 'Type "/help" for system command manifest.' }
  ]);
  const [cmdHistory, setCmdHistory] = useState([]);
  const [historyIdx, setHistoryIdx] = useState(-1);

  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const handleCommand = (cmdStr) => {
    const trimmed = cmdStr.trim();
    if (!trimmed) return;

    // Add to input history
    setCmdHistory(prev => [trimmed, ...prev]);
    setHistoryIdx(-1);

    // Append user input entry
    const newEntries = [{ type: 'user', text: `agent@cyber-os:~$ ${trimmed}` }];

    const parts = trimmed.split(' ');
    const cmd = parts[0].toLowerCase();
    const args = parts.slice(1).join(' ');

    switch (cmd) {
      case '/help':
        newEntries.push({
          type: 'system',
          text: `CYBER-AGENT OS COMMAND MANIFEST:
  /help           - Display list of terminal commands
  /clear          - Clear console output screen
  /agent          - Display current Agent Dossier, Rank & XP statistics
  /matrix         - Toggle matrix green code falling animation overlay
  /open <app>     - Launch OS App (kanban | notes | avatar | beats | sys | profile)
  /task <title>   - Quickly assign a new Mission Board task
  /note <title>   - Quickly create a new Encrypted Vault note
  /xp <amount>    - Award XP bonus to Agent Profile
  /sys            - View real-time hardware & core metrics
  /whoami         - Print active session credentials`
        });
        break;

      case '/clear':
        setHistory([]);
        setInputVal('');
        return;

      case '/agent':
      case '/whoami':
        newEntries.push({
          type: 'success',
          text: `--- AGENT DOSSIER REPORT ---
NAME: ${agent.name}
CALLSIGN: ${agent.callsign}
DEPARTMENT: ${agent.department}
CLEARANCE: ${agent.clearance}
SECURITY RANK: LVL ${currentLevelInfo.level} - ${currentLevelInfo.title}
CURRENT XP: ${agent.xp} / ${currentLevelInfo.nextLevelXp} (${currentLevelInfo.percentage}%)`
        });
        break;

      case '/matrix':
        toggleMatrixRain();
        newEntries.push({
          type: 'matrix',
          text: 'Matrix green code falling animation toggled.'
        });
        break;

      case '/open': {
        const appKey = args.toLowerCase();
        if (appKey.includes('kanban') || appKey.includes('mission') || appKey.includes('task')) {
          openWindow('MISSION_BOARD');
          newEntries.push({ type: 'system', text: 'Launched Mission Board (Kanban).' });
        } else if (appKey.includes('note') || appKey.includes('vault')) {
          openWindow('ENCRYPTED_NOTES');
          newEntries.push({ type: 'system', text: 'Launched Encrypted Notes Vault.' });
        } else if (appKey.includes('avatar') || appKey.includes('hud')) {
          openWindow('AVATAR_CREATOR');
          newEntries.push({ type: 'system', text: 'Launched Cyber Avatar Creator.' });
        } else if (appKey.includes('beat') || appKey.includes('music') || appKey.includes('audio')) {
          openWindow('NEURAL_BEATS');
          newEntries.push({ type: 'system', text: 'Launched Neural Beats Audio Suite.' });
        } else if (appKey.includes('sys') || appKey.includes('monitor') || appKey.includes('cpu')) {
          openWindow('SYSTEM_MONITOR');
          newEntries.push({ type: 'system', text: 'Launched System Monitor.' });
        } else if (appKey.includes('profile') || appKey.includes('dossier')) {
          openWindow('AGENT_PROFILE');
          newEntries.push({ type: 'system', text: 'Launched Agent Dossier.' });
        } else {
          newEntries.push({ type: 'error', text: `Unknown app identifier: "${args}". Valid: kanban, notes, avatar, beats, sys, profile` });
        }
        break;
      }

      case '/task':
        if (!args) {
          newEntries.push({ type: 'error', text: 'Usage: /task <title of mission>' });
        } else {
          addMission({ title: args, priority: 'HIGH', rewardXp: 100 });
          newEntries.push({ type: 'success', text: `New mission assigned: "${args}" (+100 XP upon completion)` });
        }
        break;

      case '/note':
        if (!args) {
          newEntries.push({ type: 'error', text: 'Usage: /note <title of note>' });
        } else {
          addNote({ title: args, content: 'Quick note logged via Cyber Terminal CLI.' });
          newEntries.push({ type: 'success', text: `Encrypted note created: "${args}"` });
        }
        break;

      case '/xp': {
        const val = parseInt(args, 10);
        if (isNaN(val) || val <= 0) {
          newEntries.push({ type: 'error', text: 'Usage: /xp <positive number>' });
        } else {
          addXP(val, 'Terminal CLI grant');
          newEntries.push({ type: 'success', text: `Granted +${val} XP via CLI command.` });
        }
        break;
      }

      case '/sys':
        newEntries.push({
          type: 'system',
          text: `SYSTEM HARDWARE DIAGNOSTICS:
  CPU CORES: 16 Virtual Neural Threads
  RAM LOAD: 4.8 GB / 16.0 GB (30%)
  ACTIVE MISSIONS: ${missions.filter(m => m.columnId !== 'COMPLETED').length} pending
  ENCRYPTED NOTES: ${notes.length} saved
  MATRIX SHIELD: ONLINE`
        });
        break;

      default:
        playSound('error', 0.2);
        newEntries.push({
          type: 'error',
          text: `Command not recognized: "${cmd}". Type "/help" for available commands.`
        });
        break;
    }

    setHistory(prev => [...prev, ...newEntries]);
    setInputVal('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleCommand(inputVal);
    } else if (e.key === 'ArrowUp') {
      if (cmdHistory.length > 0) {
        const nextIdx = Math.min(cmdHistory.length - 1, historyIdx + 1);
        setHistoryIdx(nextIdx);
        setInputVal(cmdHistory[nextIdx]);
      }
    } else if (e.key === 'ArrowDown') {
      if (historyIdx > 0) {
        const nextIdx = historyIdx - 1;
        setHistoryIdx(nextIdx);
        setInputVal(cmdHistory[nextIdx]);
      } else if (historyIdx === 0) {
        setHistoryIdx(-1);
        setInputVal('');
      }
    }
  };

  return (
    <div className="h-full flex flex-col font-mono text-xs bg-[#050508] border border-[#00f0ff]/30 rounded p-3">
      {/* Terminal Title Bar */}
      <div className="flex items-center justify-between pb-2 border-b border-[#00f0ff]/20 mb-2">
        <div className="flex items-center space-x-2 text-[#39ff14]">
          <CyberIcon name="terminal" className="w-4 h-4" />
          <span className="font-bold tracking-wider text-gray-200">CYBER-AGENT OS CLI v3.08</span>
        </div>
        <div className="text-[10px] text-gray-500">
          TYPE <span className="text-[#39ff14]">/help</span> FOR COMMANDS
        </div>
      </div>

      {/* Terminal Output Area */}
      <div className="flex-1 overflow-y-auto space-y-1 pr-1">
        {history.map((h, i) => (
          <div 
            key={i} 
            className={`whitespace-pre-wrap leading-relaxed ${
              h.type === 'user' ? 'text-gray-200 font-bold' :
              h.type === 'success' ? 'text-[#39ff14]' :
              h.type === 'error' ? 'text-[#ff007f]' :
              h.type === 'matrix' ? 'text-[#39ff14] text-glow-green' :
              'text-[#00f0ff]'
            }`}
          >
            {h.text}
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      {/* Input Prompt Box */}
      <div className="mt-2 pt-2 border-t border-[#00f0ff]/20 flex items-center space-x-2">
        <span className="text-[#39ff14] font-bold">agent@cyber-os:~$</span>
        <input
          type="text"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type command (/help, /agent, /matrix)..."
          className="flex-1 bg-transparent text-gray-100 focus:outline-none caret-[#39ff14] text-xs font-mono"
          autoFocus
        />
      </div>
    </div>
  );
};

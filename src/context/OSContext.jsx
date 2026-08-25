import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  STORAGE_KEYS, 
  INITIAL_AGENT, 
  INITIAL_MISSIONS, 
  INITIAL_NOTES, 
  loadState, 
  saveState, 
  calculateLevelInfo 
} from '../utils/storage';
import { playSound } from '../utils/soundFX';
import { neuralAudio } from '../utils/audioEngine';
import confetti from 'canvas-confetti';

const OSContext = createContext();

export const APPS = {
  MISSION_BOARD: { id: 'mission_board', title: 'MISSION BOARD', icon: 'kanban', width: 850, height: 600 },
  ENCRYPTED_NOTES: { id: 'encrypted_notes', title: 'ENCRYPTED NOTES', icon: 'note', width: 800, height: 550 },
  AVATAR_CREATOR: { id: 'avatar_creator', title: 'AVATAR HUD CREATOR', icon: 'avatar', width: 820, height: 620 },
  NEURAL_BEATS: { id: 'neural_beats', title: 'NEURAL BEATS', icon: 'music', width: 750, height: 500 },
  TERMINAL: { id: 'terminal', title: 'CYBER TERMINAL', icon: 'terminal', width: 750, height: 500 },
  SYSTEM_MONITOR: { id: 'system_monitor', title: 'SYSTEM MONITOR', icon: 'cpu', width: 700, height: 480 },
  AGENT_PROFILE: { id: 'agent_profile', title: 'AGENT DOSSIER', icon: 'badge', width: 650, height: 520 },
};

export const OSProvider = ({ children }) => {
  // --- Persistent States ---
  const [agent, setAgent] = useState(() => loadState(STORAGE_KEYS.AGENT_PROFILE, INITIAL_AGENT));
  const [missions, setMissions] = useState(() => loadState(STORAGE_KEYS.MISSIONS, INITIAL_MISSIONS));
  const [notes, setNotes] = useState(() => loadState(STORAGE_KEYS.NOTES, INITIAL_NOTES));

  // --- Window Management ---
  const [openWindows, setOpenWindows] = useState([
    { ...APPS.MISSION_BOARD, isMinimized: false, isMaximized: false, position: { x: 80, y: 60 }, zIndex: 10 },
    { ...APPS.TERMINAL, isMinimized: false, isMaximized: false, position: { x: 320, y: 140 }, zIndex: 11 },
  ]);
  const [activeWindowId, setActiveWindowId] = useState('terminal');
  const [maxZIndex, setMaxZIndex] = useState(15);

  // --- Audio Player State ---
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const [isPlayingRain, setIsPlayingRain] = useState(false);
  const [currentTrack, setCurrentTrack] = useState(neuralAudio.tracks[0]);
  const [masterVolume, setMasterVolumeState] = useState(0.7);
  const [rainVolume, setRainVolumeState] = useState(0.4);

  // --- OS System Overlays & Theme ---
  const [matrixRainActive, setMatrixRainActive] = useState(false);
  const [themeMode, setThemeMode] = useState('matrix'); // 'matrix' | 'cyan' | 'neon'
  const [notifications, setNotifications] = useState([]);
  const [startMenuOpen, setStartMenuOpen] = useState(false);

  // Sync states to LocalStorage
  useEffect(() => {
    saveState(STORAGE_KEYS.AGENT_PROFILE, agent);
  }, [agent]);

  useEffect(() => {
    saveState(STORAGE_KEYS.MISSIONS, missions);
  }, [missions]);

  useEffect(() => {
    saveState(STORAGE_KEYS.NOTES, notes);
  }, [notes]);

  // --- Toast Notification Helper ---
  const addNotification = (title, message, type = 'info') => {
    const id = Date.now() + Math.random();
    setNotifications(prev => [{ id, title, message, type, timestamp: new Date().toLocaleTimeString() }, ...prev.slice(0, 4)]);
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 5000);
  };

  // --- XP & Level Up Logic ---
  const addXP = (amount, reason = '') => {
    setAgent(prev => {
      const oldLevelInfo = calculateLevelInfo(prev.xp);
      const newXp = prev.xp + amount;
      const newLevelInfo = calculateLevelInfo(newXp);

      if (newLevelInfo.level > oldLevelInfo.level) {
        // Level Up Triggered!
        playSound('levelup', 0.8);
        try {
          confetti({ particleCount: 120, spread: 80, origin: { y: 0.4 }, colors: ['#39ff14', '#00f0ff', '#ff007f'] });
        } catch (e) {}
        addNotification(
          'LEVEL UP! RANK PROMOTED',
          `Promoted to Rank ${newLevelInfo.level}: ${newLevelInfo.title}!`,
          'success'
        );
      } else {
        playSound('click', 0.4);
        addNotification('+ XP GAINED', `+${amount} XP (${reason || 'Action completed'})`, 'xp');
      }

      return { ...prev, xp: newXp };
    });
  };

  const updateAgentProfile = (updates) => {
    setAgent(prev => ({ ...prev, ...updates }));
    addNotification('AGENT DOSSIER UPDATED', 'Profile identity and HUD avatar synchronized.', 'info');
  };

  // --- Window Manager Operations ---
  const openWindow = (appKey, params = {}) => {
    playSound('open', 0.3);
    setStartMenuOpen(false);

    const appDef = APPS[appKey] || Object.values(APPS).find(a => a.id === appKey);
    if (!appDef) return;

    setOpenWindows(prev => {
      const existing = prev.find(w => w.id === appDef.id);
      const nextZ = maxZIndex + 1;
      setMaxZIndex(nextZ);

      if (existing) {
        return prev.map(w => w.id === appDef.id ? { ...w, isMinimized: false, zIndex: nextZ, params: { ...w.params, ...params } } : w);
      } else {
        const offset = (prev.length % 5) * 30;
        const newWin = {
          ...appDef,
          isMinimized: false,
          isMaximized: false,
          position: { x: 100 + offset, y: 80 + offset },
          zIndex: nextZ,
          params
        };
        return [...prev, newWin];
      }
    });

    setActiveWindowId(appDef.id);
  };

  const closeWindow = (id) => {
    playSound('close', 0.3);
    setOpenWindows(prev => prev.filter(w => w.id !== id));
    if (activeWindowId === id) {
      setActiveWindowId(null);
    }
  };

  const minimizeWindow = (id) => {
    playSound('click', 0.2);
    setOpenWindows(prev => prev.map(w => w.id === id ? { ...w, isMinimized: !w.isMinimized } : w));
  };

  const maximizeWindow = (id) => {
    playSound('click', 0.2);
    setOpenWindows(prev => prev.map(w => w.id === id ? { ...w, isMaximized: !w.isMaximized } : w));
  };

  const focusWindow = (id) => {
    setOpenWindows(prev => {
      const target = prev.find(w => w.id === id);
      if (!target) return prev;
      const nextZ = maxZIndex + 1;
      setMaxZIndex(nextZ);
      return prev.map(w => w.id === id ? { ...w, zIndex: nextZ, isMinimized: false } : w);
    });
    setActiveWindowId(id);
  };

  // --- Mission Board Operations ---
  const addMission = (missionData) => {
    const newMission = {
      id: 'm-' + Date.now(),
      title: missionData.title || 'Untitled Operation',
      description: missionData.description || 'No directive specifications.',
      priority: missionData.priority || 'MEDIUM',
      rewardXp: parseInt(missionData.rewardXp, 10) || 50,
      columnId: 'ASSIGNED',
      createdAt: new Date().toISOString(),
    };
    setMissions(prev => [newMission, ...prev]);
    playSound('click', 0.3);
    addNotification('NEW MISSION ASSIGNED', `Task: ${newMission.title}`, 'info');
  };

  const moveMission = (missionId, targetColumnId) => {
    setMissions(prev => prev.map(m => {
      if (m.id === missionId) {
        if (m.columnId !== 'COMPLETED' && targetColumnId === 'COMPLETED') {
          // Award XP upon completion!
          addXP(m.rewardXp, `Mission Completed: ${m.title}`);
        } else {
          playSound('click', 0.3);
        }
        return { ...m, columnId: targetColumnId };
      }
      return m;
    }));
  };

  const deleteMission = (id) => {
    setMissions(prev => prev.filter(m => m.id !== id));
    playSound('close', 0.2);
  };

  // --- Encrypted Notes Operations ---
  const addNote = (noteData) => {
    const newNote = {
      id: 'note-' + Date.now(),
      title: noteData.title || 'CLASSIFIED_NOTE',
      content: noteData.content || '',
      securityLevel: noteData.securityLevel || 'CONFIDENTIAL',
      tags: noteData.tags || ['Vault'],
      updatedAt: new Date().toISOString(),
      favorite: false,
    };
    setNotes(prev => [newNote, ...prev]);
    playSound('click', 0.3);
    addNotification('ENCRYPTED NOTE CREATED', `Title: ${newNote.title}`, 'info');
    return newNote;
  };

  const updateNote = (id, updates) => {
    setNotes(prev => prev.map(n => n.id === id ? { ...n, ...updates, updatedAt: new Date().toISOString() } : n));
  };

  const deleteNote = (id) => {
    setNotes(prev => prev.filter(n => n.id !== id));
    playSound('close', 0.2);
  };

  // --- Audio Operations ---
  const toggleMusic = () => {
    const state = neuralAudio.toggleMusic();
    setIsPlayingMusic(state);
    playSound('click', 0.3);
  };

  const toggleRain = () => {
    if (isPlayingRain) {
      neuralAudio.stopRain();
      setIsPlayingRain(false);
    } else {
      neuralAudio.startRain(rainVolume);
      setIsPlayingRain(true);
    }
    playSound('click', 0.3);
  };

  const handleNextTrack = () => {
    const t = neuralAudio.nextTrack();
    setCurrentTrack(t);
  };

  const handlePrevTrack = () => {
    const t = neuralAudio.prevTrack();
    setCurrentTrack(t);
  };

  const handleSetMasterVolume = (vol) => {
    setMasterVolumeState(vol);
    neuralAudio.setMasterVolume(vol);
  };

  const handleSetRainVolume = (vol) => {
    setRainVolumeState(vol);
    neuralAudio.setRainVolume(vol);
  };

  // --- Matrix & Theme ---
  const toggleMatrixRain = () => {
    setMatrixRainActive(prev => !prev);
    playSound('click', 0.4);
  };

  const currentLevelInfo = calculateLevelInfo(agent.xp);

  return (
    <OSContext.Provider
      value={{
        agent,
        currentLevelInfo,
        addXP,
        updateAgentProfile,
        missions,
        addMission,
        moveMission,
        deleteMission,
        notes,
        addNote,
        updateNote,
        deleteNote,
        openWindows,
        activeWindowId,
        openWindow,
        closeWindow,
        minimizeWindow,
        maximizeWindow,
        focusWindow,
        isPlayingMusic,
        isPlayingRain,
        currentTrack,
        masterVolume,
        rainVolume,
        toggleMusic,
        toggleRain,
        handleNextTrack,
        handlePrevTrack,
        handleSetMasterVolume,
        handleSetRainVolume,
        matrixRainActive,
        toggleMatrixRain,
        themeMode,
        setThemeMode,
        notifications,
        addNotification,
        startMenuOpen,
        setStartMenuOpen,
      }}
    >
      {children}
    </OSContext.Provider>
  );
};

export const useOS = () => useContext(OSContext);

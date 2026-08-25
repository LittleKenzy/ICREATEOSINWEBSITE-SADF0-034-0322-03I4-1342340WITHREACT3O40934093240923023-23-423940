// Cyber-Agent OS Persistent LocalStorage & Initial Mock Seed Data

const STORAGE_KEYS = {
  AGENT_PROFILE: 'cyber_os_agent_profile',
  MISSIONS: 'cyber_os_missions',
  NOTES: 'cyber_os_notes',
  SETTINGS: 'cyber_os_settings',
};

// Rank progression tiers
export const RANKS = [
  { level: 1, title: 'Cadet Recruit', minXp: 0, badge: 'RECRUIT' },
  { level: 2, title: 'Cyber Operator', minXp: 200, badge: 'OPERATOR' },
  { level: 3, title: 'Data Netrunner', minXp: 500, badge: 'NETRUNNER' },
  { level: 4, title: 'Matrix Enforcer', minXp: 1000, badge: 'ENFORCER' },
  { level: 5, title: 'Neural Ghost', minXp: 1800, badge: 'GHOST' },
  { level: 6, title: 'Overlord Sentinel', minXp: 3000, badge: 'OVERLORD' },
];

export const calculateLevelInfo = (xp) => {
  let currentRank = RANKS[0];
  let nextRank = RANKS[1];

  for (let i = 0; i < RANKS.length; i++) {
    if (xp >= RANKS[i].minXp) {
      currentRank = RANKS[i];
      nextRank = RANKS[i + 1] || null;
    }
  }

  const currentLevelMin = currentRank.minXp;
  const nextLevelMin = nextRank ? nextRank.minXp : currentLevelMin + 2000;
  const progressInLevel = xp - currentLevelMin;
  const levelSpan = nextLevelMin - currentLevelMin;
  const percentage = Math.min(100, Math.floor((progressInLevel / levelSpan) * 100));

  return {
    level: currentRank.level,
    title: currentRank.title,
    badge: currentRank.badge,
    xp,
    nextLevelXp: nextLevelMin,
    percentage,
  };
};

export const INITIAL_AGENT = {
  name: 'AGENT-7390',
  callsign: 'CYBER-PHANTOM',
  department: 'COVERT NET-SEC',
  clearance: 'LEVEL 5 - TOP SECRET',
  xp: 350,
  avatarUrl: null, // SVG fallback generated dynamically
  hudFilter: 'matrix',
};

export const INITIAL_MISSIONS = [
  {
    id: 'm-101',
    title: 'Infiltrate Mainframe Node Alpha',
    description: 'Execute stealth port scanning and bypass secondary encryption firewall.',
    priority: 'CRITICAL',
    rewardXp: 150,
    columnId: 'ASSIGNED',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'm-102',
    title: 'Decrypt Encrypted Log Files',
    description: 'Use quantum cipher keys to restore intercepted telemetry data.',
    priority: 'HIGH',
    rewardXp: 100,
    columnId: 'IN_PROGRESS',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'm-103',
    title: 'Neural Beats Audio System Check',
    description: 'Calibrate ambient synth frequency channels and storm white noise generator.',
    priority: 'MEDIUM',
    rewardXp: 50,
    columnId: 'COMPLETED',
    createdAt: new Date().toISOString(),
  },
];

export const INITIAL_NOTES = [
  {
    id: 'note-1',
    title: 'CYBER-AGENT OS DIRECTIVE',
    content: `[RESTRICTED ACCESS - AGENT EYES ONLY]

Welcome to CYBER-AGENT OS v3.08.

OPERATIONAL INSTRUCTIONS:
1. Track covert operations via Mission Board (Kanban).
2. Store encrypted intelligence in this Vault.
3. Generate high-clearance HUD Identification via Avatar Creator.
4. Maintain focus using Neural Beats ambient generator.
5. Use Cyber Terminal (/help) for direct CLI access.

CYBER-AGENT SECURITY DIVISION`,
    securityLevel: 'CONFIDENTIAL',
    tags: ['System', 'Directive'],
    updatedAt: new Date().toISOString(),
    favorite: true,
  },
  {
    id: 'note-2',
    title: 'Quantum Key Signatures',
    content: `Cipher Hex Streams:
0x7F 0x39 0xFF 0x14 - Matrix Core Key
0x00 0xF0 0xFF 0x99 - Neural Gate Bypass
0xFF 0x00 0x7F 0xAA - Override Protocol`,
    securityLevel: 'TOP SECRET',
    tags: ['Encryption', 'Keys'],
    updatedAt: new Date().toISOString(),
    favorite: false,
  }
];

export const loadState = (key, fallback) => {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : fallback;
  } catch (err) {
    console.error('Failed to load local storage:', err);
    return fallback;
  }
};

export const saveState = (key, data) => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (err) {
    console.error('Failed to save to local storage:', err);
  }
};

export { STORAGE_KEYS };

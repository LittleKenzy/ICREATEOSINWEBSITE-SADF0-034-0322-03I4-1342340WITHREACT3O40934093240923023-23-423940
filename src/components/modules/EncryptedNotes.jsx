import React, { useState, useEffect } from 'react';
import { useOS } from '../../context/OSContext';
import { CyberIcon } from '../ui/CyberIcon';
import { TypewriterText } from '../ui/TypewriterText';
import { CyberBadge } from '../ui/CyberBadge';

export const EncryptedNotes = () => {
  const { notes, addNote, updateNote, deleteNote, addNotification } = useOS();
  const [selectedNoteId, setSelectedNoteId] = useState(notes[0]?.id || null);
  const [searchTerm, setSearchTerm] = useState('');
  const [isCipherMode, setIsCipherMode] = useState(false);
  const [showTypewriter, setShowTypewriter] = useState(true);

  const selectedNote = notes.find(n => n.id === selectedNoteId) || notes[0];

  useEffect(() => {
    // Re-trigger typewriter animation on note change
    setShowTypewriter(true);
  }, [selectedNoteId]);

  const handleCreateNote = () => {
    const newNote = addNote({
      title: 'UNTITLED_INTEL_FILE',
      content: 'Enter classified intel data here...',
      securityLevel: 'CONFIDENTIAL',
    });
    if (newNote) {
      setSelectedNoteId(newNote.id);
    }
  };

  const handleExportTxt = () => {
    if (!selectedNote) return;
    const blob = new Blob([selectedNote.content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${selectedNote.title.replace(/\s+/g, '_')}.txt`;
    link.click();
    URL.revokeObjectURL(url);
    addNotification('NOTE EXPORTED', `Downloaded ${selectedNote.title}.txt file`, 'info');
  };

  // Hex stream scramble generator for Cipher Mode
  const getCipherScramble = (text) => {
    if (!text) return '';
    return text.split('').map(c => {
      if (c === '\n') return '\n';
      if (c === ' ') return ' ';
      return '0x' + Math.floor(Math.random() * 256).toString(16).padStart(2, '0').toUpperCase() + ' ';
    }).join('');
  };

  const filteredNotes = notes.filter(n => 
    n.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    n.content.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="h-full flex flex-col font-mono text-xs">
      {/* Module Header Toolbar */}
      <div className="flex items-center justify-between pb-3 border-b border-[#00f0ff]/30 mb-3">
        <div>
          <h2 className="text-base font-bold text-gray-100 uppercase tracking-widest flex items-center space-x-2">
            <CyberIcon name="note" className="w-5 h-5 text-[#00f0ff]" />
            <span>ENCRYPTED VAULT // NOTION-LITE</span>
          </h2>
          <p className="text-[11px] text-gray-400">Classified auto-saving note repository with quantum cipher export.</p>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => setIsCipherMode(!isCipherMode)}
            className={`px-2.5 py-1 rounded border text-[11px] font-bold transition flex items-center space-x-1.5 cursor-pointer ${
              isCipherMode 
                ? 'bg-[#ff007f]/20 border-[#ff007f] text-[#ff007f] shadow-[0_0_10px_rgba(255,0,127,0.4)]' 
                : 'bg-[#0a121e] border-[#00f0ff]/30 text-gray-400 hover:text-[#00f0ff]'
            }`}
          >
            <span>{isCipherMode ? 'DECRYPT' : 'CIPHER HEX'}</span>
          </button>

          <button
            onClick={handleExportTxt}
            className="px-2.5 py-1 rounded border border-[#00f0ff]/40 bg-[#00f0ff]/10 hover:bg-[#00f0ff]/25 text-[#00f0ff] font-bold transition flex items-center space-x-1 cursor-pointer"
          >
            <span>EXPORT .TXT</span>
          </button>

          <button
            onClick={handleCreateNote}
            className="px-3 py-1 rounded border border-[#39ff14] bg-[#39ff14]/15 hover:bg-[#39ff14]/30 text-[#39ff14] font-bold transition flex items-center space-x-1 cursor-pointer"
          >
            <span>+ NEW NOTE</span>
          </button>
        </div>
      </div>

      {/* Main Split Body */}
      <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-4 overflow-hidden">
        {/* Left Notes List */}
        <div className="flex flex-col bg-[#0a121e]/80 rounded border border-[#00f0ff]/20 p-2 overflow-hidden">
          {/* Search Box */}
          <div className="mb-2">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Filter vault intel..."
              className="w-full bg-[#050508] border border-[#00f0ff]/30 rounded p-1.5 text-xs text-gray-200 focus:border-[#39ff14] focus:outline-none placeholder-gray-600"
            />
          </div>

          {/* Notes List */}
          <div className="flex-1 overflow-y-auto space-y-1.5 pr-1">
            {filteredNotes.map(n => {
              const isSelected = selectedNote?.id === n.id;
              return (
                <div
                  key={n.id}
                  onClick={() => setSelectedNoteId(n.id)}
                  className={`p-2.5 rounded border text-left cursor-pointer transition ${
                    isSelected
                      ? 'border-[#00f0ff] bg-[#00f0ff]/15 shadow-[0_0_10px_rgba(0,240,255,0.2)]'
                      : 'border-gray-800 bg-[#050508]/60 hover:border-[#00f0ff]/40 hover:bg-[#00f0ff]/5'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-gray-100 truncate max-w-[140px]">{n.title}</span>
                    <CyberBadge text={n.securityLevel} color={n.securityLevel === 'TOP SECRET' ? 'pink' : 'cyan'} size="xs" />
                  </div>
                  <p className="text-gray-400 text-[10px] line-clamp-1 opacity-70">
                    {n.content}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Note Editor / Viewer Area */}
        <div className="md:col-span-2 flex flex-col bg-[#0a121e]/90 rounded border border-[#00f0ff]/30 p-4 overflow-hidden relative">
          {selectedNote ? (
            <>
              {/* Note Header Inputs */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-[#00f0ff]/20 mb-3 gap-2">
                <input
                  type="text"
                  value={selectedNote.title}
                  onChange={(e) => updateNote(selectedNote.id, { title: e.target.value })}
                  className="bg-transparent text-base font-bold text-[#00f0ff] border-b border-transparent focus:border-[#39ff14] focus:outline-none uppercase tracking-wider w-full"
                />

                <div className="flex items-center space-x-2 shrink-0">
                  <select
                    value={selectedNote.securityLevel}
                    onChange={(e) => updateNote(selectedNote.id, { securityLevel: e.target.value })}
                    className="bg-[#050508] border border-[#00f0ff]/30 rounded px-2 py-0.5 text-[10px] text-gray-300 focus:outline-none"
                  >
                    <option value="PUBLIC">PUBLIC</option>
                    <option value="CONFIDENTIAL">CONFIDENTIAL</option>
                    <option value="TOP SECRET">TOP SECRET</option>
                  </select>

                  <button
                    onClick={() => deleteNote(selectedNote.id)}
                    className="px-2 py-0.5 rounded border border-[#ff007f]/40 bg-[#ff007f]/10 hover:bg-[#ff007f]/30 text-[#ff007f] text-[10px] transition"
                  >
                    DELETE
                  </button>
                </div>
              </div>

              {/* Text Area / Typewriter Display */}
              <div className="flex-1 overflow-y-auto relative">
                {isCipherMode ? (
                  <div className="p-3 bg-[#050508] border border-[#ff007f]/40 rounded text-[#ff007f] font-mono text-xs break-all leading-relaxed whitespace-pre-wrap">
                    {getCipherScramble(selectedNote.content)}
                  </div>
                ) : showTypewriter ? (
                  <div 
                    onClick={() => setShowTypewriter(false)}
                    className="p-3 bg-[#050508] border border-[#00f0ff]/30 rounded text-gray-200 whitespace-pre-wrap leading-relaxed min-h-full cursor-text"
                  >
                    <TypewriterText 
                      text={selectedNote.content} 
                      speed={10} 
                      playAudio={false}
                      onComplete={() => setShowTypewriter(false)}
                    />
                    <div className="mt-4 text-[9px] text-gray-600 uppercase font-mono tracking-widest">
                      [CLICK ANYWHERE TO SWITCH TO RAW EDITOR]
                    </div>
                  </div>
                ) : (
                  <textarea
                    value={selectedNote.content}
                    onChange={(e) => updateNote(selectedNote.id, { content: e.target.value })}
                    className="w-full h-full bg-[#050508] border border-[#00f0ff]/30 rounded p-3 text-gray-200 focus:border-[#39ff14] focus:outline-none resize-none leading-relaxed"
                  />
                )}
              </div>

              {/* Note Footer Info */}
              <div className="mt-3 pt-2 border-t border-[#00f0ff]/20 flex items-center justify-between text-[10px] text-gray-500">
                <span>STATUS: ENCRYPTED LOCAL STORAGE SYNCED</span>
                <span>CHARACTERS: {selectedNote.content.length}</span>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-gray-600">
              Select or create a new note file.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

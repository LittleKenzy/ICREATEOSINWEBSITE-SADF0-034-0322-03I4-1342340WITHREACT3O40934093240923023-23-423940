import React from 'react';
import { useOS } from '../../context/OSContext';
import { CyberIcon } from '../ui/CyberIcon';
import { AudioVisualizer } from '../ui/AudioVisualizer';
import { neuralAudio } from '../../utils/audioEngine';

export const NeuralBeats = () => {
  const { 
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
    handleSetRainVolume
  } = useOS();

  return (
    <div className="h-full flex flex-col font-mono text-xs">
      {/* Module Header Toolbar */}
      <div className="flex items-center justify-between pb-3 border-b border-[#00f0ff]/30 mb-3">
        <div>
          <h2 className="text-base font-bold text-gray-100 uppercase tracking-widest flex items-center space-x-2">
            <CyberIcon name="music" className="w-5 h-5 text-[#39ff14]" />
            <span>NEURAL BEATS // AMBIENT FOCUS AUDIO SUITE</span>
          </h2>
          <p className="text-[11px] text-gray-400">Procedural synthwave & digital rain generator for max cognitive focus.</p>
        </div>
      </div>

      {/* Main Player Grid */}
      <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-4 overflow-y-auto pr-1">
        {/* Left: Main Deck & Visualizer */}
        <div className="md:col-span-2 flex flex-col bg-[#0a121e]/90 rounded border border-[#00f0ff]/30 p-4 justify-between relative overflow-hidden">
          {/* Track Display Banner */}
          <div className="flex items-center justify-between p-3 bg-[#050508] rounded border border-[#00f0ff]/20">
            <div className="flex items-center space-x-3">
              <div className={`p-2 rounded border ${isPlayingMusic ? 'border-[#39ff14] bg-[#39ff14]/15 text-[#39ff14] animate-pulse' : 'border-gray-800 text-gray-500'}`}>
                <CyberIcon name="music" className="w-6 h-6" />
              </div>
              <div>
                <div className="font-bold text-gray-100 text-sm tracking-wider">{currentTrack.title}</div>
                <div className="text-[10px] text-[#00f0ff]">{currentTrack.genre} // BPM: {currentTrack.bpm}</div>
              </div>
            </div>
            <span className={`text-[10px] px-2 py-0.5 rounded border font-bold ${isPlayingMusic ? 'border-[#39ff14] text-[#39ff14] bg-[#39ff14]/10' : 'border-gray-800 text-gray-600'}`}>
              {isPlayingMusic ? 'STREAMING ACTIVE' : 'STANDBY'}
            </span>
          </div>

          {/* Canvas Spectrum Visualizer */}
          <div className="my-4">
            <div className="text-[10px] text-gray-500 mb-1 flex items-center justify-between">
              <span>REALTIME FREQUENCY DOMAIN SPECTRUM</span>
              <span>32 BANDS</span>
            </div>
            <AudioVisualizer height={110} isPlaying={isPlayingMusic || isPlayingRain} />
          </div>

          {/* Transport Control Buttons */}
          <div className="flex items-center justify-center space-x-4 p-3 bg-[#050508] rounded border border-[#00f0ff]/20">
            <button
              onClick={handlePrevTrack}
              className="p-2 rounded border border-[#00f0ff]/30 bg-[#0a121e] hover:border-[#00f0ff] hover:bg-[#00f0ff]/20 text-gray-300 transition"
              title="Previous Track"
            >
              &lt;&lt; PREV
            </button>

            <button
              onClick={toggleMusic}
              className={`px-6 py-2 rounded border text-sm font-bold transition flex items-center space-x-2 cursor-pointer ${
                isPlayingMusic 
                  ? 'bg-[#39ff14]/20 border-[#39ff14] text-[#39ff14] shadow-[0_0_15px_rgba(57,255,20,0.4)]' 
                  : 'bg-[#00f0ff]/20 border-[#00f0ff] text-[#00f0ff] shadow-[0_0_15px_rgba(0,240,255,0.3)]'
              }`}
            >
              <CyberIcon name={isPlayingMusic ? 'pause' : 'play'} className="w-4 h-4" />
              <span>{isPlayingMusic ? 'PAUSE AMBIENT' : 'PLAY SYNTHWAVE'}</span>
            </button>

            <button
              onClick={handleNextTrack}
              className="p-2 rounded border border-[#00f0ff]/30 bg-[#0a121e] hover:border-[#00f0ff] hover:bg-[#00f0ff]/20 text-gray-300 transition"
              title="Next Track"
            >
              NEXT &gt;&gt;
            </button>
          </div>
        </div>

        {/* Right: Rain Noise Generator & Mixer */}
        <div className="flex flex-col bg-[#0a121e]/80 rounded border border-[#00f0ff]/20 p-4 justify-between space-y-4">
          <div>
            <h3 className="font-bold text-gray-200 tracking-wider mb-2 flex items-center justify-between">
              <span>DIGITAL RAIN GENERATOR</span>
              <button
                onClick={toggleRain}
                className={`p-1.5 rounded border text-[10px] font-bold transition ${
                  isPlayingRain 
                    ? 'border-[#39ff14] bg-[#39ff14]/20 text-[#39ff14] shadow-[0_0_8px_#39ff14]' 
                    : 'border-gray-800 bg-[#050508] text-gray-500 hover:text-gray-300'
                }`}
              >
                {isPlayingRain ? 'STORM ON' : 'STORM OFF'}
              </button>
            </h3>

            <p className="text-gray-400 text-[11px] mb-3">
              Web Audio pink noise generator mimicking matrix cyber rain for focus.
            </p>

            {/* Rain Volume Slider */}
            <div className="space-y-1 mb-4">
              <div className="flex justify-between text-[10px] text-gray-400">
                <span>RAIN INTENSITY</span>
                <span className="text-[#39ff14]">{Math.floor(rainVolume * 100)}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={rainVolume}
                onChange={(e) => handleSetRainVolume(parseFloat(e.target.value))}
                className="w-full accent-[#39ff14] bg-gray-900 h-1.5 rounded"
              />
            </div>

            {/* Master Volume Slider */}
            <div className="space-y-1">
              <div className="flex justify-between text-[10px] text-gray-400">
                <span>MASTER VOLUME</span>
                <span className="text-[#00f0ff]">{Math.floor(masterVolume * 100)}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={masterVolume}
                onChange={(e) => handleSetMasterVolume(parseFloat(e.target.value))}
                className="w-full accent-[#00f0ff] bg-gray-900 h-1.5 rounded"
              />
            </div>
          </div>

          {/* Playlist Tracks */}
          <div className="border-t border-gray-800 pt-3">
            <div className="text-[10px] font-bold text-gray-500 uppercase mb-2">SYNTH CHANNELS</div>
            <div className="space-y-1">
              {neuralAudio.tracks.map((t, idx) => (
                <div
                  key={t.id}
                  onClick={() => {
                    neuralAudio.currentTrackIndex = idx;
                    handleNextTrack();
                  }}
                  className={`p-2 rounded border text-[11px] flex items-center justify-between cursor-pointer transition ${
                    currentTrack.id === t.id
                      ? 'border-[#39ff14] bg-[#39ff14]/10 text-[#39ff14]'
                      : 'border-gray-900 bg-[#050508] text-gray-400 hover:border-gray-700'
                  }`}
                >
                  <span className="truncate">{t.title}</span>
                  <span className="text-[9px] opacity-70">{t.bpm} BPM</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

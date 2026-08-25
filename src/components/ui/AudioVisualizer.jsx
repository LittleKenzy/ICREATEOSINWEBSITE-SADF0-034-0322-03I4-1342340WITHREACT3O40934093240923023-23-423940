import React, { useEffect, useRef } from 'react';
import { neuralAudio } from '../../utils/audioEngine';

export const AudioVisualizer = ({ height = 80, isPlaying = false, className = "" }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    const dataArray = new Uint8Array(32);

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (isPlaying) {
        neuralAudio.getFrequencyData(dataArray);
      } else {
        dataArray.fill(0);
      }

      const barWidth = (canvas.width / dataArray.length) - 2;
      let x = 0;

      for (let i = 0; i < dataArray.length; i++) {
        // Fallback pulsing heights if playing offline/synth loop
        let barHeight = (dataArray[i] / 255) * canvas.height;
        if (isPlaying && barHeight < 5) {
          barHeight = Math.sin(Date.now() * 0.005 + i * 0.3) * (canvas.height * 0.35) + (canvas.height * 0.4);
        }

        // Gradient for spectrum bar (Electric Cyan to Matrix Green)
        const gradient = ctx.createLinearGradient(0, canvas.height, 0, 0);
        gradient.addColorStop(0, 'rgba(0, 240, 255, 0.4)');
        gradient.addColorStop(0.7, 'rgba(57, 255, 20, 0.8)');
        gradient.addColorStop(1, '#ffffff');

        ctx.fillStyle = gradient;
        ctx.shadowBlur = barHeight > 10 ? 8 : 0;
        ctx.shadowColor = '#39ff14';

        ctx.fillRect(x, canvas.height - barHeight, barWidth, barHeight);

        x += barWidth + 2;
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
    };
  }, [isPlaying]);

  return (
    <canvas
      ref={canvasRef}
      width={320}
      height={height}
      className={`w-full rounded border border-[#00f0ff]/20 bg-[#050508]/80 ${className}`}
    />
  );
};

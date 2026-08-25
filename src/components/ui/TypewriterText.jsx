import React, { useState, useEffect } from 'react';
import { playSound } from '../../utils/soundFX';

export const TypewriterText = ({ text = '', speed = 25, playAudio = false, onComplete, className = "" }) => {
  const [displayedText, setDisplayedText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    setDisplayedText('');
    setCurrentIndex(0);
  }, [text]);

  useEffect(() => {
    if (currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setDisplayedText(prev => prev + text[currentIndex]);
        setCurrentIndex(prev => prev + 1);
        if (playAudio && currentIndex % 3 === 0) {
          playSound('terminal_beep', 0.05);
        }
      }, speed);
      return () => clearTimeout(timeout);
    } else if (onComplete) {
      onComplete();
    }
  }, [currentIndex, text, speed, playAudio, onComplete]);

  return (
    <span className={`inline-block ${className}`}>
      {displayedText}
      {currentIndex < text.length && (
        <span className="inline-block w-2 h-4 ml-1 bg-[#39ff14] animate-pulse align-middle" />
      )}
    </span>
  );
};

'use client';

import { useEffect, useState } from 'react';

export default function SoundEffects() {
  const [soundEnabled, setSoundEnabled] = useState(false);

  useEffect(() => {
    // Check localStorage for sound preference
    const soundPref = localStorage.getItem('sound-enabled');
    if (soundPref === 'true') {
      setSoundEnabled(true);
    }
  }, []);

  const toggleSound = () => {
    const newState = !soundEnabled;
    setSoundEnabled(newState);
    localStorage.setItem('sound-enabled', newState.toString());
    
    // Play a test sound when enabling
    if (newState) {
      playSound('enable');
    }
  };

  const playSound = (type: string) => {
    if (!soundEnabled) return;

    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    // Retro 8-bit game sounds
    switch (type) {
      case 'click':
        // Classic "select" sound - quick beep up
        oscillator.type = 'square'; // Square wave for 8-bit feel
        oscillator.frequency.setValueAtTime(300, audioContext.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(600, audioContext.currentTime + 0.1);
        gainNode.gain.setValueAtTime(0.15, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.1);
        break;

      case 'hover':
        // Subtle "cursor move" sound
        oscillator.type = 'square';
        oscillator.frequency.value = 400;
        gainNode.gain.setValueAtTime(0.08, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.05);
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.05);
        break;

      case 'enable':
        // Power-up sound - ascending notes
        oscillator.type = 'square';
        oscillator.frequency.setValueAtTime(400, audioContext.currentTime);
        oscillator.frequency.setValueAtTime(500, audioContext.currentTime + 0.05);
        oscillator.frequency.setValueAtTime(700, audioContext.currentTime + 0.1);
        gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.15);
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.15);
        break;

      default:
        oscillator.type = 'square';
        oscillator.frequency.value = 500;
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.1);
    }
  };

  useEffect(() => {
    if (!soundEnabled) return;

    const handleClick = () => playSound('click');
    
    // Add sound to clickable elements
    const buttons = document.querySelectorAll('button, .nav-btn, .project-card');
    buttons.forEach((button) => {
      button.addEventListener('click', handleClick as EventListener);
    });

    return () => {
      buttons.forEach((button) => {
        button.removeEventListener('click', handleClick as EventListener);
      });
    };
  }, [soundEnabled]);

  return (
    <button
      className="sound-toggle"
      onClick={toggleSound}
      aria-label={soundEnabled ? 'Désactiver les sons' : 'Activer les sons'}
      title={soundEnabled ? 'Désactiver les sons' : 'Activer les sons'}
    >
      {soundEnabled ? '🔊' : '🔇'}
    </button>
  );
}

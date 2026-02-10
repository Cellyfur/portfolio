'use client';

import { useEffect, useState } from 'react';

export default function EasterEgg() {
  const [showMessage, setShowMessage] = useState(false);

  // Konami code detection
  useEffect(() => {
    const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    let konamiIndex = 0;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === konamiCode[konamiIndex]) {
        konamiIndex++;
        if (konamiIndex === konamiCode.length) {
          setShowMessage(true);
          setTimeout(() => setShowMessage(false), 4000);
          konamiIndex = 0;
        }
      } else {
        konamiIndex = 0;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <>
      {/* Achievement popup */}
      {showMessage && (
        <div className="achievement-popup">
          🎮 Code Konami activé !
          <div style={{ fontSize: '1.2rem', marginTop: '0.5rem' }}>
            Tu es un vrai gamer ! ☕✨
          </div>
        </div>
      )}

      {/* Hidden hint */}
      <div className="konami-hint">
        💡 Essaie le code Konami : ↑↑↓↓←→←→BA
      </div>
    </>
  );
}

"use client";

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const KONAMI_CODE = [
  'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
  'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
  'KeyB', 'KeyA'
];

export default function KonamiCode() {
  const [sequence, setSequence] = useState([]);
  const [activated, setActivated] = useState(false);
  const [showMessage, setShowMessage] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event) => {
      // Debug: Log the key pressed
      console.log('Key pressed:', event.code);
      
      setSequence(prev => {
        const newSequence = [...prev, event.code].slice(-KONAMI_CODE.length);
        
        // Debug: Log current sequence
        console.log('Current sequence:', newSequence);
        console.log('Target sequence:', KONAMI_CODE);
        
        if (newSequence.length === KONAMI_CODE.length && 
            newSequence.every((key, index) => key === KONAMI_CODE[index])) {
          console.log('🎮 KONAMI CODE ACTIVATED!');
          setActivated(true);
          setShowMessage(true);
          
          // Hide message after 5 seconds
          setTimeout(() => setShowMessage(false), 5000);
          
          // Reset sequence
          return [];
        }
        
        return newSequence;
      });
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <AnimatePresence>
      {showMessage && (
        <motion.div
          className="fixed top-4 right-4 z-50 p-4 bg-gradient-to-r from-brand to-brand-soft text-white rounded-lg shadow-lg max-w-sm"
          initial={{ opacity: 0, x: 100, scale: 0.8 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: 100, scale: 0.8 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
        >
          <div className="flex items-center gap-3">
            <div className="text-2xl">🎮</div>
            <div>
              <h3 className="font-semibold text-sm">Easter Egg Unlocked!</h3>
              <p className="text-xs opacity-90">
                You found the Konami code! You're clearly a developer of culture. 
                <br />
                <span className="font-mono text-xs">↑↑↓↓←→←→BA</span>
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

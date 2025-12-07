"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const loadingSequence = [
  { 
    type: 'system', 
    text: 'Initializing Corbin Heryet Portfolio v2.1.0...', 
    delay: 200 
  },
  { 
    type: 'command', 
    text: '$ npm run build', 
    delay: 400 
  },
  { 
    type: 'output', 
    text: '🔨 Building optimized production bundle...', 
    delay: 300 
  },
  { 
    type: 'output', 
    text: '📦 Compiling React components...', 
    delay: 350 
  },
  { 
    type: 'output', 
    text: '⚡ Optimizing assets and images...', 
    delay: 300 
  },
  { 
    type: 'output', 
    text: '🎨 Applying Tailwind CSS styles...', 
    delay: 250 
  },
  { 
    type: 'output', 
    text: '🚀 Generating static pages...', 
    delay: 300 
  },
  { 
    type: 'success', 
    text: '✅ Build completed successfully!', 
    delay: 200 
  },
  { 
    type: 'command', 
    text: '$ npm start', 
    delay: 250 
  },
  { 
    type: 'success', 
    text: '🌟 Portfolio ready! Launching in 3...2...1...', 
    delay: 400 
  }
];

export default function TerminalLoader({ onComplete }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [displayedLines, setDisplayedLines] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [showCursor, setShowCursor] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (currentStep >= loadingSequence.length) {
      setTimeout(() => {
        onComplete();
      }, 500);
      return;
    }

    const currentLine = loadingSequence[currentStep];
    setIsTyping(true);

    const timer = setTimeout(() => {
      setDisplayedLines(prev => [...prev, currentLine]);
      setIsTyping(false);
      setCurrentStep(prev => prev + 1);
    }, currentLine.delay);

    return () => clearTimeout(timer);
  }, [currentStep, onComplete]);

  // Cursor blinking effect
  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setShowCursor(prev => !prev);
    }, 500);

    return () => clearInterval(cursorInterval);
  }, []);

  const getLineColor = (type) => {
    switch (type) {
      case 'system': return 'text-cyan-400';
      case 'command': return 'text-green-400';
      case 'output': return 'text-gray-300';
      case 'success': return 'text-emerald-400';
      default: return 'text-gray-300';
    }
  };

  const getPrefix = (type) => {
    switch (type) {
      case 'command': return '➜ portfolio git:(main) ';
      case 'system': return '[SYSTEM] ';
      default: return '';
    }
  };

  return (
    <motion.div
      className="fixed inset-0 z-[100] bg-gray-900 flex items-center justify-center"
      style={{ 
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        transform: 'none' // Override any global transforms
      }}
      initial={{ opacity: 1 }}
      exit={{ 
        opacity: 0,
        scale: 0.95,
        transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
      }}
    >
      {/* Terminal Window */}
      <motion.div
        className="w-full max-w-4xl mx-2 sm:mx-4 bg-black rounded-lg shadow-2xl border border-gray-700 overflow-hidden"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Terminal Header */}
        <div className="flex items-center gap-2 px-3 sm:px-4 py-2 sm:py-3 bg-gray-800 border-b border-gray-700">
          <div className="flex gap-1.5 sm:gap-2">
            <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-red-500"></div>
            <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-yellow-500"></div>
            <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-green-500"></div>
          </div>
          <span className="text-xs sm:text-sm text-gray-400 ml-2 sm:ml-4 truncate">portfolio-build-terminal</span>
          <div className="ml-auto text-xs text-gray-500 hidden sm:block">
            {mounted ? new Date().toLocaleTimeString() : ''}
          </div>
        </div>

        {/* Terminal Content */}
        <div className="p-3 sm:p-6 font-mono text-xs sm:text-sm min-h-[300px] sm:min-h-[400px] max-h-[400px] sm:max-h-[500px] overflow-hidden">
          {/* Welcome Message */}
          <motion.div
            className="text-purple-400 mb-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <div className="text-sm sm:text-lg font-bold">╔═══════════════════════════════════╗</div>
            <div className="text-sm sm:text-lg font-bold">║    CORBIN HERYET PORTFOLIO        ║</div>
            <div className="text-sm sm:text-lg font-bold">║    Full-Stack Developer           ║</div>
            <div className="text-sm sm:text-lg font-bold">╚═══════════════════════════════════╝</div>
          </motion.div>

          {/* Loading Lines */}
          <div className="space-y-1 sm:space-y-2">
            {displayedLines.map((line, index) => (
              <motion.div
                key={index}
                className={`${getLineColor(line.type)} flex items-center`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
              >
                <span className="text-blue-400 hidden sm:inline">{getPrefix(line.type)}</span>
                <span className="text-blue-400 sm:hidden">{line.type === 'command' ? '➜ ' : line.type === 'system' ? '[SYS] ' : ''}</span>
                <TypewriterText text={line.text} speed={20} />
              </motion.div>
            ))}
            
            {/* Cursor */}
            {isTyping && (
              <div className="flex items-center text-green-400">
                <span className="text-blue-400 hidden sm:inline">➜ portfolio git:(main) </span>
                <span className="text-blue-400 sm:hidden">➜ </span>
                <motion.div
                  className={`w-2 h-5 bg-green-400 ${showCursor ? 'opacity-100' : 'opacity-0'}`}
                  transition={{ duration: 0.1 }}
                />
              </div>
            )}
          </div>

          {/* Progress Bar */}
          {currentStep > 2 && currentStep < loadingSequence.length - 1 && (
            <motion.div
              className="mt-4 sm:mt-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <div className="text-gray-400 text-xs mb-2">Build Progress:</div>
              <div className="w-full bg-gray-700 rounded-full h-1.5 sm:h-2">
                <motion.div
                  className="bg-gradient-to-r from-purple-500 to-blue-500 h-1.5 sm:h-2 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${(currentStep / loadingSequence.length) * 100}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
              <div className="text-xs text-gray-500 mt-1">
                {Math.round((currentStep / loadingSequence.length) * 100)}% complete
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>

      {/* Particle Burst Effect */}
      {currentStep >= loadingSequence.length && (
        <ParticleBurst />
      )}
    </motion.div>
  );
}

// Typewriter component for individual lines
function TypewriterText({ text, speed = 20 }) {
  const [displayedText, setDisplayedText] = useState('');

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index < text.length) {
        setDisplayedText(text.slice(0, index + 1));
        index++;
      } else {
        clearInterval(timer);
      }
    }, speed);

    return () => clearInterval(timer);
  }, [text, speed]);

  return <span>{displayedText}</span>;
}

// Particle burst effect for the finale
function ParticleBurst() {
  return (
    <div className="absolute inset-0 pointer-events-none">
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-purple-500 rounded-full"
          style={{
            left: '50%',
            top: '50%',
          }}
          initial={{ scale: 0, x: 0, y: 0 }}
          animate={{
            scale: [0, 1, 0],
            x: (Math.random() - 0.5) * 800,
            y: (Math.random() - 0.5) * 600,
          }}
          transition={{
            duration: 1.5,
            delay: i * 0.05,
            ease: [0.16, 1, 0.3, 1]
          }}
        />
      ))}
    </div>
  );
}

"use client";

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function TypewriterEffect({ 
  texts = ["React & React Native", "Node.js & Express", "IoT Integrations", "NFC & BLE Technology ", "AWS & Cloud"], 
  speed = 100,
  deleteSpeed = 50,
  pauseTime = 2000 
}) {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (isPaused) {
        setIsPaused(false);
        setIsDeleting(true);
        return;
      }

      const fullText = texts[currentTextIndex];
      
      if (isDeleting) {
        setCurrentText(fullText.substring(0, currentText.length - 1));
        
        if (currentText === '') {
          setIsDeleting(false);
          setCurrentTextIndex((prev) => (prev + 1) % texts.length);
        }
      } else {
        setCurrentText(fullText.substring(0, currentText.length + 1));
        
        if (currentText === fullText) {
          setIsPaused(true);
        }
      }
    }, isPaused ? pauseTime : isDeleting ? deleteSpeed : speed);

    return () => clearTimeout(timeout);
  }, [currentText, isDeleting, isPaused, currentTextIndex, texts, speed, deleteSpeed, pauseTime]);

  return (
    <span className="inline-block">
      <span className="text-brand bg-gradient-to-r from-brand to-brand-soft bg-clip-text text-transparent">
        {currentText}
      </span>
      <motion.span
        className="inline-block w-0.5 h-[1em] bg-brand ml-1"
        animate={{ opacity: [1, 0] }}
        transition={{ duration: 0.8, repeat: Infinity, repeatType: "reverse" }}
      />
    </span>
  );
}

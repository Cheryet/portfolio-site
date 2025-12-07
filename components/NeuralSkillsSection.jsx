"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import SkillsNeuralNetwork from './SkillsNeuralNetwork';
import CleanSkillsList from './CleanSkillsList';
import { skillNodes } from '../data/skillsNetwork';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.3,
      staggerChildren: 0.05,
      delayChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { 
    opacity: 0, 
    y: 20, 
    transform: "translateZ(0)" 
  },
  visible: {
    opacity: 1,
    y: 0,
    transform: "translateZ(0)",
    transition: {
      duration: 0.3,
      ease: "easeOut"
    }
  }
};

/**
 * Neural Skills Section - Revolutionary skills visualization
 */
export default function NeuralSkillsSection() {
  const [viewMode, setViewMode] = useState('network');
  const [selectedSkill, setSelectedSkill] = useState(null);


  // Handle skill node click
  const handleSkillClick = (skill) => {
    setSelectedSkill(skill);
    // TODO: Open skill detail drawer/modal
    console.log('Clicked skill:', skill);
  };

  return (
    <motion.section
      className="py-12 sm:py-16 md:py-20 lg:py-24 relative"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={containerVariants}
      id="skills"
      aria-labelledby="skills-heading"
    >
      {/* Subtle background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-brand/[0.02] to-transparent dark:via-brand-soft/[0.03]" />
      
      <div className="container relative">
        {/* Section Header */}
        <motion.div className="mb-12 sm:mb-16 text-center" variants={itemVariants}>
          <motion.h2 
            id="skills-heading"
            className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-text-primary dark:text-text-inverse mb-4"
            variants={itemVariants}
          >
            {viewMode === 'network' ? 'Technical Expertise' : 'Technical Skills'}
          </motion.h2>
          <motion.p 
            className="text-lg sm:text-xl text-text-muted dark:text-text-inverse/80 px-4 sm:px-0 max-w-3xl mx-auto"
            variants={itemVariants}
          >
            {viewMode === 'network' 
              ? 'Explore my interconnected skill ecosystem through an interactive neural network visualization'
              : 'Comprehensive overview of my technical expertise and proficiency levels'
            }
          </motion.p>
        </motion.div>

        {/* View Toggle - Always visible */}
        <motion.div className="mb-8 flex justify-center" variants={itemVariants}>
          <div className="flex items-center bg-gray-100 dark:bg-surface-muted/60 rounded-lg p-1">
            <button
              onClick={() => setViewMode('network')}
              className={`
                flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-all duration-200
                ${viewMode === 'network' 
                  ? 'bg-white dark:bg-surface-muted text-text-primary dark:text-text-inverse shadow-sm' 
                  : 'text-text-muted dark:text-text-inverse/60 hover:text-text-primary dark:hover:text-text-inverse'
                }
              `}
            >
              Interactive
            </button>
            
            <button
              onClick={() => setViewMode('grid')}
              className={`
                flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-all duration-200
                ${viewMode === 'grid' 
                  ? 'bg-white dark:bg-surface-muted text-text-primary dark:text-text-inverse shadow-sm' 
                  : 'text-text-muted dark:text-text-inverse/60 hover:text-text-primary dark:hover:text-text-inverse'
                }
              `}
            >
              List View
            </button>
          </div>
        </motion.div>


        {/* Main Visualization */}
        <motion.div 
          className="relative"
          variants={itemVariants}
        >
          {viewMode === 'network' ? (
            <SkillsNeuralNetwork
              onNodeClick={handleSkillClick}
              className="min-h-[600px] sm:min-h-[700px] md:min-h-[750px] lg:min-h-[800px]"
            />
          ) : (
            <CleanSkillsList />
          )}
        </motion.div>


        {/* Specializations Footer */}
        <motion.div 
          className="mt-12 text-center"
          variants={itemVariants}
        >
          <p className="text-sm text-text-muted/80 dark:text-text-inverse/70 px-4 sm:px-0">
            <span className="text-brand dark:text-brand-soft font-medium">Core Specializations:</span>{' '}
            React • React Native • BLE & NFC Integrations
          </p>
        </motion.div>
      </div>
    </motion.section>
  );
}

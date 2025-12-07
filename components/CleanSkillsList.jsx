"use client";

import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Code2, 
  Server, 
  Smartphone, 
  Cloud, 
  Cpu, 
  Settings
} from 'lucide-react';
import { 
  skillNodes, 
  skillCategories,
  proficiencyLevels,
  getProficiencyLevel 
} from '../data/skillsNetwork';

// Category icons mapping
const categoryIcons = {
  Frontend: Code2,
  Backend: Server,
  Mobile: Smartphone,
  Cloud: Cloud,
  Hardware: Cpu,
  Tools: Settings
};

/**
 * Ultra-Clean Skill Item - Minimal and scannable
 */
function CleanSkillItem({ skill, index = 0 }) {
  const category = skillCategories[skill.category];
  const proficiencyLevel = getProficiencyLevel(skill.proficiency);
  const proficiencyData = proficiencyLevels[proficiencyLevel];
  const Icon = categoryIcons[skill.category] || Code2;
  const isHub = skill.isHub || false;

  return (
    <motion.div
      className="flex items-center py-2 px-3 rounded-lg hover:bg-gray-50 dark:hover:bg-surface-muted/40 transition-colors duration-150"
      initial={{ opacity: 0, y: 10 }}
      animate={{ 
        opacity: 1, 
        y: 0,
        transition: {
          delay: index * 0.01,
          duration: 0.2
        }
      }}
    >
      {/* Icon + Name */}
      <div className="flex items-center gap-3">
        <div 
          className={`flex h-8 w-8 items-center justify-center rounded-lg ${isHub ? 'ring-1 ring-offset-1' : ''}`}
          style={{ 
            backgroundColor: `${category.color}15`,
            color: category.color,
            ringColor: isHub ? category.color : 'transparent'
          }}
        >
          <Icon className="h-4 w-4" />
        </div>
        <div>
          <span className={`font-medium text-text-primary dark:text-text-inverse ${isHub ? 'text-base' : 'text-sm'}`}>
            {skill.label}
          </span>
          {isHub && (
            <span className="ml-2 px-1.5 py-0.5 text-xs font-medium bg-brand/10 text-brand dark:bg-brand-soft/20 dark:text-brand-soft rounded">
              Core
            </span>
          )}
        </div>
      </div>

    </motion.div>
  );
}

/**
 * Ultra-Clean Skills List - Everything visible, no scrolling needed
 */
export default function CleanSkillsList({ className = '' }) {
  const [showAll, setShowAll] = useState(false);
  
  // Get all skills, sorted by category and importance
  const sortedSkills = useMemo(() => {
    return skillNodes
      .slice() // Create copy to avoid mutating original
      .sort((a, b) => {
        // Hub skills first within each category
        if (a.category === b.category) {
          if (a.isHub && !b.isHub) return -1;
          if (!a.isHub && b.isHub) return 1;
          return b.proficiency - a.proficiency;
        }
        // Then by category order
        const categoryOrder = ['Frontend', 'Backend', 'Mobile', 'Cloud', 'Hardware', 'Tools'];
        return categoryOrder.indexOf(a.category) - categoryOrder.indexOf(b.category);
      });
  }, []);

  // Top 6 most important skills - first 2 are core hubs
  const topSkills = useMemo(() => {
    const topSix = [
      'javascript',    // Core hub 1
      'aws',          // Core hub 2
      'react',        // Key frontend
      'react-native', // Key mobile
      'ble',          // Key hardware integration
      'nfc'           // Key hardware integration
    ];
    return topSix.map(id => sortedSkills.find(skill => skill.id === id)).filter(Boolean);
  }, [sortedSkills]);

  const displayedSkills = showAll ? sortedSkills : topSkills;


  return (
    <div className={`max-w-4xl mx-auto ${className}`}>
      {/* Clean Header */}

      {/* Clean Skills List */}
      <motion.div 
        className="bg-white/80 dark:bg-surface-muted/60 rounded-xl border border-gray-200/60 dark:border-border-dark/40 backdrop-blur-sm p-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
      >
        {/* Skills Grid - 2 columns for clean layout with top 6 skills */}
        <div className="grid sm:grid-cols-2 gap-x-8">
          <AnimatePresence>
            {displayedSkills.map((skill, index) => (
              <CleanSkillItem
                key={skill.id}
                skill={skill}
                index={index}
              />
            ))}
          </AnimatePresence>
        </div>

        {/* See More Button */}
        {!showAll && topSkills.length < sortedSkills.length && (
          <motion.div 
            className="mt-6 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <button
              onClick={() => setShowAll(true)}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-brand dark:text-brand-soft hover:bg-brand/5 dark:hover:bg-brand-soft/5 rounded-lg transition-colors"
            >
              Show {sortedSkills.length - topSkills.length} more skills
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </motion.div>
        )}

        {/* Show Less Button */}
        {showAll && (
          <motion.div 
            className="mt-6 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <button
              onClick={() => setShowAll(false)}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-brand dark:text-brand-soft hover:bg-brand/5 dark:hover:bg-brand-soft/5 rounded-lg transition-colors"
            >
              Show less
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
              </svg>
            </button>
          </motion.div>
        )}
      </motion.div>

      {/* Simple Footer */}
      <motion.div
        className="text-center mt-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.3 }}
      >
        <p className="text-sm text-text-muted dark:text-text-inverse/70">
          All skills have been used in production environments • Ready for immediate deployment
        </p>
      </motion.div>
    </div>
  );
}

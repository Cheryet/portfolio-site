"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Code2, 
  Server, 
  Smartphone, 
  Cloud, 
  Cpu, 
  Settings,
  Filter,
  X,
  Grid3X3,
  Network,
  Sparkles
} from 'lucide-react';
import { skillCategories, filterPresets } from '../data/skillsNetwork';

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
 * Animated Filter Chip Component
 */
function FilterChip({ 
  category, 
  isActive, 
  onClick, 
  count = 0,
  index = 0 
}) {
  const Icon = categoryIcons[category.id] || Filter;
  
  return (
    <motion.button
      onClick={() => onClick(category.id)}
      className={`
        group relative inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium
        transition-all duration-300 ease-out
        ${isActive 
          ? 'bg-brand text-white shadow-brand-lg' 
          : 'bg-white/80 dark:bg-surface-muted/60 text-text-primary dark:text-text-inverse border border-gray-200/60 dark:border-border-dark/40 hover:border-brand/40 dark:hover:border-brand-soft/40'
        }
        backdrop-blur-sm hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-brand/40 focus:ring-offset-2
      `}
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ 
        opacity: 1, 
        scale: 1, 
        y: 0,
        transition: {
          delay: index * 0.1,
          duration: 0.4,
          ease: [0.16, 1, 0.3, 1]
        }
      }}
      whileHover={{ 
        scale: 1.05,
        y: -2,
        transition: { duration: 0.2 }
      }}
      whileTap={{ scale: 0.95 }}
    >
      {/* Background glow effect */}
      <motion.div
        className="absolute inset-0 rounded-full bg-gradient-to-r from-brand/20 to-brand-soft/20 opacity-0 group-hover:opacity-100"
        animate={{
          opacity: isActive ? 1 : 0
        }}
        transition={{ duration: 0.3 }}
      />
      
      {/* Icon */}
      <motion.div
        animate={{
          rotate: isActive ? 360 : 0,
          color: isActive ? '#FFFFFF' : category.color
        }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      >
        <Icon className="w-4 h-4" />
      </motion.div>
      
      {/* Label */}
      <span className="relative z-10">
        {category.label}
      </span>
      
      {/* Count badge */}
      {count > 0 && (
        <motion.span
          className={`
            relative z-10 px-1.5 py-0.5 text-xs rounded-full font-semibold
            ${isActive 
              ? 'bg-white/20 text-white' 
              : 'bg-brand/10 text-brand dark:bg-brand-soft/20 dark:text-brand-soft'
            }
          `}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: index * 0.1 + 0.2, type: "spring", stiffness: 300 }}
        >
          {count}
        </motion.span>
      )}
      
      {/* Active indicator */}
      {isActive && (
        <motion.div
          className="absolute inset-0 rounded-full border-2 border-white/30"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.3 }}
        />
      )}
    </motion.button>
  );
}

/**
 * Preset Filter Button Component
 */
function PresetButton({ 
  preset, 
  label, 
  isActive, 
  onClick, 
  index = 0 
}) {
  return (
    <motion.button
      onClick={() => onClick(preset)}
      className={`
        relative inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium
        transition-all duration-200
        ${isActive 
          ? 'bg-brand/10 text-brand dark:bg-brand-soft/20 dark:text-brand-soft border border-brand/30 dark:border-brand-soft/30' 
          : 'text-text-muted dark:text-text-inverse/60 hover:text-text-primary dark:hover:text-text-inverse hover:bg-gray-100 dark:hover:bg-surface-muted/40'
        }
      `}
      initial={{ opacity: 0, x: -10 }}
      animate={{ 
        opacity: 1, 
        x: 0,
        transition: {
          delay: index * 0.05,
          duration: 0.3
        }
      }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <Sparkles className="w-3 h-3" />
      {label}
    </motion.button>
  );
}

/**
 * View Mode Toggle Component
 */
function ViewModeToggle({ viewMode, onViewModeChange }) {
  return (
    <div className="flex items-center bg-gray-100 dark:bg-surface-muted/60 rounded-lg p-1">
      <motion.button
        onClick={() => onViewModeChange('network')}
        className={`
          flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-all duration-200
          ${viewMode === 'network' 
            ? 'bg-white dark:bg-surface-muted text-text-primary dark:text-text-inverse shadow-sm' 
            : 'text-text-muted dark:text-text-inverse/60 hover:text-text-primary dark:hover:text-text-inverse'
          }
        `}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <Network className="w-4 h-4" />
        Interactive
      </motion.button>
      
      <motion.button
        onClick={() => onViewModeChange('grid')}
        className={`
          flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-all duration-200
          ${viewMode === 'grid' 
            ? 'bg-white dark:bg-surface-muted text-text-primary dark:text-text-inverse shadow-sm' 
            : 'text-text-muted dark:text-text-inverse/60 hover:text-text-primary dark:hover:text-text-inverse'
          }
        `}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <Grid3X3 className="w-4 h-4" />
        Professional
      </motion.button>
    </div>
  );
}

/**
 * Main Network Filters Component
 */
export default function NetworkFilters({
  activeFilters = [],
  onFiltersChange,
  viewMode = 'network',
  onViewModeChange,
  skillCounts = {},
  className = ''
}) {
  const [activePreset, setActivePreset] = useState(null);
  const [showAllFilters, setShowAllFilters] = useState(false);

  // Handle category filter toggle
  const handleCategoryToggle = (categoryId) => {
    const newFilters = activeFilters.includes(categoryId)
      ? activeFilters.filter(id => id !== categoryId)
      : [...activeFilters, categoryId];
    
    onFiltersChange(newFilters);
    setActivePreset(null); // Clear preset when manually changing filters
  };

  // Handle preset selection
  const handlePresetSelect = (presetKey) => {
    const preset = filterPresets[presetKey];
    if (preset) {
      onFiltersChange(preset);
      setActivePreset(presetKey);
    }
  };

  // Clear all filters
  const handleClearAll = () => {
    onFiltersChange([]);
    setActivePreset(null);
  };

  // Check if current filters match a preset
  useEffect(() => {
    const matchingPreset = Object.entries(filterPresets).find(([key, preset]) => {
      return preset.length === activeFilters.length && 
             preset.every(category => activeFilters.includes(category));
    });
    
    setActivePreset(matchingPreset ? matchingPreset[0] : null);
  }, [activeFilters]);

  const categories = Object.values(skillCategories);
  const hasActiveFilters = activeFilters.length > 0;

  return (
    <div className={`space-y-4 ${className}`}>
      {/* Header with view toggle */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <h3 className="text-lg font-semibold text-text-primary dark:text-text-inverse">
            Skills Network
          </h3>
          {hasActiveFilters && (
            <motion.button
              onClick={handleClearAll}
              className="flex items-center gap-1 px-2 py-1 text-xs text-text-muted dark:text-text-inverse/60 hover:text-text-primary dark:hover:text-text-inverse transition-colors"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <X className="w-3 h-3" />
              Clear all
            </motion.button>
          )}
        </div>
        
        <ViewModeToggle 
          viewMode={viewMode} 
          onViewModeChange={onViewModeChange} 
        />
      </div>

      {/* Quick presets */}
      <div className="space-y-2">
        <p className="text-xs font-medium text-text-muted dark:text-text-inverse/70 uppercase tracking-wider">
          Quick Filters
        </p>
        <div className="flex flex-wrap gap-2">
          {Object.entries(filterPresets).map(([key, preset], index) => (
            <PresetButton
              key={key}
              preset={key}
              label={key.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
              isActive={activePreset === key}
              onClick={handlePresetSelect}
              index={index}
            />
          ))}
        </div>
      </div>

      {/* Category filters */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <p className="text-xs font-medium text-text-muted dark:text-text-inverse/70 uppercase tracking-wider">
            Categories
          </p>
          <button
            onClick={() => setShowAllFilters(!showAllFilters)}
            className="text-xs text-brand dark:text-brand-soft hover:underline"
          >
            {showAllFilters ? 'Show less' : 'Show all'}
          </button>
        </div>
        
        <div className="flex flex-wrap gap-3">
          {categories
            .slice(0, showAllFilters ? categories.length : 4)
            .map((category, index) => (
              <FilterChip
                key={category.id}
                category={category}
                isActive={activeFilters.includes(category.id)}
                onClick={handleCategoryToggle}
                count={skillCounts[category.id] || 0}
                index={index}
              />
            ))}
        </div>
        
        {/* Show more indicator */}
        {!showAllFilters && categories.length > 4 && (
          <motion.button
            onClick={() => setShowAllFilters(true)}
            className="flex items-center gap-2 px-4 py-2 text-sm text-text-muted dark:text-text-inverse/60 hover:text-text-primary dark:hover:text-text-inverse transition-colors"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <span>+{categories.length - 4} more categories</span>
          </motion.button>
        )}
      </div>

      {/* Active filters summary */}
      <AnimatePresence>
        {hasActiveFilters && (
          <motion.div
            className="flex items-center gap-2 p-3 bg-brand/5 dark:bg-brand-soft/10 rounded-lg border border-brand/20 dark:border-brand-soft/20"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Filter className="w-4 h-4 text-brand dark:text-brand-soft" />
            <span className="text-sm text-text-primary dark:text-text-inverse">
              Showing {activeFilters.length} categor{activeFilters.length === 1 ? 'y' : 'ies'}
            </span>
            <div className="flex flex-wrap gap-1 ml-2">
              {activeFilters.map(filterId => {
                const category = categories.find(c => c.id === filterId);
                return category ? (
                  <span
                    key={filterId}
                    className="px-2 py-0.5 text-xs bg-brand/10 dark:bg-brand-soft/20 text-brand dark:text-brand-soft rounded"
                  >
                    {category.label}
                  </span>
                ) : null;
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

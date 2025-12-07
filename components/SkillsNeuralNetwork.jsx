"use client";

import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from 'next-themes';
import { NetworkPhysics } from '../utils/networkPhysics';
import { 
  skillNodes, 
  skillCategories, 
  getConnectionStrength, 
  filterPresets,
  proficiencyLevels,
  getProficiencyLevel 
} from '../data/skillsNetwork';

/**
 * High-performance canvas renderer for the neural network
 */
class NetworkRenderer {
  constructor(canvas, isDarkMode = false) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.isDarkMode = isDarkMode;
    this.devicePixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    
    // Animation state
    this.animationFrame = null;
    this.lastFrameTime = 0;
    this.fps = 60;
    this.frameInterval = 1000 / this.fps;
    
    // Interaction state
    this.hoveredNode = null;
    this.selectedNode = null;
    this.mousePosition = { x: 0, y: 0 };
    
    // Visual effects
    this.pulseAnimations = new Map();
    this.glowEffects = new Map();
    
    this.setupCanvas();
  }

  setupCanvas() {
    const rect = this.canvas.getBoundingClientRect();
    this.canvas.width = rect.width * this.devicePixelRatio;
    this.canvas.height = rect.height * this.devicePixelRatio;
    this.ctx.scale(this.devicePixelRatio, this.devicePixelRatio);
    
    // Set canvas style dimensions
    this.canvas.style.width = rect.width + 'px';
    this.canvas.style.height = rect.height + 'px';
    
    // Enable smooth rendering
    this.ctx.imageSmoothingEnabled = true;
    this.ctx.imageSmoothingQuality = 'high';
  }

  setTheme(isDarkMode) {
    this.isDarkMode = isDarkMode;
  }

  clear() {
    const rect = this.canvas.getBoundingClientRect();
    this.ctx.clearRect(0, 0, rect.width, rect.height);
  }

  /**
   * Draw connection lines between nodes
   */
  drawConnections(connections, nodePositions, time) {
    connections.forEach(connection => {
      const fromPos = nodePositions[connection.fromId];
      const toPos = nodePositions[connection.toId];
      
      if (!fromPos || !toPos) return;
      
      const { from, to, strength } = connection;
      
      // Calculate line properties
      const distance = Math.sqrt(
        Math.pow(to.x - from.x, 2) + Math.pow(to.y - from.y, 2)
      );
      
      // Skip very long connections for performance
      if (distance > 400) return;
      
      // Dynamic opacity based on strength and distance
      const baseOpacity = this.isDarkMode ? 0.4 : 0.3;
      const opacity = baseOpacity * strength * Math.min(1, 200 / distance);
      
      // Enhanced opacity for hovered connections
      const isConnectedToHovered = this.hoveredNode && 
        (connection.fromId === this.hoveredNode || connection.toId === this.hoveredNode);
      const finalOpacity = isConnectedToHovered ? opacity * 2.5 : opacity;
      
      // Line width based on strength
      const lineWidth = 1 + (strength * 2);
      
      // Color based on theme
      const baseColor = this.isDarkMode ? '139, 92, 246' : '115, 73, 251'; // Purple
      
      this.ctx.beginPath();
      this.ctx.moveTo(from.x, from.y);
      this.ctx.lineTo(to.x, to.y);
      this.ctx.strokeStyle = `rgba(${baseColor}, ${finalOpacity})`;
      this.ctx.lineWidth = lineWidth;
      this.ctx.lineCap = 'round';
      this.ctx.stroke();
      
      // Add glow effect for strong connections in dark mode
      if (this.isDarkMode && strength > 0.7) {
        this.ctx.beginPath();
        this.ctx.moveTo(from.x, from.y);
        this.ctx.lineTo(to.x, to.y);
        this.ctx.strokeStyle = `rgba(${baseColor}, ${finalOpacity * 0.3})`;
        this.ctx.lineWidth = lineWidth + 4;
        this.ctx.stroke();
      }
    });
  }

  /**
   * Draw skill nodes with category colors and effects
   */
  drawNodes(nodePositions, skills, time) {
    Object.entries(nodePositions).forEach(([skillId, position]) => {
      const skill = skills.find(s => s.id === skillId);
      if (!skill) return;
      
      const { x, y, radius } = position;
      
      // Validate position coordinates - use defaults if invalid
      const safeX = isFinite(x) ? x : 0;
      const safeY = isFinite(y) ? y : 0;
      const safeRadius = isFinite(radius) && radius > 0 ? radius : 20;
      
      if (!isFinite(x) || !isFinite(y) || !isFinite(radius)) {
        console.warn(`Invalid position for skill ${skillId}, using defaults:`, { x, y, radius });
      }
      const category = skillCategories[skill.category];
      const proficiencyLevel = skill.proficiency ? getProficiencyLevel(skill.proficiency) : 'advanced';
      const isHub = skill.isHub || false;
      
      // Node state
      const isHovered = this.hoveredNode === skillId;
      const isSelected = this.selectedNode === skillId;
      const isConnectedToHovered = this.hoveredNode && 
        skill.connections.includes(this.hoveredNode);
      
      // Dynamic sizing with validation
      const baseRadius = Math.max(10, safeRadius * 0.8); // Ensure minimum radius
      const hoverScale = isHovered ? 1.3 : (isConnectedToHovered ? 1.1 : 1);
      const finalRadius = baseRadius * hoverScale;
      
      // Pulsing animation based on proficiency (use default if no proficiency)
      const pulseIntensity = skill.proficiency ? Math.min(1, Math.max(0, skill.proficiency / 100)) : 0.8;
      const pulseSpeed = Math.max(0.1, category?.pulseSpeed || 1); // Ensure valid speed
      const pulse = 1 + Math.sin(time * pulseSpeed) * 0.1 * pulseIntensity;
      const animatedRadius = Math.max(5, finalRadius * pulse); // Ensure minimum animated radius
      
      // Colors with safe access
      const nodeColor = category?.color || '#7349FB';
      const proficiencyColor = proficiencyLevels[proficiencyLevel]?.color || '#7349FB';
      
      // Enhanced glow for hub nodes and hover states
      if (this.isDarkMode && (isHovered || isConnectedToHovered || isHub)) {
        const glowRadius = animatedRadius + (isHub ? 25 : 15);
        const glowIntensity = isHub ? '60' : '40';
        
        // Create gradient with safe values
        const gradient = this.ctx.createRadialGradient(safeX, safeY, animatedRadius, safeX, safeY, glowRadius);
        gradient.addColorStop(0, `${nodeColor}${glowIntensity}`);
        gradient.addColorStop(1, `${nodeColor}00`);
        
        this.ctx.beginPath();
        this.ctx.arc(safeX, safeY, glowRadius, 0, Math.PI * 2);
        this.ctx.fillStyle = gradient;
        this.ctx.fill();
      }
      
      // Main node circle
      this.ctx.beginPath();
      this.ctx.arc(safeX, safeY, animatedRadius, 0, Math.PI * 2);
      
      // Gradient fill with safe coordinates
      const gradient = this.ctx.createRadialGradient(
        safeX - animatedRadius * 0.3, 
        safeY - animatedRadius * 0.3, 
        0,
        safeX, safeY, animatedRadius
      );
      
      if (this.isDarkMode) {
        gradient.addColorStop(0, `${nodeColor}CC`);
        gradient.addColorStop(1, `${nodeColor}88`);
      } else {
        gradient.addColorStop(0, `${nodeColor}DD`);
        gradient.addColorStop(1, `${nodeColor}AA`);
      }
      
      this.ctx.fillStyle = gradient;
      this.ctx.fill();
      
      // Enhanced border for hub nodes
      const borderWidth = isHub ? 4 : (isHovered ? 3 : 1);
      const borderOpacity = isHub ? (this.isDarkMode ? '80' : '60') : (isHovered ? 'FF' : (this.isDarkMode ? '40' : '20'));
      this.ctx.strokeStyle = isHovered ? '#FFFFFF' : (isHub ? `${nodeColor}${borderOpacity}` : (this.isDarkMode ? '#FFFFFF40' : '#00000020'));
      this.ctx.lineWidth = borderWidth;
      this.ctx.stroke();
      
      // Proficiency indicator (inner circle)
      const proficiencyRadius = animatedRadius * 0.4;
      this.ctx.beginPath();
      this.ctx.arc(x, y, proficiencyRadius, 0, Math.PI * 2);
      this.ctx.fillStyle = `${proficiencyColor}BB`;
      this.ctx.fill();
      
      // Enhanced skill label with AAA accessibility compliance
      if (animatedRadius > 15) {
        const fontSize = isHub ? Math.min(16, animatedRadius * 0.3) : Math.min(12, animatedRadius * 0.4);
        const fontWeight = isHub ? 'bold' : 'normal';
        this.ctx.font = `${fontWeight} ${fontSize}px Inter, sans-serif`;
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'middle';
        
        if (this.isDarkMode) {
          // Dark mode: White text with black shadow
          this.ctx.fillStyle = '#FFFFFF';
          this.ctx.shadowColor = '#000000';
          this.ctx.shadowBlur = isHub ? 6 : 4;
          this.ctx.shadowOffsetX = isHub ? 2 : 1;
          this.ctx.shadowOffsetY = isHub ? 2 : 1;
        } else {
          // Light mode: White text with strong dark shadow for AAA contrast
          this.ctx.fillStyle = '#FFFFFF';
          this.ctx.shadowColor = '#000000';
          this.ctx.shadowBlur = isHub ? 8 : 6;
          this.ctx.shadowOffsetX = 0;
          this.ctx.shadowOffsetY = 0;
          
          // Add stroke for extra contrast in light mode
          this.ctx.strokeStyle = '#000000';
          this.ctx.lineWidth = isHub ? 3 : 2;
          this.ctx.strokeText(skill.label, safeX, safeY);
        }
        
        this.ctx.fillText(skill.label, safeX, safeY);
        
        // Reset shadow and stroke
        this.ctx.shadowColor = 'transparent';
        this.ctx.shadowBlur = 0;
        this.ctx.shadowOffsetX = 0;
        this.ctx.shadowOffsetY = 0;
        this.ctx.strokeStyle = 'transparent';
        this.ctx.lineWidth = 1;
      }
    });
  }

  /**
   * Main render loop
   */
  render(physics, skills, time) {
    this.clear();
    
    const nodePositions = physics.getNodePositions();
    const connections = physics.getConnections();
    
    // Draw connections first (behind nodes)
    this.drawConnections(connections, nodePositions, time);
    
    // Draw nodes on top
    this.drawNodes(nodePositions, skills, time);
  }

  /**
   * Handle mouse interactions
   */
  handleMouseMove(event, physics, skills) {
    const rect = this.canvas.getBoundingClientRect();
    this.mousePosition = {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top
    };
    
    // Find hovered node
    const nodePositions = physics.getNodePositions();
    let newHoveredNode = null;
    
    Object.entries(nodePositions).forEach(([skillId, position]) => {
      const distance = Math.sqrt(
        Math.pow(this.mousePosition.x - position.x, 2) + 
        Math.pow(this.mousePosition.y - position.y, 2)
      );
      
      if (distance <= position.radius) {
        newHoveredNode = skillId;
      }
    });
    
    if (newHoveredNode !== this.hoveredNode) {
      this.hoveredNode = newHoveredNode;
      // Trigger re-render for hover effects
      return true;
    }
    
    return false;
  }

  handleClick(event, physics, skills, onNodeClick) {
    if (this.hoveredNode && onNodeClick) {
      const skill = skills.find(s => s.id === this.hoveredNode);
      onNodeClick(skill);
    }
  }

  destroy() {
    if (this.animationFrame) {
      cancelAnimationFrame(this.animationFrame);
    }
  }
}

/**
 * Main Skills Neural Network Component
 */
export default function SkillsNeuralNetwork({ 
  className = '',
  onNodeClick = null,
  viewMode = 'network' // 'network' or 'grid'
}) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const rendererRef = useRef(null);
  const physicsRef = useRef(null);
  const animationRef = useRef(null);
  
  const { theme, systemTheme } = useTheme();
  const [isInitialized, setIsInitialized] = useState(false);
  const [hoveredSkill, setHoveredSkill] = useState(null);
  
  const isDarkMode = theme === 'dark' || (theme === 'system' && systemTheme === 'dark');

  /**
   * Initialize the network visualization
   */
  const initializeNetwork = useCallback(() => {
    if (!canvasRef.current || !containerRef.current) return;
    
    const container = containerRef.current;
    const rect = container.getBoundingClientRect();
    
    // Initialize physics simulation
    const physics = new NetworkPhysics(rect.width, rect.height);
    
    // Add all skill nodes
    skillNodes.forEach(skill => {
      physics.addNode(skill);
    });
    
    // Add connections based on skill relationships
    skillNodes.forEach(skill => {
      skill.connections.forEach(connectedSkillId => {
        const strength = getConnectionStrength(skill.id, connectedSkillId);
        physics.addConnection(skill.id, connectedSkillId, strength);
      });
    });
    
    // Initialize renderer
    const renderer = new NetworkRenderer(canvasRef.current, isDarkMode);
    
    // Store references
    physicsRef.current = physics;
    rendererRef.current = renderer;
    
    // Start physics simulation
    physics.start();
    
    setIsInitialized(true);
  }, [isDarkMode]);

  /**
   * Animation loop with performance optimization
   */
  const animate = useCallback((timestamp) => {
    if (!rendererRef.current || !physicsRef.current) return;
    
    const time = timestamp * 0.001; // Convert to seconds
    
    // Throttle frame rate on mobile for better performance
    const isMobile = window.innerWidth < 768;
    const targetFPS = isMobile ? 30 : 60;
    const frameInterval = 1000 / targetFPS;
    
    // Initialize lastTime if it doesn't exist
    if (!animate.lastTime) {
      animate.lastTime = timestamp;
    }
    
    const deltaTime = timestamp - animate.lastTime;
    
    if (deltaTime >= frameInterval) {
      rendererRef.current.render(physicsRef.current, skillNodes, time);
      animate.lastTime = timestamp;
    }
    
    animationRef.current = requestAnimationFrame(animate);
  }, []);

  /**
   * Handle mouse events
   */
  const handleMouseMove = useCallback((event) => {
    if (!rendererRef.current || !physicsRef.current) return;
    
    const shouldRerender = rendererRef.current.handleMouseMove(
      event, 
      physicsRef.current, 
      skillNodes
    );
    
    // Update hovered skill for tooltip
    const hoveredId = rendererRef.current.hoveredNode;
    const skill = hoveredId ? skillNodes.find(s => s.id === hoveredId) : null;
    setHoveredSkill(skill);
  }, []);

  const handleClick = useCallback((event) => {
    if (!rendererRef.current || !physicsRef.current) return;
    
    rendererRef.current.handleClick(event, physicsRef.current, skillNodes, onNodeClick);
  }, [onNodeClick]);

  /**
   * Handle window resize
   */
  const handleResize = useCallback(() => {
    if (!containerRef.current || !physicsRef.current || !rendererRef.current) return;
    
    const rect = containerRef.current.getBoundingClientRect();
    physicsRef.current.resize(rect.width, rect.height);
    rendererRef.current.setupCanvas();
  }, []);

  // Initialize on mount
  useEffect(() => {
    initializeNetwork();
    
    // Start animation loop
    animationRef.current = requestAnimationFrame(animate);
    
    // Add resize listener
    window.addEventListener('resize', handleResize);
    
    return () => {
      // Cleanup
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      if (physicsRef.current) {
        physicsRef.current.stop();
      }
      if (rendererRef.current) {
        rendererRef.current.destroy();
      }
      window.removeEventListener('resize', handleResize);
    };
  }, [initializeNetwork, animate, handleResize]);

  // Update theme
  useEffect(() => {
    if (rendererRef.current) {
      rendererRef.current.setTheme(isDarkMode);
    }
  }, [isDarkMode]);


  return (
    <div 
      ref={containerRef}
      className={`relative w-full h-full min-h-[600px] sm:min-h-[700px] md:min-h-[750px] overflow-hidden rounded-2xl border border-gray-200/60 dark:border-border-dark/40 bg-white/80 dark:bg-surface-muted/60 backdrop-blur-xl ${className}`}
    >
      {/* Canvas for network rendering */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full cursor-pointer"
        onMouseMove={handleMouseMove}
        onClick={handleClick}
        style={{ touchAction: 'none' }}
      />
      
      {/* Loading state */}
      {!isInitialized && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center space-y-4">
            <div className="w-8 h-8 border-2 border-brand border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="text-sm text-text-muted dark:text-text-inverse/70">
              Initializing neural network...
            </p>
          </div>
        </div>
      )}
      
      {/* Skill tooltip */}
      <AnimatePresence>
        {hoveredSkill && (
          <motion.div
            className="absolute pointer-events-none z-10 bg-white dark:bg-surface-muted border border-gray-200 dark:border-border-dark rounded-lg p-3 shadow-lg"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.2 }}
            style={{
              left: rendererRef.current?.mousePosition.x + 15,
              top: rendererRef.current?.mousePosition.y - 10
            }}
          >
            <h4 className="font-semibold text-text-primary dark:text-text-inverse">
              {hoveredSkill.label}
            </h4>
            <p className="text-sm text-text-muted dark:text-text-inverse/70">
              {hoveredSkill.category}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

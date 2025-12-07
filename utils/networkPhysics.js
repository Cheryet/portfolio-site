/**
 * Custom Physics Engine for Neural Network Skills Visualization
 * Lightweight force-directed graph simulation optimized for performance
 */

// Physics constants - responsive for different screen sizes
function getPhysicsConfig(width, height) {
  const isMobile = width < 768;
  const isTablet = width < 1024;
  
  if (isMobile) {
    return {
      // Mobile: Use full space layout
      ATTRACTION_STRENGTH: 0.006,
      REPULSION_STRENGTH: 1200, // Stronger repulsion to spread out
      CENTER_STRENGTH: 0.002, // Weaker center force to allow spreading
      CATEGORY_CLUSTERING: 0.002, // Weaker clustering for more spread
      
      MIN_DISTANCE: 100, // Even more space between nodes
      MAX_DISTANCE: 300,
      CONNECTION_DISTANCE: 130,
      HUB_MIN_DISTANCE: 160, // Much more space around hubs
      
      DAMPING: 0.92, // Higher damping for stability
      MIN_VELOCITY: 0.05,
      MAX_VELOCITY: 2,
      STABILIZATION_THRESHOLD: 0.02,
      
      BOUNDS_PADDING: 40, // Less padding to use more space
      NODE_RADIUS: 15
    };
  } else if (isTablet) {
    return {
      // Tablet: Medium settings
      ATTRACTION_STRENGTH: 0.012,
      REPULSION_STRENGTH: 1200,
      CENTER_STRENGTH: 0.006,
      CATEGORY_CLUSTERING: 0.008,
      
      MIN_DISTANCE: 90,
      MAX_DISTANCE: 300,
      CONNECTION_DISTANCE: 135,
      HUB_MIN_DISTANCE: 150,
      
      DAMPING: 0.90,
      MIN_VELOCITY: 0.06,
      MAX_VELOCITY: 3,
      STABILIZATION_THRESHOLD: 0.025,
      
      BOUNDS_PADDING: 90,
      NODE_RADIUS: 20
    };
  } else {
    return {
      // Desktop: Full settings
      ATTRACTION_STRENGTH: 0.015,
      REPULSION_STRENGTH: 1500,
      CENTER_STRENGTH: 0.008,
      CATEGORY_CLUSTERING: 0.01,
      
      MIN_DISTANCE: 120,
      MAX_DISTANCE: 400,
      CONNECTION_DISTANCE: 180,
      HUB_MIN_DISTANCE: 200,
      
      DAMPING: 0.88,
      MIN_VELOCITY: 0.08,
      MAX_VELOCITY: 4,
      STABILIZATION_THRESHOLD: 0.03,
      
      BOUNDS_PADDING: 120,
      NODE_RADIUS: 25
    };
  }
}

/**
 * Vector2D utility class for physics calculations
 */
class Vector2D {
  constructor(x = 0, y = 0) {
    this.x = x;
    this.y = y;
  }

  add(vector) {
    this.x += vector.x;
    this.y += vector.y;
    return this;
  }

  subtract(vector) {
    this.x -= vector.x;
    this.y -= vector.y;
    return this;
  }

  multiply(scalar) {
    this.x *= scalar;
    this.y *= scalar;
    return this;
  }

  magnitude() {
    return Math.sqrt(this.x * this.x + this.y * this.y);
  }

  normalize() {
    const mag = this.magnitude();
    if (mag > 0 && isFinite(mag)) {
      this.x /= mag;
      this.y /= mag;
    } else {
      // Reset to zero vector if magnitude is invalid
      this.x = 0;
      this.y = 0;
    }
    return this;
  }

  limit(max) {
    const mag = this.magnitude();
    if (mag > max) {
      this.normalize().multiply(max);
    }
    return this;
  }

  distance(vector) {
    const dx = this.x - vector.x;
    const dy = this.y - vector.y;
    return Math.sqrt(dx * dx + dy * dy);
  }

  clone() {
    return new Vector2D(this.x, this.y);
  }
}

/**
 * Physics Node representing a skill in the network
 */
class PhysicsNode {
  constructor(skill, position = null, config) {
    this.id = skill.id;
    this.skill = skill;
    
    // Better initial positioning with more spread
    this.position = position || new Vector2D(
      (Math.random() - 0.5) * 600,
      (Math.random() - 0.5) * 600
    );
    this.velocity = new Vector2D();
    this.force = new Vector2D();
    
    // Hub nodes have significantly more mass and size
    const isHub = skill.isHub || false;
    const hubMultiplier = isHub ? 3 : 1;
    
    // Use default proficiency if not provided (simplified data structure)
    const proficiency = skill.proficiency || 80;
    this.mass = (1 + (proficiency / 100)) * hubMultiplier;
    this.radius = (config.NODE_RADIUS + (proficiency / 10)) * hubMultiplier;
    this.isHub = isHub;
    this.hubParent = skill.hubParent || null;
    this.fixed = false; // Can be pinned for user interaction
    this.category = skill.category;
  }

  applyForce(force) {
    // F = ma, so a = F/m
    const acceleration = force.clone().multiply(1 / this.mass);
    this.velocity.add(acceleration);
  }

  update(config) {
    if (this.fixed) return;

    // Apply forces to velocity
    this.velocity.add(this.force);
    
    // Update position
    this.position.add(this.velocity);
    
    // Apply damping
    this.velocity.multiply(config.DAMPING);
    
    // Limit velocity
    this.velocity.limit(config.MAX_VELOCITY);
    
    // Reset forces
    this.force = new Vector2D();
  }

  isStable(config) {
    return this.velocity.magnitude() < config.STABILIZATION_THRESHOLD;
  }
}

/**
 * Main Physics Simulation Engine
 */
export class NetworkPhysics {
  constructor(containerWidth, containerHeight) {
    this.width = containerWidth;
    this.height = containerHeight;
    this.center = new Vector2D(containerWidth / 2, containerHeight / 2);
    
    // Get responsive physics config
    this.config = getPhysicsConfig(containerWidth, containerHeight);
    
    this.nodes = new Map();
    this.connections = [];
    this.isRunning = false;
    this.animationId = null;
    
    // Performance tracking
    this.frameCount = 0;
    this.lastStabilityCheck = 0;
    
    // Category positions for clustering
    this.categoryPositions = this.calculateCategoryPositions();
  }

  /**
   * Calculate ideal positions for each category to create natural clustering with better spacing
   */
  calculateCategoryPositions() {
    const categories = ['Frontend', 'Backend', 'Mobile', 'Cloud', 'Hardware', 'Tools'];
    const positions = {};
    // Better mobile spacing - use full available space
    const isMobile = this.width < 768;
    const baseRadius = Math.min(this.width, this.height) * (isMobile ? 0.4 : 0.35);
    const radius = Math.max(isMobile ? 200 : 120, baseRadius); // Much wider spread on mobile
    
    categories.forEach((category, index) => {
      const angle = (index / categories.length) * Math.PI * 2;
      // Add more randomness to spread categories wider
      const variationAmount = isMobile ? 80 : 50; // More variation on mobile
      const radiusVariation = radius + (Math.random() - 0.5) * variationAmount;
      positions[category] = new Vector2D(
        this.center.x + Math.cos(angle) * radiusVariation,
        this.center.y + Math.sin(angle) * radiusVariation
      );
    });
    
    return positions;
  }

  /**
   * Add a skill node to the simulation
   */
  addNode(skill, position = null) {
    // Use category-based positioning if no position provided
    if (!position && this.categoryPositions[skill.category]) {
      const categoryPos = this.categoryPositions[skill.category];
      // Add more randomness around the category position for better spread
      const spreadFactor = this.width < 768 ? 150 : 100; // More spread on mobile
      position = new Vector2D(
        categoryPos.x + (Math.random() - 0.5) * spreadFactor,
        categoryPos.y + (Math.random() - 0.5) * spreadFactor
      );
    } else {
      // Fallback to random positioning if no category found
    }
    
    const node = new PhysicsNode(skill, position, this.config);
    this.nodes.set(skill.id, node);
    return node;
  }

  /**
   * Add connection between two nodes
   */
  addConnection(fromId, toId, strength = 0.5) {
    const fromNode = this.nodes.get(fromId);
    const toNode = this.nodes.get(toId);
    
    if (fromNode && toNode) {
      this.connections.push({
        from: fromNode,
        to: toNode,
        strength,
        restLength: this.config.CONNECTION_DISTANCE * (1 - strength * 0.3)
      });
    }
  }

  /**
   * Calculate repulsion force between two nodes with enhanced spacing
   */
  calculateRepulsion(node1, node2) {
    const distance = node1.position.distance(node2.position);
    
    // Calculate minimum distance based on node types
    const baseDistance = node1.radius + node2.radius;
    const isHubInvolved = node1.isHub || node2.isHub;
    const minDistance = baseDistance + (isHubInvolved ? this.config.HUB_MIN_DISTANCE : this.config.MIN_DISTANCE);
    
    // Always apply some repulsion, but stronger when too close
    const repulsionDistance = minDistance * 1.5; // Extend repulsion range
    
    if (distance < repulsionDistance && distance > 0) {
      const force = node1.position.clone().subtract(node2.position);
      
      // Stronger repulsion when very close, gradual falloff
      const proximityFactor = Math.max(0, (repulsionDistance - distance) / repulsionDistance);
      const hubMultiplier = isHubInvolved ? 2 : 1; // Stronger repulsion for hub nodes
      const strength = (this.config.REPULSION_STRENGTH * proximityFactor * hubMultiplier) / Math.max(1, distance);
      
      return force.normalize().multiply(strength);
    }
    
    return new Vector2D();
  }

  /**
   * Calculate attraction force for connected nodes with proper spacing
   */
  calculateAttraction(connection) {
    const { from, to, strength, restLength } = connection;
    const distance = from.position.distance(to.position);
    
    if (distance > 0) {
      const force = to.position.clone().subtract(from.position);
      
      // Adjust rest length based on node types
      const isHubConnection = from.isHub || to.isHub;
      const adjustedRestLength = restLength + (isHubConnection ? 50 : 0);
      
      const displacement = distance - adjustedRestLength;
      
      // Only attract if nodes are too far apart, prevent over-attraction
      if (Math.abs(displacement) > 10) {
        const forceStrength = displacement * this.config.ATTRACTION_STRENGTH * strength;
        return force.normalize().multiply(forceStrength);
      }
    }
    
    return new Vector2D();
  }

  /**
   * Calculate center force to keep nodes in bounds
   */
  calculateCenterForce(node) {
    const force = this.center.clone().subtract(node.position);
    const distance = force.magnitude();
    
    if (distance > 0) {
      const strength = this.config.CENTER_STRENGTH * (distance / 100);
      return force.normalize().multiply(strength);
    }
    
    return new Vector2D();
  }

  /**
   * Calculate category clustering force
   */
  calculateCategoryForce(node) {
    const categoryCenter = this.categoryPositions[node.category];
    if (!categoryCenter) return new Vector2D();
    
    const force = categoryCenter.clone().subtract(node.position);
    const distance = force.magnitude();
    
    if (distance > 0) {
      const strength = this.config.CATEGORY_CLUSTERING;
      return force.normalize().multiply(strength);
    }
    
    return new Vector2D();
  }

  /**
   * Apply boundary constraints and collision detection
   */
  applyBoundaryConstraints(node) {
    const padding = this.config.BOUNDS_PADDING;
    const { position, radius } = node;
    
    // Left boundary
    if (position.x - radius < padding) {
      position.x = padding + radius;
      node.velocity.x *= -0.5;
    }
    
    // Right boundary
    if (position.x + radius > this.width - padding) {
      position.x = this.width - padding - radius;
      node.velocity.x *= -0.5;
    }
    
    // Top boundary
    if (position.y - radius < padding) {
      position.y = padding + radius;
      node.velocity.y *= -0.5;
    }
    
    // Bottom boundary
    if (position.y + radius > this.height - padding) {
      position.y = this.height - padding - radius;
      node.velocity.y *= -0.5;
    }
  }

  /**
   * Resolve overlapping nodes by pushing them apart
   */
  resolveCollisions() {
    const nodes = Array.from(this.nodes.values());
    
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const node1 = nodes[i];
        const node2 = nodes[j];
        
        const distance = node1.position.distance(node2.position);
        const minDistance = node1.radius + node2.radius + 10; // Small buffer
        
        if (distance < minDistance && distance > 0) {
          // Calculate overlap and push nodes apart
          const overlap = minDistance - distance;
          const direction = node1.position.clone().subtract(node2.position).normalize();
          
          // Move nodes apart proportional to their mass (lighter nodes move more)
          const totalMass = node1.mass + node2.mass;
          const move1 = overlap * (node2.mass / totalMass) * 0.5;
          const move2 = overlap * (node1.mass / totalMass) * 0.5;
          
          node1.position.add(direction.clone().multiply(move1));
          node2.position.subtract(direction.clone().multiply(move2));
          
          // Dampen velocities to prevent oscillation
          node1.velocity.multiply(0.8);
          node2.velocity.multiply(0.8);
        }
      }
    }
  }

  /**
   * Single simulation step with enhanced performance
   */
  step() {
    const nodes = Array.from(this.nodes.values());
    const isMobile = this.width < 768;
    
    // Skip every other frame on mobile for better performance
    if (isMobile && this.frameCount % 2 === 0) {
      this.frameCount++;
      return;
    }
    
    // Reset forces
    nodes.forEach(node => {
      node.force = new Vector2D();
    });
    
    // Calculate repulsion forces between all nodes
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const repulsion = this.calculateRepulsion(nodes[i], nodes[j]);
        nodes[i].force.add(repulsion);
        nodes[j].force.subtract(repulsion);
      }
    }
    
    // Calculate attraction forces for connections
    this.connections.forEach(connection => {
      const attraction = this.calculateAttraction(connection);
      connection.from.force.add(attraction);
      connection.to.force.subtract(attraction);
    });
    
    // Apply center and category forces
    nodes.forEach(node => {
      const centerForce = this.calculateCenterForce(node);
      const categoryForce = this.calculateCategoryForce(node);
      
      node.force.add(centerForce);
      node.force.add(categoryForce);
      
      // Apply accumulated forces
      node.applyForce(node.force);
    });
    
    // Update positions and apply constraints
    nodes.forEach(node => {
      node.update(this.config);
      this.applyBoundaryConstraints(node);
    });
    
    // Resolve any remaining collisions
    this.resolveCollisions();
    
    this.frameCount++;
  }

  /**
   * Check if simulation has stabilized
   */
  isStable() {
    if (this.frameCount - this.lastStabilityCheck < 30) return false;
    
    this.lastStabilityCheck = this.frameCount;
    const nodes = Array.from(this.nodes.values());
    const stableNodes = nodes.filter(node => node.isStable(this.config)).length;
    
    return stableNodes / nodes.length > 0.8; // 80% of nodes are stable
  }

  /**
   * Start the physics simulation
   */
  start() {
    if (this.isRunning) return;
    
    this.isRunning = true;
    
    const animate = () => {
      if (!this.isRunning) return;
      
      this.step();
      
      // Continue animation if not stable or if forced to run
      if (!this.isStable() || this.frameCount < 300) {
        this.animationId = requestAnimationFrame(animate);
      } else {
        this.isRunning = false;
      }
    };
    
    animate();
  }

  /**
   * Stop the physics simulation
   */
  stop() {
    this.isRunning = false;
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
      this.animationId = null;
    }
  }

  /**
   * Restart simulation with new parameters
   */
  restart() {
    this.stop();
    this.frameCount = 0;
    this.lastStabilityCheck = 0;
    this.start();
  }

  /**
   * Update container dimensions
   */
  resize(width, height) {
    this.width = width;
    this.height = height;
    this.center = new Vector2D(width / 2, height / 2);
    this.categoryPositions = this.calculateCategoryPositions();
    this.restart();
  }

  /**
   * Get current node positions for rendering
   */
  getNodePositions() {
    const positions = {};
    this.nodes.forEach((node, id) => {
      // Validate node position before returning
      const x = isFinite(node.position.x) ? node.position.x : this.center.x;
      const y = isFinite(node.position.y) ? node.position.y : this.center.y;
      const radius = isFinite(node.radius) ? node.radius : 25;
      
      positions[id] = {
        x,
        y,
        radius,
        velocity: node.velocity.magnitude()
      };
    });
    return positions;
  }

  /**
   * Get connection data for rendering
   */
  getConnections() {
    return this.connections.map(conn => ({
      from: { x: conn.from.position.x, y: conn.from.position.y },
      to: { x: conn.to.position.x, y: conn.to.position.y },
      strength: conn.strength,
      fromId: conn.from.id,
      toId: conn.to.id
    }));
  }

  /**
   * Pin/unpin a node at specific position
   */
  pinNode(nodeId, position = null) {
    const node = this.nodes.get(nodeId);
    if (node) {
      node.fixed = !!position;
      if (position) {
        node.position.x = position.x;
        node.position.y = position.y;
        node.velocity = new Vector2D();
      }
    }
  }

  /**
   * Apply filter to show/hide categories
   */
  applyFilter(activeCategories) {
    this.nodes.forEach(node => {
      node.visible = activeCategories.includes(node.category);
    });
    
    // Restart simulation to reorganize
    this.restart();
  }
}

export default NetworkPhysics;

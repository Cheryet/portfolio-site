/**
 * Skills Network Data Structure - Simplified for clean UI
 * Hierarchical skill system with major hubs and connected ecosystems
 */

// Proficiency levels with visual indicators
export const proficiencyLevels = {
  beginner: {
    label: 'Beginner',
    color: '#EF4444', // Red
    range: [0, 40]
  },
  intermediate: {
    label: 'Intermediate', 
    color: '#F59E0B', // Amber
    range: [41, 70]
  },
  advanced: {
    label: 'Advanced',
    color: '#10B981', // Emerald
    range: [71, 85]
  },
  expert: {
    label: 'Expert',
    color: '#7349FB', // Brand purple
    range: [86, 100]
  }
};

// Skill categories with visual theming
export const skillCategories = {
  Frontend: {
    id: 'frontend',
    label: 'Frontend',
    color: '#7349FB', // Brand purple
    pulseSpeed: 1.2,
    description: 'User interface and experience'
  },
  Backend: {
    id: 'backend',
    label: 'Backend',
    color: '#10B981', // Emerald
    pulseSpeed: 1.0,
    description: 'Server-side development'
  },
  Mobile: {
    id: 'mobile',
    label: 'Mobile',
    color: '#3B82F6', // Blue
    pulseSpeed: 1.1,
    description: 'Mobile application development'
  },
  Cloud: {
    id: 'cloud',
    label: 'Cloud',
    color: '#F59E0B', // Amber
    pulseSpeed: 0.8,
    description: 'Cloud platforms and services'
  },
  Hardware: {
    id: 'hardware',
    label: 'Hardware/IoT',
    color: '#EF4444', // Red
    pulseSpeed: 1.3,
    description: 'Hardware integration and IoT'
  },
  Tools: {
    id: 'tools',
    label: 'Tools',
    color: '#8B5CF6', // Violet
    pulseSpeed: 0.9,
    description: 'Development tools and workflows'
  }
};

// Core skills with hierarchical structure - Simplified for clean UI
export const skillNodes = [
  // MAJOR HUB NODES - Core Technologies
  { id: 'javascript', label: 'JavaScript', category: 'Frontend', connections: ['react', 'nextjs', 'nodejs', 'react-native', 'typescript'], isHub: true },
  { id: 'aws', label: 'AWS', category: 'Cloud', connections: ['aws-lambda', 'dynamodb', 's3', 'api-gateway', 'sns'], isHub: true },

  // JAVASCRIPT ECOSYSTEM
  { id: 'react', label: 'React', category: 'Frontend', connections: ['javascript', 'nextjs', 'framer-motion', 'react-native', 'tailwind'], hubParent: 'javascript' },
  { id: 'nextjs', label: 'Next.js', category: 'Frontend', connections: ['javascript', 'react', 'tailwind', 'framer-motion'], hubParent: 'javascript' },
  { id: 'nodejs', label: 'Node.js', category: 'Backend', connections: ['javascript', 'express', 'aws-lambda', 'postgresql'], hubParent: 'javascript' },
  { id: 'react-native', label: 'React Native', category: 'Mobile', connections: ['javascript', 'react', 'expo', 'ble', 'nfc'], hubParent: 'javascript' },
  { id: 'typescript', label: 'TypeScript', category: 'Frontend', connections: ['javascript', 'react', 'nextjs', 'nodejs'], hubParent: 'javascript' },
  { id: 'framer-motion', label: 'Framer Motion', category: 'Frontend', connections: ['javascript', 'react', 'nextjs', 'three-js'], hubParent: 'javascript' },

  // AWS ECOSYSTEM
  { id: 'aws-lambda', label: 'AWS Lambda', category: 'Cloud', connections: ['aws', 'nodejs', 'api-gateway', 'dynamodb'], hubParent: 'aws' },
  { id: 'dynamodb', label: 'DynamoDB', category: 'Cloud', connections: ['aws', 'aws-lambda', 'api-gateway'], hubParent: 'aws' },
  { id: 's3', label: 'AWS S3', category: 'Cloud', connections: ['aws', 'aws-lambda'], hubParent: 'aws' },
  { id: 'api-gateway', label: 'API Gateway', category: 'Cloud', connections: ['aws', 'aws-lambda', 'dynamodb'], hubParent: 'aws' },
  { id: 'sns', label: 'AWS SNS', category: 'Cloud', connections: ['aws', 'aws-lambda', 'api-gateway'], hubParent: 'aws' },

  // FRONTEND SKILLS
  { id: 'tailwind', label: 'Tailwind CSS', category: 'Frontend', connections: ['react', 'nextjs'] },
  { id: 'three-js', label: 'Three.js', category: 'Frontend', connections: ['javascript', 'framer-motion'] },

  // BACKEND SKILLS
  { id: 'express', label: 'Express.js', category: 'Backend', connections: ['nodejs', 'postgresql'] },
  { id: 'postgresql', label: 'PostgreSQL', category: 'Backend', connections: ['nodejs', 'express', 'aws'] },

  // MOBILE SKILLS
  { id: 'expo', label: 'Expo', category: 'Mobile', connections: ['react-native'] },

  // CLOUD SKILLS
  { id: 'docker', label: 'Docker', category: 'Cloud', connections: ['aws'] },

  // HARDWARE/IOT SKILLS
  { id: 'iot-integration', label: 'IoT Integration', category: 'Hardware', connections: ['ble', 'nfc', 'react-native'] },
  { id: 'ble', label: 'Bluetooth Low Energy', category: 'Hardware', connections: ['iot-integration', 'react-native'] },
  { id: 'nfc', label: 'NFC', category: 'Hardware', connections: ['iot-integration', 'react-native'] },

  // TOOLS
  { id: 'git', label: 'Git', category: 'Tools', connections: ['github', 'bitbucket'] },
  { id: 'github', label: 'GitHub', category: 'Tools', connections: ['git'] },
  { id: 'figma', label: 'Figma', category: 'Tools', connections: [] },
  { id: 'cicd', label: 'CI/CD', category: 'Tools', connections: ['git', 'docker', 'aws', 'bamboo'] },
  { id: 'jira', label: 'Jira', category: 'Tools', connections: ['confluence', 'bamboo', 'bitbucket'] },
  { id: 'confluence', label: 'Confluence', category: 'Tools', connections: ['jira', 'bitbucket'] },
  { id: 'bamboo', label: 'Bamboo', category: 'Tools', connections: ['jira', 'bitbucket', 'cicd'] },
  { id: 'bitbucket', label: 'Bitbucket', category: 'Tools', connections: ['git', 'jira', 'bamboo', 'confluence'] }
];

// Connection strength mapping (0-1, higher = stronger relationship)
export const connectionStrengths = {
  'react-nextjs': 0.95,
  'react-react-native': 0.90,
  'react-framer-motion': 0.85,
  'nextjs-tailwind': 0.88,
  'nodejs-express': 0.92,
  'nodejs-postgresql': 0.85,
  'express-postgresql': 0.88,
  'aws-aws-lambda': 0.90,
  'aws-dynamodb': 0.85,
  'aws-s3': 0.88,
  'aws-api-gateway': 0.87,
  'aws-sns': 0.82,
  'aws-lambda-dynamodb': 0.88,
  'aws-lambda-sns': 0.85,
  'api-gateway-aws-lambda': 0.92,
  's3-aws-lambda': 0.80,
  'iot-integration-ble': 0.88,
  'iot-integration-nfc': 0.82,
  'react-native-ble': 0.85,
  'docker-kubernetes': 0.85,
  'git-github': 0.90,
  'figma-design': 0.80,
  
  // Atlassian Suite connections
  'jira-confluence': 0.92,
  'jira-bitbucket': 0.88,
  'jira-bamboo': 0.85,
  'confluence-bitbucket': 0.80,
  'bamboo-bitbucket': 0.90,
  'bamboo-cicd': 0.85,
  'aws-cicd': 0.78
};

// Filter presets for common skill combinations
export const filterPresets = {
  'full-stack': ['Frontend', 'Backend'],
  'mobile-dev': ['Mobile', 'Frontend'],
  'cloud-native': ['Cloud', 'Backend'],
  'iot-specialist': ['Hardware', 'Backend', 'Mobile'],
  'frontend-focus': ['Frontend'],
  'backend-focus': ['Backend'],
  'devops': ['Cloud', 'Tools']
};

// Utility functions
export function getSkillsByCategory(category) {
  return skillNodes.filter(skill => skill.category === category);
}

export function getConnectedSkills(skillId) {
  const skill = skillNodes.find(s => s.id === skillId);
  return skill ? skill.connections : [];
}

export function getProficiencyLevel(proficiency) {
  for (const [level, data] of Object.entries(proficiencyLevels)) {
    if (proficiency >= data.range[0] && proficiency <= data.range[1]) {
      return level;
    }
  }
  return 'beginner';
}

export function getConnectionStrength(skill1Id, skill2Id) {
  const key1 = `${skill1Id}-${skill2Id}`;
  const key2 = `${skill2Id}-${skill1Id}`;
  return connectionStrengths[key1] || connectionStrengths[key2] || 0.3;
}

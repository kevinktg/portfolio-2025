export interface GraphNode {
  id: string;
  label: string;
  type: 'user' | 'tool' | 'ide' | 'method';
  description: string;
  properties: Record<string, any>;
  color: string;
}

export interface GraphEdge {
  source: string;
  target: string;
  label: string;
  type: 'uses' | 'enables' | 'supports' | 'implements' | 'interacts_with';
}

export interface KnowledgeGraph {
  nodes: GraphNode[];
  edges: GraphEdge[];
}

export const knowledgeGraphData: KnowledgeGraph = {
  nodes: [
    {
      id: 'user',
      label: 'Kevin',
      type: 'user',
      description: 'Developer using Cursor IDE with advanced AI tools',
      properties: {
        role: 'Developer',
        preferences: ['Dark Mode', 'AI-assisted coding', 'Systematic approaches'],
        skills: ['TypeScript', 'React', 'Node.js', 'AI Integration']
      },
      color: '#6366f1' // Indigo
    },
    {
      id: 'cursor',
      label: 'Cursor IDE',
      type: 'ide',
      description: 'AI-powered code editor with Claude integration',
      properties: {
        features: ['AI Code Completion', 'Chat Interface', 'Git Integration', 'Multi-language Support'],
        version: 'Latest',
        platform: 'Cross-platform'
      },
      color: '#10b981' // Emerald
    },
    {
      id: 'claude-code',
      label: 'Claude Code',
      type: 'tool',
      description: 'AI coding assistant integrated in Cursor',
      properties: {
        capabilities: ['Code Generation', 'Bug Detection', 'Refactoring', 'Documentation'],
        model: 'Claude 3.5 Sonnet',
        integration: 'Native Cursor Integration'
      },
      color: '#f59e0b' // Amber
    },
    {
      id: 'bmad-method',
      label: 'BMAD Method',
      type: 'method',
      description: 'Systematic approach to problem-solving and development',
      properties: {
        steps: ['Break', 'Model', 'Analyze', 'Develop'],
        benefits: ['Structured thinking', 'Reduced errors', 'Better solutions'],
        applications: ['Coding', 'Debugging', 'Architecture Design']
      },
      color: '#8b5cf6' // Violet
    },
    {
      id: 'fastmcp',
      label: 'FastMcp',
      type: 'tool',
      description: 'Fast Model Context Protocol for efficient AI interactions',
      properties: {
        purpose: 'Rapid AI model interactions',
        features: ['Context management', 'Response optimization', 'Protocol efficiency'],
        useCase: 'AI tool integration and communication'
      },
      color: '#ef4444' // Red
    },
    {
      id: 'sparc-methodology',
      label: 'SPARC',
      type: 'method',
      description: 'Specification, Pseudocode, Architecture, Refinement, Completion methodology',
      properties: {
        phases: ['Specification', 'Pseudocode', 'Architecture', 'Refinement', 'Completion'],
        benefits: ['Systematic development', 'Test-driven approach', 'Quality assurance'],
        focus: 'Test-driven deployment'
      },
      color: '#06b6d4' // Cyan
    }
  ],
  edges: [
    {
      source: 'user',
      target: 'cursor',
      label: 'uses',
      type: 'uses'
    },
    {
      source: 'user',
      target: 'claude-code',
      label: 'interacts with',
      type: 'interacts_with'
    },
    {
      source: 'user',
      target: 'bmad-method',
      label: 'implements',
      type: 'implements'
    },
    {
      source: 'user',
      target: 'fastmcp',
      label: 'utilizes',
      type: 'uses'
    },
    {
      source: 'user',
      target: 'sparc-methodology',
      label: 'follows',
      type: 'implements'
    },
    {
      source: 'cursor',
      target: 'claude-code',
      label: 'integrates',
      type: 'supports'
    },
    {
      source: 'claude-code',
      target: 'bmad-method',
      label: 'enables',
      type: 'enables'
    },
    {
      source: 'claude-code',
      target: 'sparc-methodology',
      label: 'supports',
      type: 'supports'
    },
    {
      source: 'fastmcp',
      target: 'claude-code',
      label: 'optimizes',
      type: 'enables'
    },
    {
      source: 'bmad-method',
      target: 'sparc-methodology',
      label: 'complements',
      type: 'supports'
    }
  ]
};

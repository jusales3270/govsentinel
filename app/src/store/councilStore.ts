import { create } from 'zustand';
import type { Agent, CouncilDecision } from '@/types';

interface CouncilState {
  agents: Agent[];
  decisions: CouncilDecision[];
  activeDecision: CouncilDecision | null;
  simulateDeliberation: (alertId: string) => Promise<CouncilDecision>;
}

const mockAgents: Agent[] = [
  { 
    id: '1', 
    name: 'Agente de Segurança Pública', 
    department: 'Segurança', 
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=security',
    status: 'online',
    confidence: 92,
    lastActivity: new Date(),
  },
  { 
    id: '2', 
    name: 'Agente de Trânsito', 
    department: 'Mobilidade', 
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=traffic',
    status: 'deliberating',
    confidence: 87,
    lastActivity: new Date(),
  },
  { 
    id: '3', 
    name: 'Agente de Saúde', 
    department: 'Saúde', 
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=health',
    status: 'online',
    confidence: 95,
    lastActivity: new Date(),
  },
  { 
    id: '4', 
    name: 'Agente de Meio Ambiente', 
    department: 'Ambiental', 
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=environment',
    status: 'online',
    confidence: 89,
    lastActivity: new Date(),
  },
];

export const useCouncilStore = create<CouncilState>((set, get) => ({
  agents: mockAgents,
  decisions: [],
  activeDecision: null,

  simulateDeliberation: async (alertId: string) => {
    // Simulate AI deliberation
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const votes = get().agents.map(agent => ({
      agentId: agent.id,
      vote: Math.random() > 0.2 ? 'approve' as const : Math.random() > 0.5 ? 'reject' as const : 'abstain' as const,
      confidence: agent.confidence,
    }));
    
    const approveVotes = votes.filter(v => v.vote === 'approve').length;
    const consensus = Math.round((approveVotes / votes.length) * 100);
    
    const decision: CouncilDecision = {
      id: Math.random().toString(36).substr(2, 9),
      alertId,
      consensus,
      recommendedAction: consensus > 70 
        ? 'Mobilizar equipe de emergência imediatamente' 
        : 'Aguardar mais informações antes de agir',
      agents: votes,
      timestamp: new Date(),
      executed: false,
    };
    
    set(state => ({
      decisions: [decision, ...state.decisions],
      activeDecision: decision,
    }));
    
    return decision;
  },
}));

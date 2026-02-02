import type { Alert, TelemetryData, SystemStatus, SentimentData, SocialChannel, BudgetData, Agent, CouncilDecision } from '@/types';

// Mock API Service
class ApiService {
  private token: string | null = null;

  setToken(token: string) {
    this.token = token;
  }

  getHeaders() {
    return {
      'Content-Type': 'application/json',
      'Authorization': this.token ? `Bearer ${this.token}` : '',
      'X-Tenant-Token': 'tenant-001',
    };
  }

  // Auth
  async login(email: string, password: string) {
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const users = [
      { id: '1', email: 'admin@govsentinel.io', name: 'Administrador', role: 'admin' as const, password: '123456' },
      { id: '2', email: 'operador@govsentinel.io', name: 'Operador', role: 'operator' as const, password: '123456' },
      { id: '3', email: 'viewer@govsentinel.io', name: 'Visualizador', role: 'viewer' as const, password: '123456' },
    ];
    
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
      const { password, ...userWithoutPassword } = user;
      return {
        user: { ...userWithoutPassword, tenantId: 'tenant-001', avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.id}` },
        token: `jwt_${Math.random().toString(36).substr(2, 9)}`,
      };
    }
    
    throw new Error('Credenciais inválidas');
  }

  // Alerts
  async getAlerts(): Promise<Alert[]> {
    await new Promise(resolve => setTimeout(resolve, 300));
    return [];
  }

  async createAlert(alert: Omit<Alert, 'id' | 'timestamp'>): Promise<Alert> {
    await new Promise(resolve => setTimeout(resolve, 500));
    return {
      ...alert,
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date(),
    };
  }

  async updateAlert(id: string, updates: Partial<Alert>): Promise<Alert> {
    await new Promise(resolve => setTimeout(resolve, 400));
    return { ...updates, id } as Alert;
  }

  // Telemetry
  async getTelemetry(): Promise<{ data: TelemetryData[]; status: SystemStatus }> {
    await new Promise(resolve => setTimeout(resolve, 200));
    
    const data: TelemetryData[] = [];
    const now = new Date();
    
    for (let i = 23; i >= 0; i--) {
      const time = new Date(now.getTime() - i * 60 * 60 * 1000);
      data.push({
        time: time.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
        events: Math.floor(Math.random() * 500) + 800,
        cases: Math.floor(Math.random() * 200) + 300,
        incidents: Math.floor(Math.random() * 100) + 50,
      });
    }
    
    return {
      data,
      status: {
        isOnline: true,
        eventsPerDay: 1247000,
        averageLatency: Math.floor(Math.random() * 40) + 100,
        accuracyRate: 94.2,
        modelVersion: 'v2.4.0',
        lastUpdate: new Date(),
      },
    };
  }

  // Sentiment
  async getSentiment(): Promise<{ sentiment: SentimentData; channels: SocialChannel[] }> {
    await new Promise(resolve => setTimeout(resolve, 200));
    
    return {
      sentiment: {
        positive: 34,
        neutral: 41,
        negative: 25,
        totalMentions: 3196,
        trend: 'stable',
      },
      channels: [
        { id: '1', name: 'Twitter / X', platform: 'twitter', status: 'active', mentionCount: 1247, lastUpdate: new Date() },
        { id: '2', name: 'Instagram', platform: 'instagram', status: 'active', mentionCount: 892, lastUpdate: new Date() },
        { id: '3', name: 'Facebook', platform: 'facebook', status: 'active', mentionCount: 634, lastUpdate: new Date() },
        { id: '4', name: '156 Municipal', platform: 'phone', status: 'active', mentionCount: 423, lastUpdate: new Date() },
      ],
    };
  }

  // Budget
  async getBudget(): Promise<BudgetData> {
    await new Promise(resolve => setTimeout(resolve, 200));
    
    const categories = [
      { id: '1', name: 'Emergência', allocated: 5000000, consumed: 3200000, projected: 4500000, color: '#FF2D2D' },
      { id: '2', name: 'Prevenção', allocated: 3000000, consumed: 1200000, projected: 2800000, color: '#3B82F6' },
      { id: '3', name: 'Operacional', allocated: 2000000, consumed: 1500000, projected: 1900000, color: '#A8B2C8' },
    ];
    
    return {
      categories,
      totalAllocated: 10000000,
      totalConsumed: 5900000,
      totalProjected: 9200000,
      estimatedSavings: 2300000,
      avoidedIncidents: 18,
    };
  }

  // Council
  async getAgents(): Promise<Agent[]> {
    await new Promise(resolve => setTimeout(resolve, 200));
    return [
      { id: '1', name: 'Agente de Segurança Pública', department: 'Segurança', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=security', status: 'online', confidence: 92, lastActivity: new Date() },
      { id: '2', name: 'Agente de Trânsito', department: 'Mobilidade', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=traffic', status: 'deliberating', confidence: 87, lastActivity: new Date() },
      { id: '3', name: 'Agente de Saúde', department: 'Saúde', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=health', status: 'online', confidence: 95, lastActivity: new Date() },
      { id: '4', name: 'Agente de Meio Ambiente', department: 'Ambiental', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=environment', status: 'online', confidence: 89, lastActivity: new Date() },
    ];
  }

  async deliberate(alertId: string): Promise<CouncilDecision> {
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const agents = await this.getAgents();
    const votes = agents.map(agent => ({
      agentId: agent.id,
      vote: Math.random() > 0.2 ? 'approve' as const : Math.random() > 0.5 ? 'reject' as const : 'abstain' as const,
      confidence: agent.confidence,
    }));
    
    const approveVotes = votes.filter(v => v.vote === 'approve').length;
    const consensus = Math.round((approveVotes / votes.length) * 100);
    
    return {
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
  }

  // Ingest
  async ingestEvent(event: { event_type: string; severity: string; title: string; description?: string; location?: string }) {
    await new Promise(resolve => setTimeout(resolve, 300));
    return {
      id: Math.random().toString(36).substr(2, 9),
      ...event,
      timestamp: new Date(),
      status: 'received',
    };
  }
}

export const api = new ApiService();

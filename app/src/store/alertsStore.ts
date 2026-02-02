import { create } from 'zustand';
import type { Alert, CrisisMetrics } from '@/types';

interface AlertsState {
  alerts: Alert[];
  metrics: CrisisMetrics;
  selectedAlert: Alert | null;
  filters: {
    severity: ('HIGH' | 'MEDIUM' | 'LOW')[];
    status: ('active' | 'analyzing' | 'resolved' | 'dismissed')[];
    department: string[];
  };
  setSelectedAlert: (alert: Alert | null) => void;
  addAlert: (alert: Omit<Alert, 'id' | 'timestamp'>) => void;
  updateAlert: (id: string, updates: Partial<Alert>) => void;
  resolveAlert: (id: string, actionTaken: string) => void;
  dismissAlert: (id: string) => void;
  setFilters: (filters: Partial<AlertsState['filters']>) => void;
  getFilteredAlerts: () => Alert[];
}

const generateMockAlerts = (): Alert[] => [
  {
    id: '1',
    severity: 'HIGH',
    title: 'Vazamento de gás reportado',
    description: 'Moradores relatam forte odor de gás na região central. Equipe de emergência despachada.',
    location: 'Centro',
    coordinates: { lat: -23.5505, lng: -46.6333 },
    timestamp: new Date(Date.now() - 1000 * 60 * 15),
    status: 'active',
    department: 'Defesa Civil',
    estimatedCost: 15000,
  },
  {
    id: '2',
    severity: 'MEDIUM',
    title: 'Trânsito lento por acidente',
    description: 'Colisão entre dois veículos causando congestionamento de 3km.',
    location: 'Av. Brasil, km 15',
    coordinates: { lat: -23.5205, lng: -46.6233 },
    timestamp: new Date(Date.now() - 1000 * 60 * 45),
    status: 'analyzing',
    department: 'Trânsito',
    assignedTo: 'Agente Silva',
  },
  {
    id: '3',
    severity: 'LOW',
    title: 'Poda de árvore solicitada',
    description: 'Galhos próximos à fiação elétrica representam risco.',
    location: 'Rua das Flores, 123',
    coordinates: { lat: -23.5605, lng: -46.6433 },
    timestamp: new Date(Date.now() - 1000 * 60 * 120),
    status: 'active',
    department: 'Meio Ambiente',
  },
  {
    id: '4',
    severity: 'HIGH',
    title: 'Falta de energia em bairro',
    description: 'Queda de energia afetando 500+ residências. Causa provável: transformador.',
    location: 'Bairro Novo',
    coordinates: { lat: -23.5305, lng: -46.6133 },
    timestamp: new Date(Date.now() - 1000 * 60 * 30),
    status: 'active',
    department: 'Energia',
    estimatedCost: 25000,
  },
  {
    id: '5',
    severity: 'MEDIUM',
    title: 'Buraco na via principal',
    description: 'Buraco de aproximadamente 1m de diâmetro na pista direita.',
    location: 'Av. Principal, 500',
    coordinates: { lat: -23.5405, lng: -46.6533 },
    timestamp: new Date(Date.now() - 1000 * 60 * 90),
    status: 'analyzing',
    department: 'Obras',
  },
  {
    id: '6',
    severity: 'LOW',
    title: 'Lâmpada de poste apagada',
    description: 'Iluminação pública inoperante em praça.',
    location: 'Praça Central',
    coordinates: { lat: -23.5555, lng: -46.6333 },
    timestamp: new Date(Date.now() - 1000 * 60 * 180),
    status: 'resolved',
    department: 'Iluminação',
    resolvedAt: new Date(Date.now() - 1000 * 60 * 60),
    actionTaken: 'Substituição da lâmpada realizada',
  },
  {
    id: '7',
    severity: 'HIGH',
    title: 'Alagamento em via expressa',
    description: 'Chuva forte causou alagamento de 50cm. Trânsito interditado.',
    location: 'Via Expressa Sul',
    coordinates: { lat: -23.5705, lng: -46.6033 },
    timestamp: new Date(Date.now() - 1000 * 60 * 20),
    status: 'active',
    department: 'Defesa Civil',
    estimatedCost: 35000,
  },
  {
    id: '8',
    severity: 'MEDIUM',
    title: 'Manifestação pacífica',
    description: 'Grupo de 30 pessoas protestando na calçada. Trânsito fluindo.',
    location: 'Praça da Liberdade',
    coordinates: { lat: -23.5605, lng: -46.6233 },
    timestamp: new Date(Date.now() - 1000 * 60 * 60),
    status: 'analyzing',
    department: 'Segurança',
  },
];

const calculateMetrics = (alerts: Alert[]): CrisisMetrics => {
  const now = new Date();
  const last24h = new Date(now.getTime() - 24 * 60 * 60 * 1000);

  return {
    criticalAlerts: alerts.filter(a => a.severity === 'HIGH' && a.status === 'active').length,
    mediumAlerts: alerts.filter(a => a.severity === 'MEDIUM' && a.status === 'active').length,
    lowAlerts: alerts.filter(a => a.severity === 'LOW' && a.status === 'active').length,
    inAnalysis: alerts.filter(a => a.status === 'analyzing').length,
    resolved24h: alerts.filter(a => a.status === 'resolved' && a.resolvedAt && a.resolvedAt > last24h).length,
    avgResponseTime: 4.2,
    lastUpdate: new Date(),
  };
};

export const useAlertsStore = create<AlertsState>((set, get) => ({
  alerts: generateMockAlerts(),
  metrics: calculateMetrics(generateMockAlerts()),
  selectedAlert: null,
  filters: {
    severity: [],
    status: [],
    department: [],
  },

  setSelectedAlert: async (alert) => {
    set({ selectedAlert: alert });

    if (alert && !alert.historicalContext) {
      try {
        // Import dynamically to avoid circular dependencies if any, or just use direct import if safe
        const { memoryApi } = await import('@/services/memoryApi');
        // Use a fixed tenant ID for dev/demo purposes
        const TENANT_ID = 'adbavrqcosqgacgnptcj';

        const response = await memoryApi.recall(
          `Evento de severidade ${alert.severity}: ${alert.title}. ${alert.description}`,
          TENANT_ID
        );

        if (response && response.data) {
          const context = response.data.map((m: any) =>
            `• [${new Date(m.created_at).toLocaleDateString()}] ${m.content}`
          ).join('\n');

          set(state => ({
            selectedAlert: state.selectedAlert?.id === alert.id
              ? { ...state.selectedAlert, historicalContext: context }
              : state.selectedAlert,
            alerts: state.alerts.map(a =>
              a.id === alert.id ? { ...a, historicalContext: context } : a
            )
          }));
        }
      } catch (error) {
        console.error("Failed to fetch historical context", error);
      }
    }
  },

  addAlert: (alertData) => {
    const newAlert: Alert = {
      ...alertData,
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date(),
    };
    const alerts = [newAlert, ...get().alerts];
    set({ alerts, metrics: calculateMetrics(alerts) });
  },

  updateAlert: (id, updates) => {
    const alerts = get().alerts.map(a =>
      a.id === id ? { ...a, ...updates } : a
    );
    set({ alerts, metrics: calculateMetrics(alerts) });
  },

  resolveAlert: (id, actionTaken) => {
    const alerts = get().alerts.map(a =>
      a.id === id ? {
        ...a,
        status: 'resolved' as const,
        actionTaken,
        resolvedAt: new Date(),
      } : a
    );
    set({ alerts, metrics: calculateMetrics(alerts) });
  },

  dismissAlert: (id) => {
    const alerts = get().alerts.map(a =>
      a.id === id ? { ...a, status: 'dismissed' as const } : a
    );
    set({ alerts, metrics: calculateMetrics(alerts) });
  },

  setFilters: (newFilters) => {
    set(state => ({ filters: { ...state.filters, ...newFilters } }));
  },

  getFilteredAlerts: () => {
    const { alerts, filters } = get();
    return alerts.filter(alert => {
      if (filters.severity.length > 0 && !filters.severity.includes(alert.severity)) return false;
      if (filters.status.length > 0 && !filters.status.includes(alert.status)) return false;
      if (filters.department.length > 0 && !filters.department.includes(alert.department)) return false;
      return true;
    });
  },
}));

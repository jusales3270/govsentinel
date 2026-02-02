import { create } from 'zustand';
import type { TelemetryData, SystemStatus } from '@/types';

interface TelemetryState {
  data: TelemetryData[];
  status: SystemStatus;
  refreshData: () => void;
}

const generateTelemetryData = (): TelemetryData[] => {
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
  
  return data;
};

export const useTelemetryStore = create<TelemetryState>((set) => ({
  data: generateTelemetryData(),
  status: {
    isOnline: true,
    eventsPerDay: 1247000,
    averageLatency: 120,
    accuracyRate: 94.2,
    modelVersion: 'v2.4.0',
    lastUpdate: new Date(),
  },

  refreshData: () => {
    set({
      data: generateTelemetryData(),
      status: {
        isOnline: true,
        eventsPerDay: 1247000,
        averageLatency: Math.floor(Math.random() * 40) + 100,
        accuracyRate: 94.2,
        modelVersion: 'v2.4.0',
        lastUpdate: new Date(),
      },
    });
  },
}));

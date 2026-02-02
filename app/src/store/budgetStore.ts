import { create } from 'zustand';
import type { BudgetData, BudgetCategory } from '@/types';

interface BudgetState {
  data: BudgetData;
}

const categories: BudgetCategory[] = [
  { id: '1', name: 'Emergência', allocated: 5000000, consumed: 3200000, projected: 4500000, color: '#FF2D2D' },
  { id: '2', name: 'Prevenção', allocated: 3000000, consumed: 1200000, projected: 2800000, color: '#3B82F6' },
  { id: '3', name: 'Operacional', allocated: 2000000, consumed: 1500000, projected: 1900000, color: '#A8B2C8' },
];

export const useBudgetStore = create<BudgetState>(() => ({
  data: {
    categories,
    totalAllocated: categories.reduce((sum, c) => sum + c.allocated, 0),
    totalConsumed: categories.reduce((sum, c) => sum + c.consumed, 0),
    totalProjected: categories.reduce((sum, c) => sum + c.projected, 0),
    estimatedSavings: 2300000,
    avoidedIncidents: 18,
  },
}));

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User } from '@/types';

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  updateUser: (user: Partial<User>) => void;
}

const mockUsers: User[] = [
  {
    id: '1',
    email: 'admin@govsentinel.io',
    name: 'Administrador',
    role: 'admin',
    tenantId: 'tenant-001',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=admin',
  },
  {
    id: '2',
    email: 'operador@govsentinel.io',
    name: 'Operador',
    role: 'operator',
    tenantId: 'tenant-001',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=operator',
  },
  {
    id: '3',
    email: 'viewer@govsentinel.io',
    name: 'Visualizador',
    role: 'viewer',
    tenantId: 'tenant-001',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=viewer',
  },
];

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,

      login: async (email: string, password: string) => {
        set({ isLoading: true });
        
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 800));
        
        const user = mockUsers.find(u => u.email === email);
        
        if (user && password === '123456') {
          const token = `jwt_${Math.random().toString(36).substr(2, 9)}`;
          set({
            user,
            token,
            isAuthenticated: true,
            isLoading: false,
          });
          return true;
        }
        
        set({ isLoading: false });
        return false;
      },

      logout: () => {
        set({
          user: null,
          token: null,
          isAuthenticated: false,
        });
      },

      updateUser: (updates) => {
        const { user } = get();
        if (user) {
          set({ user: { ...user, ...updates } });
        }
      },
    }),
    {
      name: 'govsentinel-auth',
      partialize: (state) => ({ 
        user: state.user, 
        token: state.token, 
        isAuthenticated: state.isAuthenticated 
      }),
    }
  )
);

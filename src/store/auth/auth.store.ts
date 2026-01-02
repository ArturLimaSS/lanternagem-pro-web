import { create } from 'zustand';
import type { AuthState } from './auth.type';

export const useAuthStore = create<AuthState>((set) => ({
  usuario_logado: {
    name: 'Artur Lima',
    email: 'artur@lanternagempro.com.br',
  },
}));

import { create } from 'zustand';

export type UserProfile = {
  id: string;
  name: string;
  phone?: string;
};

type AppState = {
  token: string | null;
  user: UserProfile | null;
  isBootstrapped: boolean;
  setToken: (token: string | null) => void;
  setUser: (user: UserProfile | null) => void;
  setSession: (session: { token: string | null; user?: UserProfile | null }) => void;
  setBootstrapped: (isBootstrapped: boolean) => void;
  resetSession: () => void;
};

export const useAppStore = create<AppState>((set) => ({
  token: null,
  user: null,
  isBootstrapped: false,
  setToken: (token) => set({ token }),
  setUser: (user) => set({ user }),
  setSession: ({ token, user }) => set({ token, user: user ?? null }),
  setBootstrapped: (isBootstrapped) => set({ isBootstrapped }),
  resetSession: () => set({ token: null, user: null }),
}));

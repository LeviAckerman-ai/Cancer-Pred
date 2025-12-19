import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import type { authStore } from './type';

import { zustandStorage } from '../storage';

export const useAuthStore = create<authStore>()(
  persist(
    (set) => ({
      User: null,
      Tokens: null,
      setTokens: ({ access, refresh }) =>
        set({
          Tokens: {
            access,
            refresh,
          },
        }),
      setUserDetails: ({ userName }) =>
        set({
          User: {
            userName,
          },
        }),
      logout: () => set({ User: null, Tokens: null }),
    }),
    {
      name: 'cancer-pred-auth-store',
      storage: createJSONStorage(() => zustandStorage),
    }
  )
);

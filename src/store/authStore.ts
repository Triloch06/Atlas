import { create } from 'zustand';
import { createClient, SupabaseClient, User } from '@supabase/supabase-js';

interface AuthState {
  user: User | null;
  supabaseClient: SupabaseClient | null;
  isAuthenticated: boolean;
  isInitializing: boolean;
  
  // Actions
  setSession: (user: User | null, url: string, key: string) => void;
  clearSession: () => void;
  setInitializing: (val: boolean) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  supabaseClient: null,
  isAuthenticated: false,
  isInitializing: true,

  setSession: (user, url, key) => {
    // Create a fresh dynamic client for the user's specific BYOD database
    const client = createClient(url, key);
    set({
      user,
      supabaseClient: client,
      isAuthenticated: !!user,
      isInitializing: false,
    });
  },

  clearSession: () => {
    set({
      user: null,
      supabaseClient: null,
      isAuthenticated: false,
      isInitializing: false,
    });
  },

  setInitializing: (val) => set({ isInitializing: val }),
}));

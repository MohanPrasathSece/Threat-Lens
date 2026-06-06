import { create } from 'zustand';
import type { ParsedVulnerability } from './parser';

export interface User {
  id: string;
  email: string;
  full_name?: string;
  role: 'Admin' | 'Analyst' | 'User';
}

export interface Settings {
  openRouterKey?: string;
  groqKey?: string;
  geminiKey?: string;
  useMockAi: boolean;
}

export interface Report {
  id: string;
  name: string;
  uploadDate: string;
  vulnerabilityCount: number;
}

interface AppState {
  user: User | null;
  settings: Settings;
  sidebarOpen: boolean;
  vulnerabilities: ParsedVulnerability[];
  reports: Report[];
  
  setUser: (user: User | null) => void;
  updateSettings: (settings: Partial<Settings>) => void;
  toggleSidebar: () => void;
  addReport: (name: string, vulns: ParsedVulnerability[]) => void;
  clearData: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  user: null,
  settings: {
    geminiKey: import.meta.env.VITE_GEMINI_API_KEY || '',
    useMockAi: !import.meta.env.VITE_GEMINI_API_KEY,
  },
  sidebarOpen: true,
  vulnerabilities: [],
  reports: [],
  
  setUser: (user) => set({ user }),
  updateSettings: (newSettings) => set((state) => ({ settings: { ...state.settings, ...newSettings } })),
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  
  addReport: (name, vulns) => set((state) => ({
    reports: [...state.reports, { id: crypto.randomUUID(), name, uploadDate: new Date().toISOString(), vulnerabilityCount: vulns.length }],
    vulnerabilities: [...state.vulnerabilities, ...vulns]
  })),
  clearData: () => set({ vulnerabilities: [], reports: [] })
}));

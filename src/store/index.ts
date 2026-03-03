// ── Question Engine OS — Global State ──
import { create } from 'zustand';
import type * as T from '../types';
import * as mock from '../mock/data';

// ── UI Store ──
interface UIState {
  sidebarCollapsed: boolean;
  commandPaletteOpen: boolean;
  shortcutsModalOpen: boolean;
  activeToasts: Toast[];
  toggleSidebar: () => void;
  openCommandPalette: () => void;
  closeCommandPalette: () => void;
  toggleShortcuts: () => void;
  addToast: (toast: Omit<Toast, 'id'>) => void;
  removeToast: (id: string) => void;
}

export interface Toast {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
  duration?: number;
}

export const useUI = create<UIState>((set) => ({
  sidebarCollapsed: false,
  commandPaletteOpen: false,
  shortcutsModalOpen: false,
  activeToasts: [],
  toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
  openCommandPalette: () => set({ commandPaletteOpen: true }),
  closeCommandPalette: () => set({ commandPaletteOpen: false }),
  toggleShortcuts: () => set((s) => ({ shortcutsModalOpen: !s.shortcutsModalOpen })),
  addToast: (toast) => set((s) => ({
    activeToasts: [...s.activeToasts, { ...toast, id: crypto.randomUUID() }],
  })),
  removeToast: (id) => set((s) => ({
    activeToasts: s.activeToasts.filter((t) => t.id !== id),
  })),
}));

// ── System Store ──
interface SystemState {
  status: T.SystemStatus | null;
  loading: boolean;
  error: string | null;
  fetch: () => Promise<void>;
}

export const useSystem = create<SystemState>((set) => ({
  status: null,
  loading: false,
  error: null,
  fetch: async () => {
    set({ loading: true, error: null });
    try {
      // In production: const data = await api.status();
      await delay(400);
      set({ status: mock.mockSystemStatus, loading: false });
    } catch (e) {
      set({ error: (e as Error).message, loading: false });
    }
  },
}));

// ── Goals Store ──
interface GoalsState {
  goals: T.GoalState[];
  loading: boolean;
  error: string | null;
  fetch: () => Promise<void>;
  submitGoal: (description: string) => Promise<void>;
}

export const useGoals = create<GoalsState>((set) => ({
  goals: [],
  loading: false,
  error: null,
  fetch: async () => {
    set({ loading: true, error: null });
    await delay(300);
    set({ goals: mock.mockGoals, loading: false });
  },
  submitGoal: async (description: string) => {
    await delay(500);
    const newGoal: T.GoalState = {
      goal_id: `g-${Date.now()}`,
      description,
      status: 'planning',
      decomposition: null,
      subtask_states: {},
      subtask_results: {},
      created_at: new Date().toISOString(),
      started_at: null,
      completed_at: null,
      project_id: null,
      tags: [],
    };
    set((s) => ({ goals: [newGoal, ...s.goals] }));
  },
}));

// ── Knowledge Store ──
interface KnowledgeState {
  claims: T.Claim[];
  entities: T.Entity[];
  loading: boolean;
  error: string | null;
  fetchClaims: () => Promise<void>;
  fetchEntities: () => Promise<void>;
}

export const useKnowledge = create<KnowledgeState>((set) => ({
  claims: [],
  entities: [],
  loading: false,
  error: null,
  fetchClaims: async () => {
    set({ loading: true });
    await delay(300);
    set({ claims: mock.mockClaims, loading: false });
  },
  fetchEntities: async () => {
    set({ loading: true });
    await delay(200);
    set({ entities: mock.mockEntities, loading: false });
  },
}));

// ── Events Store ──
interface EventsState {
  events: T.BusEvent[];
  filters: string[];
  loading: boolean;
  fetch: () => Promise<void>;
  setFilters: (filters: string[]) => void;
}

export const useEvents = create<EventsState>((set) => ({
  events: [],
  filters: [],
  loading: false,
  fetch: async () => {
    set({ loading: true });
    await delay(250);
    set({ events: mock.mockEvents, loading: false });
  },
  setFilters: (filters) => set({ filters }),
}));

// ── Settings Store ──
interface SettingsStoreState {
  settings: T.SettingsState | null;
  flags: T.FeatureFlag[];
  loading: boolean;
  saving: boolean;
  dirty: boolean;
  error: string | null;
  fetch: () => Promise<void>;
  fetchFlags: () => Promise<void>;
  update: (patch: Partial<T.SettingsState>) => void;
  save: () => Promise<void>;
  toggleFlag: (name: string) => Promise<void>;
  reset: () => void;
}

export const useSettings = create<SettingsStoreState>((set, get) => ({
  settings: null,
  flags: [],
  loading: false,
  saving: false,
  dirty: false,
  error: null,
  fetch: async () => {
    set({ loading: true });
    await delay(300);
    set({ settings: { ...mock.mockSettings }, loading: false });
  },
  fetchFlags: async () => {
    await delay(200);
    set({ flags: [...mock.mockFlags] });
  },
  update: (patch) => {
    const current = get().settings;
    if (!current) return;
    set({ settings: { ...current, ...patch }, dirty: true });
  },
  save: async () => {
    set({ saving: true });
    await delay(600);
    set({ saving: false, dirty: false });
  },
  toggleFlag: async (name) => {
    const flags = get().flags.map((f) =>
      f.name === name ? { ...f, enabled: !f.enabled } : f
    );
    set({ flags });
    await delay(300);
  },
  reset: () => set({ settings: { ...mock.mockSettings }, dirty: false }),
}));

// ── Chat Store ──
interface ChatState {
  messages: T.ChatMessage[];
  sessionId: string;
  sending: boolean;
  send: (content: string) => Promise<void>;
}

export const useChat = create<ChatState>((set) => ({
  messages: mock.mockChatMessages,
  sessionId: 'session-001',
  sending: false,
  send: async (content: string) => {
    const userMsg: T.ChatMessage = {
      id: `msg-${Date.now()}`,
      role: 'user',
      content,
      timestamp: new Date().toISOString(),
    };
    set((s) => ({ messages: [...s.messages, userMsg], sending: true }));
    await delay(1200);
    const assistantMsg: T.ChatMessage = {
      id: `msg-${Date.now() + 1}`,
      role: 'assistant',
      content: `I've processed your query: "${content}". Let me search the belief ledger and knowledge graph for relevant information.\n\nBased on the current knowledge base, I found several related claims. Would you like me to investigate further or refine the search?`,
      timestamp: new Date().toISOString(),
      tool_calls: [{ name: 'query_beliefs', result_preview: `Searched for: "${content.slice(0, 40)}..."` }],
      cognitive_process_used: true,
    };
    set((s) => ({ messages: [...s.messages, assistantMsg], sending: false }));
  },
}));

// ── Memory Store ──
interface MemoryState {
  memories: T.MemoryEntry[];
  episodes: T.EpisodicEntry[];
  loading: boolean;
  fetch: () => Promise<void>;
}

export const useMemory = create<MemoryState>((set) => ({
  memories: [],
  episodes: [],
  loading: false,
  fetch: async () => {
    set({ loading: true });
    await delay(300);
    set({ memories: mock.mockMemories, episodes: mock.mockEpisodes, loading: false });
  },
}));

// ── Scout Store ──
interface ScoutState {
  proposals: T.ScoutProposal[];
  loading: boolean;
  fetch: () => Promise<void>;
}

export const useScout = create<ScoutState>((set) => ({
  proposals: [],
  loading: false,
  fetch: async () => {
    set({ loading: true });
    await delay(350);
    set({ proposals: mock.mockProposals, loading: false });
  },
}));

function delay(ms: number): Promise<void> {
  return new Promise((r) => setTimeout(r, ms));
}

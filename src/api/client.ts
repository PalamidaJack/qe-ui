// ── Question Engine OS — API Client ──

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

class ApiError extends Error {
  status: number;
  body?: unknown;
  constructor(status: number, message: string, body?: unknown) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.body = body;
  }
}

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const url = `${BASE_URL}${path}`;
  const res = await fetch(url, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...options?.headers },
  });
  if (!res.ok) {
    const body = await res.json().catch(() => null);
    throw new ApiError(res.status, `${res.status} ${res.statusText}`, body);
  }
  return res.json();
}

export const api = {
  // ── System ──
  health: () => request<{ status: string }>('/api/health'),
  status: () => request<import('../types').SystemStatus>('/api/status'),
  metrics: () => request<import('../types').MetricsSnapshot>('/api/metrics'),
  topology: () => request<{ services: import('../types').TopologyNode[] }>('/api/topology'),
  audit: (limit = 100) => request<{ entries: unknown[]; count: number }>(`/api/audit?limit=${limit}`),
  profiling: () => request<Record<string, unknown>>('/api/profiling/inquiry'),

  // ── Goals ──
  listGoals: (status?: string) => request<{ goals: import('../types').GoalState[]; count: number }>(
    `/api/goals${status ? `?status=${status}` : ''}`
  ),
  getGoal: (id: string) => request<import('../types').GoalState>(`/api/goals/${id}`),
  submitGoal: (description: string) => request<{ goal_id: string }>('/api/goals', {
    method: 'POST', body: JSON.stringify({ description }),
  }),
  pauseGoal: (id: string) => request<{ status: string }>(`/api/goals/${id}/pause`, { method: 'POST' }),
  resumeGoal: (id: string) => request<{ status: string }>(`/api/goals/${id}/resume`, { method: 'POST' }),
  cancelGoal: (id: string) => request<{ status: string }>(`/api/goals/${id}/cancel`, { method: 'POST' }),
  goalDag: (id: string) => request<{ nodes: unknown[]; edges: unknown[] }>(`/api/goals/${id}/dag`),
  goalProgress: (id: string) => request<Record<string, unknown>>(`/api/goals/${id}/progress`),

  // ── Knowledge ──
  submit: (text: string) => request<{ envelope_id: string }>('/api/submit', {
    method: 'POST', body: JSON.stringify({ text }),
  }),
  ask: (question: string) => request<{ answer: string; confidence: number }>('/api/ask', {
    method: 'POST', body: JSON.stringify({ question }),
  }),
  listClaims: (subject?: string, includeSuperseded = false) =>
    request<{ claims: import('../types').Claim[]; count: number }>(
      `/api/claims?include_superseded=${includeSuperseded}${subject ? `&subject=${encodeURIComponent(subject)}` : ''}`
    ),
  getClaim: (id: string) => request<import('../types').Claim>(`/api/claims/${id}`),
  retractClaim: (id: string) => request<{ status: string }>(`/api/claims/${id}`, { method: 'DELETE' }),
  listEntities: () => request<{ entities: import('../types').Entity[]; count: number }>('/api/entities'),
  getEntity: (name: string) => request<{ canonical_name: string; claims: import('../types').Claim[] }>(
    `/api/entities/${encodeURIComponent(name)}`
  ),

  // ── Chat ──
  chat: (message: string, sessionId?: string) => request<Record<string, unknown>>('/api/chat', {
    method: 'POST', body: JSON.stringify({ message, session_id: sessionId }),
  }),

  // ── Memory ──
  listMemories: () => request<{ memories: import('../types').MemoryEntry[] }>('/api/memory'),
  deleteMemory: (id: string) => request<{ deleted: boolean }>(`/api/memory/${id}`, { method: 'DELETE' }),
  searchMemory: (query: string, topK = 10) =>
    request<Record<string, unknown>>(`/api/memory/search?query=${encodeURIComponent(query)}&top_k=${topK}`),
  memoryTiers: () => request<Record<string, unknown>>('/api/memory/tiers'),
  episodicStatus: () => request<Record<string, unknown>>('/api/episodic/status'),
  episodicSearch: (query: string, topK = 10) =>
    request<{ episodes: import('../types').EpisodicEntry[]; count: number }>(
      `/api/episodic/search?query=${encodeURIComponent(query)}&top_k=${topK}`
    ),
  episodicLatest: (limit = 20) => request<{ episodes: import('../types').EpisodicEntry[] }>(
    `/api/episodic/latest?limit=${limit}`
  ),

  // ── Feature Flags ──
  listFlags: () => request<{ flags: import('../types').FeatureFlag[] }>('/api/flags'),
  enableFlag: (name: string) => request<{ status: string }>(`/api/flags/${name}/enable`, { method: 'POST' }),
  disableFlag: (name: string) => request<{ status: string }>(`/api/flags/${name}/disable`, { method: 'POST' }),

  // ── Settings ──
  getSettings: () => request<import('../types').SettingsState>('/api/settings'),
  saveSettings: (settings: Partial<import('../types').SettingsState>) =>
    request<{ status: string }>('/api/settings', { method: 'POST', body: JSON.stringify(settings) }),

  // ── Setup ──
  setupStatus: () => request<{ complete: boolean; providers: unknown[]; tiers: unknown[]; channels: unknown[] }>('/api/setup/status'),
  setupProviders: () => request<{ providers: unknown[] }>('/api/setup/providers'),
  setupSave: (data: unknown) => request<{ status: string }>('/api/setup/save', {
    method: 'POST', body: JSON.stringify(data),
  }),
  setupReconfigure: (data: unknown) => request<{ status: string }>('/api/setup/reconfigure', {
    method: 'POST', body: JSON.stringify(data),
  }),

  // ── Scout ──
  scoutStatus: () => request<Record<string, unknown>>('/api/scout/status'),
  scoutProposals: (status?: string) =>
    request<{ proposals: import('../types').ScoutProposal[] }>(
      `/api/scout/proposals${status ? `?status=${status}` : ''}`
    ),
  scoutProposal: (id: string) => request<import('../types').ScoutProposal>(`/api/scout/proposals/${id}`),

  // ── Harvest ──
  harvestStatus: () => request<import('../types').HarvestStatus>('/api/harvest/status'),
  approveProposal: (id: string) => request<{ status: string }>(
    `/api/harvest/scout/proposals/${id}/approve`, { method: 'POST' }
  ),
  rejectProposal: (id: string, reason?: string) => request<{ status: string }>(
    `/api/harvest/scout/proposals/${id}/reject`, { method: 'POST', body: JSON.stringify({ reason }) }
  ),

  // ── Telemetry ──
  poolStatus: () => request<Record<string, unknown>>('/api/pool/status'),
  arenaStatus: () => request<Record<string, unknown>>('/api/arena/status'),
  strategySnapshots: () => request<Record<string, unknown>>('/api/strategy/snapshots'),
  busStats: () => request<Record<string, unknown>>('/api/bus/stats'),
  promptStats: () => request<Record<string, unknown>>('/api/prompts/stats'),

  // ── Guardrails ──
  guardrailsStatus: () => request<Record<string, unknown>>('/api/guardrails/status'),
  configureGuardrails: (config: Partial<import('../types').GuardrailsConfig>) =>
    request<{ status: string }>('/api/guardrails/configure', { method: 'POST', body: JSON.stringify(config) }),

  // ── DLQ ──
  listDLQ: (limit = 100) => request<{ entries: import('../types').DLQEntry[]; count: number }>(`/api/dlq?limit=${limit}`),
  replayDLQ: (id: string) => request<{ status: string }>(`/api/dlq/${id}/replay`, { method: 'POST' }),
  purgeDLQ: () => request<{ status: string; count: number }>('/api/dlq', { method: 'DELETE' }),

  // ── Services ──
  resetCircuit: (serviceId: string) => request<{ status: string }>(
    `/api/services/${serviceId}/reset-circuit`, { method: 'POST' }
  ),

  // ── Mass Intelligence ──
  massIntelligenceStatus: () => request<Record<string, unknown>>('/api/mass-intelligence/status'),
  massIntelligenceModels: () => request<{ models: unknown[] }>('/api/mass-intelligence/models'),

  // ── Knowledge Loop ──
  knowledgeStatus: () => request<Record<string, unknown>>('/api/knowledge/status'),
};

// ── WebSocket ──
export function createWS(path: string): WebSocket {
  const wsBase = BASE_URL.replace(/^http/, 'ws');
  return new WebSocket(`${wsBase}${path}`);
}

export { ApiError };

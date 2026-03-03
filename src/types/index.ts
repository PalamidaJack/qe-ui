// ── Question Engine OS — Domain Types ──
// Mirrors backend Pydantic models for type-safe UI

export type GoalStatus = 'planning' | 'executing' | 'completed' | 'failed' | 'paused';
export type SubtaskStatus = 'pending' | 'running' | 'completed' | 'failed' | 'recovered';
export type TaskType = 'research' | 'analysis' | 'fact_check' | 'synthesis' | 'code_execution' | 'web_search' | 'document_generation';
export type ModelTier = 'fast' | 'balanced' | 'powerful' | 'local';
export type InquiryPhase = 'observe' | 'orient' | 'question' | 'prioritize' | 'investigate' | 'synthesize' | 'reflect';
export type ConfidenceLevel = 'very_low' | 'low' | 'moderate' | 'high' | 'very_high';
export type ProposalStatus = 'draft' | 'testing' | 'test_passed' | 'test_failed' | 'pending_review' | 'approved' | 'rejected' | 'applied' | 'reverted';
export type HarvestMode = 'premium_sprint' | 'model_profile' | 'consensus_validate' | 'adversarial_challenge' | 'knowledge_gap';

export interface Claim {
  claim_id: string;
  subject_entity_id: string;
  predicate: string;
  object_value: string;
  confidence: number;
  source_service_id: string;
  created_at: string;
  valid_until: string | null;
  superseded_by: string | null;
  tags: string[];
}

export interface Entity {
  canonical_name: string;
  claim_count: number;
  aliases: string[];
}

export interface Subtask {
  subtask_id: string;
  description: string;
  task_type: TaskType;
  depends_on: string[];
  model_tier: ModelTier;
  tools_required: string[];
  assigned_model: string | null;
  status?: SubtaskStatus;
}

export interface GoalDecomposition {
  goal_id: string;
  original_description: string;
  strategy: string;
  subtasks: Subtask[];
  assumptions: string[];
  estimated_cost_usd: number;
  estimated_time_seconds: number;
}

export interface GoalState {
  goal_id: string;
  description: string;
  status: GoalStatus;
  decomposition: GoalDecomposition | null;
  subtask_states: Record<string, string>;
  subtask_results: Record<string, SubtaskResult>;
  created_at: string;
  started_at: string | null;
  completed_at: string | null;
  project_id: string | null;
  tags: string[];
}

export interface SubtaskResult {
  subtask_id: string;
  goal_id: string;
  status: 'completed' | 'failed' | 'recovered';
  output: Record<string, unknown>;
  model_used: string;
  tokens_used: Record<string, number>;
  latency_ms: number;
  cost_usd: number;
  tool_calls: Record<string, unknown>[];
}

export interface ServiceInfo {
  service_id: string;
  display_name: string;
  status: 'running' | 'idle' | 'error' | 'stopped';
  turn_count: number;
  circuit_broken: boolean;
  last_heartbeat?: string;
}

export interface BudgetInfo {
  total_spend_usd: number;
  remaining_pct: number;
  limit_usd: number;
  by_model: Record<string, { tokens: number; cost_usd: number }>;
}

export interface SystemStatus {
  services: ServiceInfo[];
  budget: BudgetInfo;
  pool: { agents: number; active: number; capacity: number } | null;
  strategy: { current_strategy: string; scaling_profile: string; snapshots: StrategySnapshot[] } | null;
  flags: { total_flags: number; enabled_flags: number; disabled_flags: number };
  arena: { enabled: boolean; rankings: EloRating[] } | null;
  bridge: { running: boolean } | null;
  knowledge_loop: { running: boolean } | null;
  scout: { running: boolean } | null;
  harvest: { running: boolean } | null;
}

export interface StrategySnapshot {
  strategy_name: string;
  alpha: number;
  beta: number;
  avg_cost: number;
  avg_duration: number;
  sample_count: number;
}

export interface EloRating {
  agent_id: string;
  elo: number;
  wins: number;
  losses: number;
  draws: number;
}

export interface FeatureFlag {
  name: string;
  enabled: boolean;
  rollout_pct: number;
  description: string;
}

export interface BusEvent {
  envelope_id: string;
  topic: string;
  source_service_id: string;
  timestamp: string;
  payload: Record<string, unknown>;
  correlation_id?: string;
}

export interface InquiryState {
  inquiry_id: string;
  goal_id: string;
  goal_description: string;
  current_iteration: number;
  current_phase: InquiryPhase;
  overall_confidence: number;
  questions: Question[];
  findings_summary: string;
}

export interface Question {
  question_id: string;
  text: string;
  question_type: string;
  status: 'pending' | 'investigating' | 'answered' | 'abandoned';
  answer: string;
  confidence_in_answer: number;
  iteration_generated: number;
}

export interface ScoutProposal {
  proposal_id: string;
  idea: {
    title: string;
    description: string;
    category: string;
    relevance_score: number;
    feasibility_score: number;
    impact_score: number;
    composite_score: number;
    source_url: string;
    affected_files: string[];
  };
  status: ProposalStatus;
  changes: { file_path: string; change_type: string; diff: string }[];
  test_result: { passed: boolean; total_tests: number; passed_tests: number; failed_tests: number } | null;
  impact_assessment: string;
  risk_assessment: string;
  created_at: string;
  decided_at: string | null;
}

export interface HarvestStatus {
  running: boolean;
  current_mode: HarvestMode | null;
  claims_processed: number;
  claims_validated: number;
  claims_challenged: number;
  last_cycle: string | null;
  next_cycle: string | null;
}

export interface ArenaMatch {
  match_id: string;
  agent_a_id: string;
  agent_b_id: string;
  winner: string | null;
  timestamp: string;
  judgment: {
    agent_a_score: number;
    agent_b_score: number;
    reasoning: string;
  } | null;
}

export interface MemoryEntry {
  memory_id: string;
  category: string;
  key: string;
  value: string;
  confidence: number;
  source: string;
  created_at: string;
  updated_at: string;
}

export interface EpisodicEntry {
  episode_id: string;
  episode_type: string;
  content: string;
  goal_id: string;
  relevance: number;
  timestamp: string;
}

export interface GuardrailsConfig {
  enabled: boolean;
  content_filter_enabled: boolean;
  pii_detection_enabled: boolean;
  cost_guard_enabled: boolean;
  cost_guard_threshold_usd: number;
  hallucination_guard_enabled: boolean;
}

export interface SettingsState {
  budget: { monthly_limit_usd: number; alert_at_pct: number };
  runtime: { log_level: string; hil_timeout_seconds: number; prefer_local_models: boolean };
  agent_access: { mode: 'strict' | 'balanced' | 'full' };
  retrieval: {
    fts_top_k: number; semantic_top_k: number; semantic_min_similarity: number;
    fts_weight: number; semantic_weight: number; rrf_k: number;
  };
  scout: {
    enabled: boolean; poll_interval_seconds: number; max_findings_per_cycle: number;
    max_proposals_per_cycle: number; min_composite_score: number; budget_limit_per_cycle_usd: number;
  };
  harvest: {
    enabled: boolean; poll_interval_seconds: number; max_claims_per_cycle: number;
    consensus_model_count: number; adversarial_confidence_threshold: number;
    budget_limit_per_cycle_usd: number;
  };
  guardrails: GuardrailsConfig;
  a2a: { enabled: boolean; agent_name: string; agent_description: string; require_auth: boolean };
  otel: { enabled: boolean; exporter: string; otlp_endpoint: string; service_name: string };
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
  tool_calls?: { name: string; result_preview: string }[];
  cognitive_process_used?: boolean;
}

export interface TopologyNode {
  service_id: string;
  subscriptions: string[];
  publications: string[];
}

export interface DLQEntry {
  envelope_id: string;
  topic: string;
  error: string;
  timestamp: string;
  payload: Record<string, unknown>;
}

export interface MetricsSnapshot {
  counters: Record<string, number>;
  histograms: Record<string, { count: number; mean: number; p95: number }>;
  gauges: Record<string, number>;
}

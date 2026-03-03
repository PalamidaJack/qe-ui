// ── Question Engine OS — Realistic Mock Data ──
import type * as T from '../types';

const ago = (mins: number) => new Date(Date.now() - mins * 60000).toISOString();

// ── Services ──
export const mockServices: T.ServiceInfo[] = [
  { service_id: 'planner_alpha', display_name: 'Planner', status: 'running', turn_count: 142, circuit_broken: false },
  { service_id: 'dispatcher_alpha', display_name: 'Dispatcher', status: 'running', turn_count: 289, circuit_broken: false },
  { service_id: 'executor_alpha', display_name: 'Executor', status: 'running', turn_count: 567, circuit_broken: false },
  { service_id: 'researcher_alpha', display_name: 'Researcher', status: 'running', turn_count: 203, circuit_broken: false },
  { service_id: 'validator_alpha', display_name: 'Validator', status: 'running', turn_count: 178, circuit_broken: false },
  { service_id: 'chat_service', display_name: 'Chat Agent', status: 'running', turn_count: 94, circuit_broken: false },
  { service_id: 'inquiry_engine', display_name: 'Inquiry Engine', status: 'running', turn_count: 56, circuit_broken: false },
  { service_id: 'recovery_orchestrator', display_name: 'Recovery', status: 'idle', turn_count: 12, circuit_broken: false },
  { service_id: 'doctor_service', display_name: 'Doctor', status: 'running', turn_count: 1024, circuit_broken: false },
  { service_id: 'knowledge_loop', display_name: 'Knowledge Loop', status: 'running', turn_count: 38, circuit_broken: false },
  { service_id: 'strategy_evolver', display_name: 'Strategy Evolver', status: 'idle', turn_count: 7, circuit_broken: false },
  { service_id: 'innovation_scout', display_name: 'Innovation Scout', status: 'stopped', turn_count: 0, circuit_broken: false },
  { service_id: 'harvest_service', display_name: 'Harvest Service', status: 'stopped', turn_count: 0, circuit_broken: false },
  { service_id: 'monitor_service', display_name: 'Monitor', status: 'running', turn_count: 512, circuit_broken: false },
  { service_id: 'writer_alpha', display_name: 'Writer', status: 'idle', turn_count: 45, circuit_broken: false },
  { service_id: 'analyst_alpha', display_name: 'Analyst', status: 'idle', turn_count: 67, circuit_broken: false },
];

// ── Budget ──
export const mockBudget: T.BudgetInfo = {
  total_spend_usd: 12.47,
  remaining_pct: 0.75,
  limit_usd: 50.0,
  by_model: {
    'claude-sonnet-4': { tokens: 245000, cost_usd: 4.82 },
    'gemini-2.0-flash': { tokens: 890000, cost_usd: 2.15 },
    'claude-3.5-haiku': { tokens: 120000, cost_usd: 0.89 },
    'gpt-4o-mini': { tokens: 340000, cost_usd: 1.12 },
    'gemini-2.5-flash': { tokens: 1200000, cost_usd: 3.49 },
  },
};

// ── Feature Flags ──
export const mockFlags: T.FeatureFlag[] = [
  { name: 'inquiry_mode', enabled: true, rollout_pct: 100, description: 'Route goals through v2 Inquiry Engine instead of v1 Pipeline' },
  { name: 'multi_agent_mode', enabled: false, rollout_pct: 0, description: 'Enable parallel multi-agent inquiry with CognitiveAgentPool' },
  { name: 'competitive_arena', enabled: false, rollout_pct: 0, description: 'Agent-vs-agent competitive verification tournaments' },
  { name: 'prompt_evolution', enabled: false, rollout_pct: 0, description: 'Thompson sampling across prompt variants for optimization' },
  { name: 'knowledge_consolidation', enabled: true, rollout_pct: 100, description: 'Knowledge Loop consolidation: episodic to semantic' },
  { name: 'goal_orchestration', enabled: true, rollout_pct: 100, description: 'Goal decomposition and orchestrated execution pipeline' },
  { name: 'innovation_scout', enabled: false, rollout_pct: 0, description: 'Autonomous innovation discovery and improvement proposals' },
  { name: 'harvest_service', enabled: false, rollout_pct: 0, description: 'Consensus verification and knowledge improvement service' },
];

// ── Goals ──
export const mockGoals: T.GoalState[] = [
  {
    goal_id: 'g-001',
    description: 'Research the impact of quantum computing on current encryption standards',
    status: 'completed',
    decomposition: {
      goal_id: 'g-001', original_description: 'Research quantum computing impact on encryption',
      strategy: 'Systematic literature review with expert analysis',
      subtasks: [
        { subtask_id: 's-001a', description: 'Survey current encryption standards (AES, RSA, ECC)', task_type: 'research', depends_on: [], model_tier: 'balanced', tools_required: ['web_search'], assigned_model: 'claude-sonnet-4', status: 'completed' },
        { subtask_id: 's-001b', description: 'Analyze quantum threat timeline', task_type: 'analysis', depends_on: ['s-001a'], model_tier: 'powerful', tools_required: ['web_search'], assigned_model: 'claude-sonnet-4', status: 'completed' },
        { subtask_id: 's-001c', description: 'Evaluate post-quantum cryptography candidates', task_type: 'research', depends_on: ['s-001a'], model_tier: 'balanced', tools_required: ['web_search'], assigned_model: 'gemini-2.0-flash', status: 'completed' },
        { subtask_id: 's-001d', description: 'Synthesize findings into actionable report', task_type: 'synthesis', depends_on: ['s-001b', 's-001c'], model_tier: 'powerful', tools_required: [], assigned_model: 'claude-sonnet-4', status: 'completed' },
      ],
      assumptions: ['Public research is sufficient', 'NIST standards are representative'],
      estimated_cost_usd: 0.45, estimated_time_seconds: 120,
    },
    subtask_states: { 's-001a': 'completed', 's-001b': 'completed', 's-001c': 'completed', 's-001d': 'completed' },
    subtask_results: {},
    created_at: ago(180), started_at: ago(175), completed_at: ago(120),
    project_id: null, tags: ['security', 'quantum'],
  },
  {
    goal_id: 'g-002',
    description: 'Analyze emerging trends in autonomous vehicle regulation across G7 nations',
    status: 'executing',
    decomposition: {
      goal_id: 'g-002', original_description: 'Analyze AV regulation trends in G7',
      strategy: 'Country-by-country regulatory analysis with comparative synthesis',
      subtasks: [
        { subtask_id: 's-002a', description: 'Research US federal and state AV regulations', task_type: 'research', depends_on: [], model_tier: 'balanced', tools_required: ['web_search'], assigned_model: 'gemini-2.0-flash', status: 'completed' },
        { subtask_id: 's-002b', description: 'Research EU regulatory framework', task_type: 'research', depends_on: [], model_tier: 'balanced', tools_required: ['web_search'], assigned_model: 'gemini-2.0-flash', status: 'completed' },
        { subtask_id: 's-002c', description: 'Research Japan and Canada frameworks', task_type: 'research', depends_on: [], model_tier: 'fast', tools_required: ['web_search'], assigned_model: 'gemini-2.5-flash', status: 'running' },
        { subtask_id: 's-002d', description: 'Comparative analysis of regulatory approaches', task_type: 'analysis', depends_on: ['s-002a', 's-002b', 's-002c'], model_tier: 'powerful', tools_required: [], assigned_model: null, status: 'pending' },
        { subtask_id: 's-002e', description: 'Synthesize report with trend predictions', task_type: 'synthesis', depends_on: ['s-002d'], model_tier: 'powerful', tools_required: [], assigned_model: null, status: 'pending' },
      ],
      assumptions: ['G7 focus is sufficient', 'English-language sources adequate'],
      estimated_cost_usd: 0.62, estimated_time_seconds: 180,
    },
    subtask_states: { 's-002a': 'completed', 's-002b': 'completed', 's-002c': 'running', 's-002d': 'pending', 's-002e': 'pending' },
    subtask_results: {},
    created_at: ago(45), started_at: ago(40), completed_at: null,
    project_id: 'proj-001', tags: ['regulation', 'autonomous-vehicles'],
  },
  {
    goal_id: 'g-003',
    description: 'Investigate the role of microbiome diversity in autoimmune disease progression',
    status: 'planning',
    decomposition: null,
    subtask_states: {},
    subtask_results: {},
    created_at: ago(5), started_at: null, completed_at: null,
    project_id: null, tags: ['biology', 'health'],
  },
  {
    goal_id: 'g-004',
    description: 'Compare architectural patterns for event-driven microservices at scale',
    status: 'failed',
    decomposition: {
      goal_id: 'g-004', original_description: 'Compare event-driven microservice architectures',
      strategy: 'Pattern analysis with benchmarking',
      subtasks: [
        { subtask_id: 's-004a', description: 'Catalog event-driven patterns (saga, CQRS, event sourcing)', task_type: 'research', depends_on: [], model_tier: 'balanced', tools_required: ['web_search'], assigned_model: 'claude-sonnet-4', status: 'completed' },
        { subtask_id: 's-004b', description: 'Benchmark latency characteristics', task_type: 'code_execution', depends_on: ['s-004a'], model_tier: 'powerful', tools_required: ['code_execute'], assigned_model: 'claude-sonnet-4', status: 'failed' },
      ],
      assumptions: [], estimated_cost_usd: 0.30, estimated_time_seconds: 90,
    },
    subtask_states: { 's-004a': 'completed', 's-004b': 'failed' },
    subtask_results: {},
    created_at: ago(300), started_at: ago(295), completed_at: ago(260),
    project_id: null, tags: ['architecture', 'microservices'],
  },
  {
    goal_id: 'g-005',
    description: 'Map the global supply chain dependencies for semiconductor manufacturing',
    status: 'paused',
    decomposition: null, subtask_states: {}, subtask_results: {},
    created_at: ago(600), started_at: ago(590), completed_at: null,
    project_id: 'proj-001', tags: ['supply-chain', 'semiconductors'],
  },
];

// ── Claims ──
export const mockClaims: T.Claim[] = [
  { claim_id: 'c-001', subject_entity_id: 'RSA-2048', predicate: 'vulnerable_to', object_value: "Shor's algorithm on 4000+ qubit quantum computer", confidence: 0.92, source_service_id: 'researcher_alpha', created_at: ago(170), valid_until: null, superseded_by: null, tags: ['quantum', 'security'] },
  { claim_id: 'c-002', subject_entity_id: 'NIST', predicate: 'standardized', object_value: 'CRYSTALS-Kyber as ML-KEM for post-quantum key encapsulation', confidence: 0.98, source_service_id: 'researcher_alpha', created_at: ago(168), valid_until: null, superseded_by: null, tags: ['quantum', 'standards'] },
  { claim_id: 'c-003', subject_entity_id: 'AES-256', predicate: 'resistant_to', object_value: "Grover's algorithm reduces security to 128-bit equivalent", confidence: 0.89, source_service_id: 'validator_alpha', created_at: ago(165), valid_until: null, superseded_by: null, tags: ['quantum', 'security'] },
  { claim_id: 'c-004', subject_entity_id: 'IBM', predicate: 'announced', object_value: '1121-qubit Condor processor in December 2023', confidence: 0.95, source_service_id: 'researcher_alpha', created_at: ago(160), valid_until: null, superseded_by: null, tags: ['quantum', 'hardware'] },
  { claim_id: 'c-005', subject_entity_id: 'Lattice-based cryptography', predicate: 'is_basis_for', object_value: '3 of 4 NIST post-quantum standards', confidence: 0.97, source_service_id: 'researcher_alpha', created_at: ago(155), valid_until: null, superseded_by: null, tags: ['quantum', 'cryptography'] },
  { claim_id: 'c-006', subject_entity_id: 'EU', predicate: 'adopted', object_value: 'AI Act with tiered risk classification for autonomous vehicles', confidence: 0.91, source_service_id: 'researcher_alpha', created_at: ago(35), valid_until: null, superseded_by: null, tags: ['regulation', 'AI'] },
  { claim_id: 'c-007', subject_entity_id: 'Waymo', predicate: 'operates_in', object_value: 'San Francisco, Phoenix, Los Angeles without safety driver', confidence: 0.94, source_service_id: 'researcher_alpha', created_at: ago(33), valid_until: null, superseded_by: null, tags: ['autonomous-vehicles'] },
  { claim_id: 'c-008', subject_entity_id: 'Japan', predicate: 'permits', object_value: 'Level 4 autonomous driving on designated roads since April 2023', confidence: 0.87, source_service_id: 'researcher_alpha', created_at: ago(30), valid_until: null, superseded_by: null, tags: ['regulation', 'autonomous-vehicles'] },
  { claim_id: 'c-009', subject_entity_id: 'TSMC', predicate: 'manufactures', object_value: 'Over 90% of advanced semiconductor chips below 7nm', confidence: 0.93, source_service_id: 'researcher_alpha', created_at: ago(580), valid_until: null, superseded_by: null, tags: ['semiconductors', 'supply-chain'] },
  { claim_id: 'c-010', subject_entity_id: 'Microbiome', predicate: 'correlates_with', object_value: 'Reduced Firmicutes/Bacteroidetes ratio in rheumatoid arthritis patients', confidence: 0.72, source_service_id: 'researcher_alpha', created_at: ago(10), valid_until: null, superseded_by: null, tags: ['biology', 'health'] },
];

// ── Entities ──
export const mockEntities: T.Entity[] = [
  { canonical_name: 'RSA-2048', claim_count: 3, aliases: ['RSA'] },
  { canonical_name: 'NIST', claim_count: 4, aliases: ['National Institute of Standards and Technology'] },
  { canonical_name: 'AES-256', claim_count: 2, aliases: ['AES'] },
  { canonical_name: 'IBM', claim_count: 2, aliases: [] },
  { canonical_name: 'EU', claim_count: 5, aliases: ['European Union'] },
  { canonical_name: 'Waymo', claim_count: 3, aliases: [] },
  { canonical_name: 'Japan', claim_count: 2, aliases: [] },
  { canonical_name: 'TSMC', claim_count: 4, aliases: ['Taiwan Semiconductor'] },
  { canonical_name: 'Microbiome', claim_count: 1, aliases: ['Gut microbiome'] },
  { canonical_name: 'Lattice-based cryptography', claim_count: 2, aliases: ['LBC'] },
];

// ── Events ──
export const mockEvents: T.BusEvent[] = [
  { envelope_id: 'e-001', topic: 'goals.submitted', source_service_id: 'api', timestamp: ago(45), payload: { goal_id: 'g-002', description: 'Analyze AV regulation' }, correlation_id: 'corr-002' },
  { envelope_id: 'e-002', topic: 'tasks.planned', source_service_id: 'planner_alpha', timestamp: ago(44), payload: { goal_id: 'g-002', subtask_count: 5 }, correlation_id: 'corr-002' },
  { envelope_id: 'e-003', topic: 'tasks.dispatched', source_service_id: 'dispatcher_alpha', timestamp: ago(43), payload: { subtask_id: 's-002a', model: 'gemini-2.0-flash' }, correlation_id: 'corr-002' },
  { envelope_id: 'e-004', topic: 'tasks.completed', source_service_id: 'executor_alpha', timestamp: ago(38), payload: { subtask_id: 's-002a', cost_usd: 0.03 }, correlation_id: 'corr-002' },
  { envelope_id: 'e-005', topic: 'claims.proposed', source_service_id: 'researcher_alpha', timestamp: ago(37), payload: { claim_id: 'c-006', subject: 'EU', confidence: 0.91 } },
  { envelope_id: 'e-006', topic: 'claims.committed', source_service_id: 'validator_alpha', timestamp: ago(36), payload: { claim_id: 'c-006' } },
  { envelope_id: 'e-007', topic: 'tasks.dispatched', source_service_id: 'dispatcher_alpha', timestamp: ago(35), payload: { subtask_id: 's-002b', model: 'gemini-2.0-flash' }, correlation_id: 'corr-002' },
  { envelope_id: 'e-008', topic: 'tasks.completed', source_service_id: 'executor_alpha', timestamp: ago(28), payload: { subtask_id: 's-002b', cost_usd: 0.04 }, correlation_id: 'corr-002' },
  { envelope_id: 'e-009', topic: 'tasks.dispatched', source_service_id: 'dispatcher_alpha', timestamp: ago(27), payload: { subtask_id: 's-002c', model: 'gemini-2.5-flash' }, correlation_id: 'corr-002' },
  { envelope_id: 'e-010', topic: 'system.heartbeat', source_service_id: 'doctor_service', timestamp: ago(1), payload: { all_healthy: true } },
  { envelope_id: 'e-011', topic: 'cognitive.insight_crystallized', source_service_id: 'inquiry_engine', timestamp: ago(15), payload: { insight_id: 'ins-001', headline: 'Post-quantum migration urgency underestimated' } },
  { envelope_id: 'e-012', topic: 'knowledge.consolidation_completed', source_service_id: 'knowledge_loop', timestamp: ago(8), payload: { promoted_beliefs: 3, retired_patterns: 1 } },
  { envelope_id: 'e-013', topic: 'system.budget_alert', source_service_id: 'cost_governor', timestamp: ago(60), payload: { spend_pct: 0.25, message: 'Approaching 25% of monthly budget' } },
  { envelope_id: 'e-014', topic: 'inquiry.phase_completed', source_service_id: 'inquiry_engine', timestamp: ago(12), payload: { inquiry_id: 'inq-002', phase: 'investigate', iteration: 2 } },
  { envelope_id: 'e-015', topic: 'prompt.variant_selected', source_service_id: 'prompt_registry', timestamp: ago(20), payload: { slot_key: 'planner.decompose.system', variant_id: 'v-003' } },
];

// ── Chat Messages ──
export const mockChatMessages: T.ChatMessage[] = [
  { id: 'msg-001', role: 'user', content: 'What do we know about post-quantum cryptography?', timestamp: ago(25) },
  { id: 'msg-002', role: 'assistant', content: "Based on the belief ledger, I found several relevant claims about post-quantum cryptography:\n\n1. **NIST has standardized CRYSTALS-Kyber** as ML-KEM for post-quantum key encapsulation (confidence: 0.98)\n2. **Lattice-based cryptography** forms the basis for 3 of 4 NIST post-quantum standards (confidence: 0.97)\n3. **RSA-2048 is vulnerable** to Shor's algorithm on a 4000+ qubit quantum computer (confidence: 0.92)\n4. **AES-256 remains resistant** — Grover's algorithm only reduces security to 128-bit equivalent (confidence: 0.89)\n\nThe knowledge base shows a clear consensus that the transition to post-quantum standards is well underway, with lattice-based approaches dominating.", timestamp: ago(24), tool_calls: [{ name: 'query_beliefs', result_preview: 'Found 5 claims matching "post-quantum"' }], cognitive_process_used: true },
  { id: 'msg-003', role: 'user', content: 'What entities are most connected in our knowledge graph?', timestamp: ago(20) },
  { id: 'msg-004', role: 'assistant', content: "Here are the most connected entities in the knowledge graph:\n\n| Entity | Claims | Connections |\n|--------|--------|-------------|\n| EU | 5 | regulation, AI, vehicles |\n| NIST | 4 | standards, quantum, crypto |\n| TSMC | 4 | semiconductors, manufacturing |\n| RSA-2048 | 3 | security, quantum |\n| Waymo | 3 | vehicles, operations |\n\nThe EU and NIST are the most interconnected, spanning multiple research domains.", timestamp: ago(19), tool_calls: [{ name: 'list_entities', result_preview: '10 entities found' }] },
];

// ── Scout Proposals ──
export const mockProposals: T.ScoutProposal[] = [
  {
    proposal_id: 'prop-001',
    idea: { title: 'Add structured concurrency with anyio', description: 'Replace manual asyncio.gather with anyio TaskGroup for better cancellation and error propagation in the inquiry engine.', category: 'refactor', relevance_score: 0.82, feasibility_score: 0.91, impact_score: 0.73, composite_score: 0.82, source_url: 'https://github.com/agronholm/anyio', affected_files: ['src/qe/services/inquiry/engine.py', 'src/qe/runtime/cognitive_agent_pool.py'] },
    status: 'pending_review',
    changes: [{ file_path: 'src/qe/services/inquiry/engine.py', change_type: 'modify', diff: '@@ -45,7 +45,8 @@\n-  results = await asyncio.gather(*tasks)\n+  async with anyio.create_task_group() as tg:\n+    results = [tg.start_soon(t) for t in tasks]' }],
    test_result: { passed: true, total_tests: 2165, passed_tests: 2165, failed_tests: 0 },
    impact_assessment: 'Improves cancellation propagation and error handling in concurrent operations.',
    risk_assessment: 'Low risk - anyio is well-tested and API-compatible with asyncio patterns.',
    created_at: ago(120), decided_at: null,
  },
  {
    proposal_id: 'prop-002',
    idea: { title: 'Implement circuit breaker dashboards via SSE', description: 'Stream circuit breaker state changes via Server-Sent Events for real-time monitoring.', category: 'feature', relevance_score: 0.78, feasibility_score: 0.85, impact_score: 0.69, composite_score: 0.77, source_url: '', affected_files: ['src/qe/api/endpoints/system.py'] },
    status: 'approved',
    changes: [], test_result: null,
    impact_assessment: 'Enables real-time visibility into service health.',
    risk_assessment: 'Minimal risk, additive endpoint.',
    created_at: ago(240), decided_at: ago(200),
  },
];

// ── Memory ──
export const mockMemories: T.MemoryEntry[] = [
  { memory_id: 'm-001', category: 'preference', key: 'research_style', value: 'thorough', confidence: 1.0, source: 'user_explicit', created_at: ago(500), updated_at: ago(500) },
  { memory_id: 'm-002', category: 'context', key: 'active_domain', value: 'quantum computing and cryptography', confidence: 0.85, source: 'inferred', created_at: ago(170), updated_at: ago(120) },
  { memory_id: 'm-003', category: 'pattern', key: 'research_first', value: 'User prefers broad research before deep analysis', confidence: 0.78, source: 'inferred', created_at: ago(300), updated_at: ago(100) },
  { memory_id: 'm-004', category: 'entity', key: 'focus_entities', value: 'NIST, EU, TSMC', confidence: 0.90, source: 'inferred', created_at: ago(200), updated_at: ago(30) },
  { memory_id: 'm-005', category: 'project', key: 'proj-001', value: 'Regulation & Supply Chain Research', confidence: 1.0, source: 'user_explicit', created_at: ago(600), updated_at: ago(600) },
];

// ── Episodic Memory ──
export const mockEpisodes: T.EpisodicEntry[] = [
  { episode_id: 'ep-001', episode_type: 'llm_response', content: 'Generated 5 subtasks for quantum cryptography research goal', goal_id: 'g-001', relevance: 0.95, timestamp: ago(175) },
  { episode_id: 'ep-002', episode_type: 'tool_call', content: 'web_search: "NIST post-quantum cryptography standards 2024"', goal_id: 'g-001', relevance: 0.88, timestamp: ago(172) },
  { episode_id: 'ep-003', episode_type: 'claim_committed', content: 'NIST standardized CRYSTALS-Kyber as ML-KEM (confidence: 0.98)', goal_id: 'g-001', relevance: 0.92, timestamp: ago(168) },
  { episode_id: 'ep-004', episode_type: 'observation', content: 'EU adopted AI Act with tiered risk classification', goal_id: 'g-002', relevance: 0.85, timestamp: ago(35) },
  { episode_id: 'ep-005', episode_type: 'question_generated', content: 'How do Japan and Canada differ in their approach to AV Level 4 certification?', goal_id: 'g-002', relevance: 0.80, timestamp: ago(25) },
  { episode_id: 'ep-006', episode_type: 'synthesis', content: 'Comparative analysis shows regulatory convergence around tiered autonomy levels', goal_id: 'g-002', relevance: 0.91, timestamp: ago(15) },
];

// ── Strategy Snapshots ──
export const mockStrategySnapshots: T.StrategySnapshot[] = [
  { strategy_name: 'breadth_first', alpha: 12, beta: 3, avg_cost: 0.35, avg_duration: 45.2, sample_count: 15 },
  { strategy_name: 'depth_first', alpha: 8, beta: 5, avg_cost: 0.52, avg_duration: 72.1, sample_count: 13 },
  { strategy_name: 'hypothesis_driven', alpha: 6, beta: 2, avg_cost: 0.41, avg_duration: 55.8, sample_count: 8 },
  { strategy_name: 'iterative_refinement', alpha: 4, beta: 4, avg_cost: 0.48, avg_duration: 68.3, sample_count: 8 },
];

// ── Arena Rankings ──
export const mockEloRankings: T.EloRating[] = [
  { agent_id: 'agent-001', elo: 1342, wins: 8, losses: 2, draws: 1 },
  { agent_id: 'agent-002', elo: 1289, wins: 6, losses: 3, draws: 2 },
  { agent_id: 'agent-003', elo: 1215, wins: 4, losses: 4, draws: 3 },
  { agent_id: 'agent-004', elo: 1156, wins: 3, losses: 6, draws: 2 },
];

// ── DLQ ──
export const mockDLQ: T.DLQEntry[] = [
  { envelope_id: 'dlq-001', topic: 'tasks.completed', error: 'Service executor_alpha circuit-broken', timestamp: ago(90), payload: { subtask_id: 's-004b' } },
];

// ── Settings ──
export const mockSettings: T.SettingsState = {
  budget: { monthly_limit_usd: 50.0, alert_at_pct: 0.80 },
  runtime: { log_level: 'INFO', hil_timeout_seconds: 3600, prefer_local_models: false },
  agent_access: { mode: 'balanced' },
  retrieval: { fts_top_k: 20, semantic_top_k: 20, semantic_min_similarity: 0.3, fts_weight: 0.6, semantic_weight: 0.4, rrf_k: 60 },
  scout: { enabled: false, poll_interval_seconds: 3600, max_findings_per_cycle: 20, max_proposals_per_cycle: 3, min_composite_score: 0.5, budget_limit_per_cycle_usd: 1.0 },
  harvest: { enabled: false, poll_interval_seconds: 1800, max_claims_per_cycle: 10, consensus_model_count: 5, adversarial_confidence_threshold: 0.85, budget_limit_per_cycle_usd: 0.0 },
  guardrails: { enabled: true, content_filter_enabled: true, pii_detection_enabled: false, cost_guard_enabled: true, cost_guard_threshold_usd: 5.0, hallucination_guard_enabled: false },
  a2a: { enabled: false, agent_name: 'Question Engine', agent_description: 'Cognitive architecture for autonomous knowledge discovery', require_auth: true },
  otel: { enabled: false, exporter: 'console', otlp_endpoint: '', service_name: 'question-engine' },
};

// ── Topology ──
export const mockTopology: T.TopologyNode[] = [
  { service_id: 'planner_alpha', subscriptions: ['goals.submitted'], publications: ['tasks.planned'] },
  { service_id: 'dispatcher_alpha', subscriptions: ['tasks.planned'], publications: ['tasks.dispatched', 'tasks.delegated'] },
  { service_id: 'executor_alpha', subscriptions: ['tasks.dispatched'], publications: ['tasks.completed', 'tasks.failed'] },
  { service_id: 'validator_alpha', subscriptions: ['claims.proposed'], publications: ['claims.committed', 'claims.contradiction_detected'] },
  { service_id: 'researcher_alpha', subscriptions: ['tasks.dispatched'], publications: ['claims.proposed'] },
  { service_id: 'recovery_orchestrator', subscriptions: ['tasks.failed', 'system.circuit_break'], publications: ['tasks.recovered', 'system.service_restarted'] },
  { service_id: 'inquiry_engine', subscriptions: ['goals.submitted'], publications: ['inquiry.started', 'inquiry.completed', 'inquiry.failed'] },
  { service_id: 'knowledge_loop', subscriptions: ['inquiry.completed'], publications: ['knowledge.consolidation_completed', 'knowledge.belief_promoted'] },
  { service_id: 'doctor_service', subscriptions: ['system.heartbeat'], publications: ['system.health.report'] },
];

// ── System Status (composite) ──
export const mockSystemStatus: T.SystemStatus = {
  services: mockServices,
  budget: mockBudget,
  pool: { agents: 2, active: 1, capacity: 3 },
  strategy: { current_strategy: 'breadth_first', scaling_profile: 'balanced', snapshots: mockStrategySnapshots },
  flags: { total_flags: 8, enabled_flags: 3, disabled_flags: 5 },
  arena: { enabled: false, rankings: mockEloRankings },
  bridge: { running: true },
  knowledge_loop: { running: true },
  scout: { running: false },
  harvest: { running: false },
};

// ── Harvest Status ──
export const mockHarvestStatus: T.HarvestStatus = {
  running: false,
  current_mode: null,
  claims_processed: 0,
  claims_validated: 0,
  claims_challenged: 0,
  last_cycle: null,
  next_cycle: null,
};

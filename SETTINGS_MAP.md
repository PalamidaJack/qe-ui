# Question Engine OS — Settings Map

Every configurable value discovered in the codebase, mapped to its UI control.

## Runtime Settings (Server-authoritative via `/api/settings`)

| Setting | UI Control | Default | Storage | Update Mode | Section |
|---------|-----------|---------|---------|-------------|---------|
| `runtime.log_level` | Select (DEBUG/INFO/WARNING/ERROR) | `INFO` | config.toml | Live | General |
| `runtime.hil_timeout_seconds` | NumberInput (60-86400, step 60) | `3600` | config.toml | Live | General |
| `runtime.prefer_local_models` | Toggle | `false` | config.toml | Live | General |
| `agent_access.mode` | Select (strict/balanced/full) | `balanced` | config.toml | Live | General |
| `budget.monthly_limit_usd` | NumberInput (1-1000, step 1, unit: USD) | `50.0` | config.toml | Live | Budget |
| `budget.alert_at_pct` | Slider (10%-100%, step 5%) | `0.80` | config.toml | Live | Budget |

## Retrieval Settings (Server-authoritative)

| Setting | UI Control | Default | Storage | Update Mode | Section |
|---------|-----------|---------|---------|-------------|---------|
| `retrieval.fts_top_k` | NumberInput (1-100) | `20` | config.toml | Live on read | Retrieval |
| `retrieval.semantic_top_k` | NumberInput (1-100) | `20` | config.toml | Live on read | Retrieval |
| `retrieval.semantic_min_similarity` | Slider (0-1, step 0.05) | `0.3` | config.toml | Live on read | Retrieval |
| `retrieval.fts_weight` | Slider (0-1, step 0.1) | `0.6` | config.toml | Live on read | Retrieval |
| `retrieval.semantic_weight` | Slider (0-1, step 0.1) | `0.4` | config.toml | Live on read | Retrieval |
| `retrieval.rrf_k` | NumberInput (1-200) | `60` | config.toml | Live on read | Retrieval |

## Scout Settings (Server-authoritative)

| Setting | UI Control | Default | Storage | Update Mode | Section |
|---------|-----------|---------|---------|-------------|---------|
| `scout.enabled` | Toggle | `false` | config.toml | Restart | Scout |
| `scout.poll_interval_seconds` | NumberInput (300-86400, step 300) | `3600` | config.toml | Restart | Scout |
| `scout.max_findings_per_cycle` | NumberInput (1-100) | `20` | config.toml | Live | Scout |
| `scout.max_proposals_per_cycle` | NumberInput (1-20) | `3` | config.toml | Live | Scout |
| `scout.min_composite_score` | Slider (0-1, step 0.05) | `0.5` | config.toml | Live | Scout |
| `scout.budget_limit_per_cycle_usd` | NumberInput (0-50, step 0.5, unit: USD) | `1.0` | config.toml | Live | Scout |

## Harvest Settings (Server-authoritative)

| Setting | UI Control | Default | Storage | Update Mode | Section |
|---------|-----------|---------|---------|-------------|---------|
| `harvest.enabled` | Toggle | `false` | config.toml | Restart | Harvest |
| `harvest.poll_interval_seconds` | NumberInput (300-86400, step 300) | `1800` | config.toml | Restart | Harvest |
| `harvest.max_claims_per_cycle` | NumberInput (1-50) | `10` | config.toml | Live | Harvest |
| `harvest.consensus_model_count` | NumberInput (2-20) | `5` | config.toml | Live | Harvest |
| `harvest.adversarial_confidence_threshold` | Slider (0.5-1, step 0.05) | `0.85` | config.toml | Live | Harvest |
| `harvest.budget_limit_per_cycle_usd` | NumberInput (0-50, step 0.5, unit: USD, 0=unlimited) | `0.0` | config.toml | Live | Harvest |

## Guardrails Settings (Server-authoritative via `/api/guardrails/configure`)

| Setting | UI Control | Default | Storage | Update Mode | Section |
|---------|-----------|---------|---------|-------------|---------|
| `guardrails.enabled` | Toggle (master switch) | `true` | config.toml | Live | Guardrails |
| `guardrails.content_filter_enabled` | Toggle (disabled when master off) | `true` | config.toml | Live | Guardrails |
| `guardrails.pii_detection_enabled` | Toggle (disabled when master off) | `false` | config.toml | Live | Guardrails |
| `guardrails.cost_guard_enabled` | Toggle (disabled when master off) | `true` | config.toml | Live | Guardrails |
| `guardrails.cost_guard_threshold_usd` | NumberInput (0.1-100, step 0.1, unit: USD, disabled when cost guard off) | `5.0` | config.toml | Live | Guardrails |
| `guardrails.hallucination_guard_enabled` | Toggle (disabled when master off) | `false` | config.toml | Live | Guardrails |

## A2A Settings (Server-authoritative)

| Setting | UI Control | Default | Storage | Update Mode | Section |
|---------|-----------|---------|---------|-------------|---------|
| `a2a.enabled` | Toggle | `false` | config.toml | Restart | A2A |
| `a2a.agent_name` | TextInput (disabled when A2A off) | `Question Engine` | config.toml | Live | A2A |
| `a2a.agent_description` | TextInput (disabled when A2A off) | `Cognitive architecture...` | config.toml | Live | A2A |
| `a2a.require_auth` | Toggle (disabled when A2A off) | `true` | config.toml | Live | A2A |

## Observability Settings (Server-authoritative)

| Setting | UI Control | Default | Storage | Update Mode | Section |
|---------|-----------|---------|---------|-------------|---------|
| `otel.enabled` | Toggle | `false` | config.toml | Restart | Observability |
| `otel.exporter` | Select (console/otlp) (disabled when OTEL off) | `console` | config.toml | Restart | Observability |
| `otel.otlp_endpoint` | TextInput (shown only when exporter=otlp) | `""` | config.toml | Restart | Observability |
| `otel.service_name` | TextInput (disabled when OTEL off) | `question-engine` | config.toml | Live | Observability |

## Feature Flags (Server-authoritative via `/api/flags`)

| Flag | UI Control | Default | Storage | Update Mode | Section |
|------|-----------|---------|---------|-------------|---------|
| `inquiry_mode` | Toggle | `false` | runtime | Immediate | Feature Flags |
| `multi_agent_mode` | Toggle | `false` | runtime | Immediate | Feature Flags |
| `competitive_arena` | Toggle | `false` | runtime | Immediate | Feature Flags |
| `prompt_evolution` | Toggle | `false` | runtime | Immediate | Feature Flags |
| `knowledge_consolidation` | Toggle | `false` | runtime | Immediate | Feature Flags |
| `goal_orchestration` | Toggle | `false` | runtime | Immediate | Feature Flags |
| `innovation_scout` | Toggle | `false` | runtime | Immediate | Feature Flags |
| `harvest_service` | Toggle | `false` | runtime | Immediate | Feature Flags |

## Local Preferences (Client-side via localStorage)

| Setting | UI Control | Default | Storage | Update Mode | Section |
|---------|-----------|---------|---------|-------------|---------|
| `qe_setup_complete` | N/A (set by setup wizard) | `false` | localStorage | Client-only | Setup |
| Sidebar collapsed state | Sidebar toggle | `false` | Zustand (memory) | Client-only | Layout |

## Import / Export / Reset

| Action | UI Control | Behavior |
|--------|-----------|----------|
| Export settings | Button → JSON display | Exports all settings + flags as JSON |
| Import settings | Textarea + Button | Parses JSON and merges into current state |
| Factory reset | Button → typed confirmation modal ("RESET") | Resets all settings to defaults |

## Update Mode Legend

| Mode | Description |
|------|-------------|
| **Live** | Applied immediately when saved, no restart needed |
| **Live on read** | Applied on next query/read operation |
| **Immediate** | Applied the instant the toggle is clicked (feature flags) |
| **Restart** | Requires service restart to take effect |
| **Client-only** | Stored in browser, never sent to server |

## Dependency Relationships

| Setting | Depends On | Behavior When Disabled |
|---------|-----------|----------------------|
| Content filter | `guardrails.enabled` | Control disabled, tooltip explains |
| PII detection | `guardrails.enabled` | Control disabled |
| Cost guard threshold | `guardrails.enabled` AND `cost_guard_enabled` | Control disabled |
| Hallucination guard | `guardrails.enabled` | Control disabled |
| A2A name/description/auth | `a2a.enabled` | Controls disabled |
| OTEL exporter/endpoint/name | `otel.enabled` | Controls disabled |
| OTLP endpoint | `otel.exporter === 'otlp'` | Control hidden |

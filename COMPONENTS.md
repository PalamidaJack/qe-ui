# Question Engine OS — Component Reference

## Design Primitives (`src/components/primitives.tsx`)

### StatusDot
- **Purpose**: Visual indicator for service/entity operational state
- **Props**: `status: 'running' | 'idle' | 'error' | 'stopped' | 'success' | 'warning' | 'pending'`, `size?: number`
- **States**: Each status maps to a semantic color; `running` pulses
- **Used in**: Dashboard (services grid), Goals (subtask status), Events (topic dots)

### Badge
- **Purpose**: Inline label for categorization, status, and counts
- **Props**: `variant: 'default' | 'accent' | 'success' | 'warning' | 'error' | 'info'`, `size?: 'xs' | 'sm'`, `children`
- **States**: Variant determines background tint and text color
- **Used in**: Every screen for status labels, tags, categories, counts

### Button
- **Purpose**: Primary interactive element for all actions
- **Props**: `variant: 'primary' | 'secondary' | 'ghost' | 'danger'`, `size: 'sm' | 'md' | 'lg'`, `loading?: boolean`, `icon?: ReactNode`, standard button attrs
- **States**: Normal, hover (via CSS), disabled (opacity 0.5), loading (spinner replaces icon)
- **Used in**: Every screen for actions, confirmations, navigation

### Spinner
- **Purpose**: Loading indicator
- **Props**: `size?: number`
- **Used in**: Button loading state, LoadingState component

### TextInput
- **Purpose**: Single-line text entry with label, hint, and error support
- **Props**: `label?, hint?, error?, icon?`, standard input attrs
- **States**: Normal, focused (amber border), error (red border), disabled
- **Used in**: Settings, Setup wizard, Chat, Knowledge submission

### Toggle
- **Purpose**: Boolean on/off switch for settings and feature flags
- **Props**: `checked, onChange, label?, disabled?, description?`
- **States**: On (amber track), off (gray track), disabled (50% opacity), includes description text
- **Used in**: Settings (all boolean options), Feature flags panel

### Select
- **Purpose**: Dropdown selection for enumerated options
- **Props**: `label?, value, onChange, options: {value, label}[], disabled?`
- **Used in**: Settings (log level, access mode, exporter), Setup wizard

### Slider
- **Purpose**: Range input for continuous numeric values
- **Props**: `label?, value, onChange, min, max, step, unit?, disabled?`
- **States**: Shows current value, min/max labels, gradient fill
- **Used in**: Settings (alert threshold, similarity scores, weights)

### NumberInput
- **Purpose**: Numeric entry with unit label and bounds
- **Props**: `label?, value, onChange, min?, max?, step?, unit?, disabled?`
- **Used in**: Settings (budget, timeouts, counts, thresholds)

### Card
- **Purpose**: Container for grouped content with optional header
- **Props**: `title?, actions?, padding?, style?, children`
- **Used in**: Every screen as the primary content container

### Stat
- **Purpose**: Key metric display with label, value, unit, and trend
- **Props**: `label, value, unit?, trend?: 'up' | 'down' | 'flat', variant?`
- **Used in**: Dashboard (metrics row), Harvest (status metrics)

### ConfidenceBar
- **Purpose**: Visual representation of confidence/probability values (0-1)
- **Props**: `value: number, size?: 'xs' | 'sm' | 'md'`
- **States**: Green (>=0.8), yellow (>=0.5), red (<0.5)
- **Used in**: Knowledge (claim confidence), Memory (entry confidence), Scout (scores), Dashboard (strategy win rates)

### ProgressBar
- **Purpose**: Visual representation of completion progress
- **Props**: `value, max?, color?, height?`
- **Used in**: Dashboard (budget), Goals (subtask completion), Arena (win rates)

### Tabs
- **Purpose**: Horizontal tab navigation for section switching
- **Props**: `tabs: {id, label, count?}[], active, onChange`
- **Used in**: Goals (status filter), Knowledge (claims/entities), Memory (stored/episodic), Scout (status filter)

### Modal
- **Purpose**: Overlay dialog for detail views, confirmations, and forms
- **Props**: `open, onClose, title, children, width?, actions?`
- **States**: Closed (not rendered), open (backdrop + animated panel)
- **Used in**: Goals (detail + new goal), Knowledge (claim detail + submit), Scout (proposal detail), Settings (factory reset)

### ToastContainer + ToastItem
- **Purpose**: Non-blocking notification system
- **Props**: Toast has `type: 'success' | 'error' | 'warning' | 'info', message, duration?`
- **States**: Auto-dismiss after 4s, colored border by type
- **Used in**: Global — triggered via `useUI.addToast()`

### SearchInput
- **Purpose**: Text input with search icon and clear button
- **Props**: `value, onChange, placeholder?, style?`
- **Used in**: Knowledge, Memory, Events (content filtering)

### Kbd
- **Purpose**: Keyboard shortcut display
- **Props**: `children` (shortcut text)
- **Used in**: Command palette, shortcuts modal, header

### EmptyState
- **Purpose**: Placeholder for screens/sections with no data
- **Props**: `icon?, title, description?, action?`
- **Used in**: Goals, Knowledge, Events, Scout, Harvest, Arena, Memory

### LoadingState
- **Purpose**: Full-area loading indicator
- **Props**: `message?`
- **Used in**: Every screen during initial data fetch

### ErrorState
- **Purpose**: Error display with retry action
- **Props**: `message, onRetry?`
- **Used in**: Dashboard, any screen that fails to load

---

## Layout (`src/components/Layout.tsx`)

### Layout
- **Purpose**: Application shell with sidebar navigation, header bar, and content outlet
- **Structure**: Fixed sidebar (220px, collapsible to 56px) + header (48px) + scrollable content area
- **Features**: NavLink highlighting, sidebar collapse toggle, command palette trigger in header, user avatar
- **Navigation items**: Dashboard, Goals, Chat, Knowledge, Memory, Events, Scout, Harvest, Arena, Settings

---

## Global Systems (`src/components/CommandPalette.tsx`)

### CommandPalette
- **Purpose**: Global fuzzy command search and execution (Cmd+K / Ctrl+K)
- **Commands**: 10 navigation, 3 actions, 8 feature flag toggles = 21 commands
- **Features**: Keyboard navigation (arrow keys + enter), category grouping, shortcut display, fuzzy search
- **Trigger**: Cmd/Ctrl+K, or header button

### ShortcutsModal
- **Purpose**: Keyboard shortcut reference display
- **Trigger**: `?` key, or header button
- **Sections**: Navigation (6 shortcuts), Actions (4 shortcuts)

### useGlobalKeyboard
- **Purpose**: Global keyboard event handler
- **Features**: Chord navigation (G+D, G+G, etc.), Cmd+K palette, N for new goal, ? for shortcuts
- **Safety**: Ignores keystrokes when focus is in input/textarea/select

---

## Screens

### Dashboard (`src/screens/Dashboard.tsx`)
- 6 metric cards (services, budget, active goals, claims, flags, strategy)
- Budget breakdown with per-model cost table
- Active goals list with progress bars
- Strategy performance with Thompson sampling win rates
- Services grid with status dots (2-column, 16 services)
- Recent events stream (8 most recent)
- Feature flags quick-view

### Goals (`src/screens/Goals.tsx`)
- Goal list with status tabs (all/executing/planning/completed/failed)
- New goal modal with textarea
- Goal detail modal with decomposition DAG, subtask list, status, metadata
- Per-goal progress bar and tag display

### Chat (`src/screens/Chat.tsx`)
- Full-height chat interface (max-width 800px centered)
- Message bubbles with tool call badges and cognitive process indicators
- Lightweight markdown rendering (bold, lists, tables)
- Auto-scroll to latest message
- Shift+Enter for multiline, Enter to send

### Knowledge (`src/screens/Knowledge.tsx`)
- Claims list with confidence bars, entity badges, source labels
- Entity grid with claim counts and alias badges
- Search across claims and entities
- Submit observation modal
- Claim detail modal with full RDF triple display

### Memory (`src/screens/Memory.tsx`)
- Stored memories with category badges (preference, context, pattern, entity, project)
- Episodic entries with type badges (llm_response, tool_call, claim_committed, etc.)
- Search across both tabs
- Confidence bars and relevance scores

### Events (`src/screens/Events.tsx`)
- Real-time event stream with topic-colored dots
- Category filter chips (Goals, Tasks, Claims, System, Inquiry, Cognitive, Knowledge, Prompts, Arena, Scout, Harvest)
- Expandable rows with full JSON payload display
- Pause/resume and refresh controls
- Correlation ID display

### Scout (`src/screens/Scout.tsx`)
- Proposal list with composite score, relevance/feasibility/impact breakdowns
- Status tabs (all/pending review/approved)
- Service status banner (shows feature flag requirement)
- Proposal detail modal with approve/reject actions, diff viewer, affected files

### Harvest (`src/screens/Harvest.tsx`)
- 5 operating mode cards with descriptions
- Status metrics (processed, validated, challenged, current mode)
- Service status banner with feature flag link

### Arena (`src/screens/Arena.tsx`)
- Elo rankings table with win/loss/draw records
- Win rate progress bars
- Arena mechanics explanation cards (cross-examination, defense, judgment, divergence, Elo)

### Settings (`src/screens/Settings.tsx`)
- 11-tab sidebar navigation: General, Feature Flags, Budget, Retrieval, Scout, Harvest, Guardrails, A2A, Observability, Shortcuts, Import/Export
- Unsaved changes warning bar with save/discard
- General: log level, HIL timeout, local models toggle, access mode (strict/balanced/full), system info
- Feature Flags: toggle each flag with description and rollout percentage
- Budget: monthly limit, alert threshold slider with computed alert amount
- Retrieval: FTS/semantic top-k, similarity threshold, fusion weights, RRF k
- Scout: enable toggle, poll interval, max findings/proposals, composite score threshold, budget
- Harvest: enable toggle, poll interval, max claims, consensus count, adversarial threshold, budget
- Guardrails: master switch, content filter, PII detection, hallucination guard, cost guard with threshold
- A2A: enable toggle, agent name/description, auth requirement
- Observability: OTEL enable, exporter selection, OTLP endpoint, service name
- Shortcuts: Full shortcut reference list
- Import/Export: JSON export, JSON import textarea, factory reset with typed "RESET" confirmation

### Setup (`src/screens/Setup.tsx`)
- 4-step onboarding wizard: Welcome → Provider → Models → Ready
- Progress bar across all steps
- Provider selection dropdown (Kilo Code, OpenAI, Anthropic, Google, OpenRouter)
- API key input (password field, stored in .env)
- Model tier assignment (fast, balanced, powerful)
- Feature showcase cards on welcome step
- Completion state stored in localStorage
- Re-triggerable by clearing localStorage

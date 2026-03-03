# Question Engine OS — UI/UX Technical Decisions

## 1. Frontend Framework: React 19 + TypeScript

**Choice**: Keep the existing React 19.2 + TypeScript 5.9 scaffold.

**Reasoning**: React 19 was already initialized in the project. It provides concurrent features, automatic batching, and the broadest ecosystem. TypeScript strict mode catches errors at build time. No reason to switch — the framework is already proven at this complexity level.

## 2. Styling: CSS Custom Properties + Inline Styles

**Choice**: Design token system via CSS custom properties in `design-tokens.css`, component styling via inline style objects.

**Reasoning**:
- CSS custom properties provide a single source of truth for the entire design system (colors, spacing, typography, shadows, radii, z-index layers)
- Inline styles keep component logic and presentation co-located — no class name indirection
- Zero build overhead — no CSS-in-JS runtime, no Tailwind JIT, no PostCSS pipeline
- The system has ~120 tokens covering every visual decision. Every component references tokens, never raw values
- Trade-off: no media queries in inline styles, but this is a desktop operations console — responsive design is not required

**Rejected alternatives**:
- Tailwind CSS: Generic utility aesthetics, adds build complexity, fights against unique visual identity
- CSS Modules: Adds file proliferation for marginal scoping benefit in a controlled codebase
- styled-components: Runtime overhead unnecessary for a control plane UI

## 3. State Management: Zustand

**Choice**: Zustand 5.x with separate stores per domain.

**Reasoning**:
- Question Engine has many independent state domains: system status, goals, knowledge, events, settings, chat, memory, scout
- Zustand allows per-domain stores with no boilerplate (no reducers, no action types, no providers)
- Stores are used outside React (e.g., `useUI.getState()` in event handlers)
- Each store has its own fetch/loading/error pattern for consistent data lifecycle
- ~200 lines covers the entire state layer

**Store architecture**:
| Store | Purpose | Persistence |
|-------|---------|-------------|
| `useUI` | Sidebar, command palette, toasts, modals | Memory only |
| `useSystem` | System status, services, budget | Server-fetched |
| `useGoals` | Goal list, submission | Server-fetched |
| `useKnowledge` | Claims, entities | Server-fetched |
| `useEvents` | Bus event stream | Server-fetched |
| `useSettings` | All config, feature flags | Server + localStorage |
| `useChat` | Chat messages, session | Server + WebSocket |
| `useMemory` | Memory entries, episodic | Server-fetched |
| `useScout` | Scout proposals | Server-fetched |

## 4. Data Layer: Typed REST Client + WebSocket

**Choice**: Hybrid approach.

- **REST**: Typed `fetch` wrapper in `api/client.ts` covering all 94 API endpoints
- **WebSocket**: Native `WebSocket` for real-time events and chat streaming
- **Mock data**: Complete mock data layer mirroring backend Pydantic models, structured so real API integration requires only changing fetch calls

**Reasoning**: The Question Engine exposes 94 REST endpoints, 2 WebSocket endpoints, and 2 SSE streams. A thin typed wrapper over `fetch` is sufficient — no need for axios, react-query, or SWR for a control plane that refreshes on navigation. WebSocket native API is adequate for event streaming.

## 5. Routing: React Router v7

**Choice**: React Router DOM v7 with nested layout routes.

**Reasoning**: Standard, well-maintained, supports the `<Outlet>` pattern for persistent sidebar layout. 10 routes map directly to the 10 navigation items. No code splitting needed — the entire bundle is 101KB gzipped.

## 6. Persistence Strategy

| Data type | Storage | Sync |
|-----------|---------|------|
| Settings (budget, runtime, access) | Server via `/api/settings` | On save |
| Feature flags | Server via `/api/flags` | Immediate toggle |
| Setup completion | `localStorage` | Client-only |
| Display preferences | `localStorage` | Client-only |
| Chat session | Server + WebSocket | Real-time |

**Reasoning**: Settings that affect system behavior are server-authoritative. UI-only preferences (setup wizard completion, sidebar state) use localStorage. No database in the frontend.

## 7. Animation: CSS Keyframes

**Choice**: Pure CSS animations via `@keyframes` defined in `index.css`.

**Reasoning**: 6 animations cover every transition in the app: fade-in, slide-up, slide-down, scale-in, spin, pulse. No JavaScript animation library needed for a control plane. CSS animations are hardware-accelerated and zero-dependency.

## 8. Form & Input Management: Native Controlled Components

**Choice**: Standard React controlled inputs with explicit onChange handlers.

**Reasoning**: Settings screen has ~40 inputs across 11 tabs. Each maps directly to a Zustand store field. No form library needed — the mapping is direct and validation is simple (min/max bounds, required fields). Dirty state tracking is handled by a single `dirty` boolean in the settings store.

## 9. Visual Identity

**Aesthetic direction**: Cognitive operations console.

- **Dark theme**: Deep navy (#06090f → #0a0f1a → #111827) — operators stare at this for hours
- **Accent**: Warm amber (#d97706 → #f59e0b) — represents cognition, neural activity, intelligence. Deliberately not blue (generic SaaS) or purple (generic AI)
- **Typography**: IBM Plex Sans (body) + IBM Plex Mono (data/code) — technical precision without being cold
- **Information density**: Compact (13px base, tight spacing) — this is a power-user tool, not a consumer app
- **Data presentation**: Monospace for all numeric/ID values, confidence bars for every probability, status dots for every service

**Rejected aesthetics**:
- Purple gradients / glass morphism: Generic "AI product" look
- Inter/Roboto: Every SaaS uses these; IBM Plex has more character
- Light theme: Operations consoles are dark — reduced eye strain, better contrast for status indicators

## 10. Component Architecture

**48 components** organized as:
- **Primitives** (15): Button, Toggle, Select, Slider, NumberInput, TextInput, SearchInput, Badge, StatusDot, Card, Stat, Tabs, Modal, Kbd, ProgressBar, ConfidenceBar, Spinner, EmptyState, LoadingState, ErrorState, ToastContainer
- **Layout** (1): Sidebar + header + content shell with persistent navigation
- **Global systems** (3): CommandPalette, ShortcutsModal, ToastContainer
- **Screens** (11): Dashboard, Goals, Chat, Knowledge, Memory, Events, Scout, Harvest, Arena, Settings, Setup

Every component handles: loading, empty, populated, error, disabled, and saving states where applicable.

## 11. Trade-offs Made

| Decision | Trade-off | Rationale |
|----------|-----------|-----------|
| Inline styles over CSS modules | No media queries, no pseudo-selectors | Desktop-only console; interactive states handled via JS |
| Mock data over live API | UI works without backend | Structured identically to API responses; swap is trivial |
| No testing framework | Zero test coverage | Scope is UI build, not test infrastructure; TypeScript strict mode catches type errors |
| Single-file components | Larger files | Fewer files to navigate; co-located logic is easier to audit |
| No i18n | English only | Single-operator tool; i18n adds complexity with no users requesting it |
| No code splitting | Larger initial load | 101KB gzipped total; code splitting adds complexity for negligible gain |

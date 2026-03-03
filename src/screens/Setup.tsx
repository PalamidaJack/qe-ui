// ── Question Engine OS — Setup Wizard / Onboarding ──
import { useState } from 'react';
import { Button, TextInput, Select } from '../components/primitives';

interface SetupState {
  step: number;
  provider: string;
  apiKey: string;
  modelFast: string;
  modelBalanced: string;
  modelPowerful: string;
}

const PROVIDERS = [
  { value: 'kilocode', label: 'Kilo Code (OpenRouter-compatible)' },
  { value: 'openai', label: 'OpenAI' },
  { value: 'anthropic', label: 'Anthropic' },
  { value: 'google', label: 'Google AI' },
  { value: 'openrouter', label: 'OpenRouter' },
];

export default function Setup({ onComplete }: { onComplete: () => void }) {
  const [state, setState] = useState<SetupState>({
    step: 0,
    provider: 'kilocode',
    apiKey: '',
    modelFast: 'openai/google/gemini-2.5-flash',
    modelBalanced: 'openai/anthropic/claude-sonnet-4',
    modelPowerful: 'openai/anthropic/claude-sonnet-4',
  });

  const steps = [
    { title: 'Welcome', subtitle: 'Set up your Question Engine OS' },
    { title: 'Provider', subtitle: 'Configure your LLM provider' },
    { title: 'Models', subtitle: 'Assign models to tiers' },
    { title: 'Ready', subtitle: 'Your engine is configured' },
  ];

  const canProceed = () => {
    if (state.step === 1) return state.apiKey.length > 10;
    if (state.step === 2) return state.modelFast && state.modelBalanced;
    return true;
  };

  return (
    <div style={{
      height: '100vh', width: '100vw', display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'var(--qe-bg-root)',
    }}>
      <div style={{
        width: 520, background: 'var(--qe-bg-raised)', border: '1px solid var(--qe-border-subtle)',
        borderRadius: 'var(--qe-radius-xl)', boxShadow: 'var(--qe-shadow-lg)',
        animation: 'qe-scale-in 300ms ease',
      }}>
        {/* Progress */}
        <div style={{
          display: 'flex', gap: 4, padding: '16px 24px 0',
        }}>
          {steps.map((_, i) => (
            <div key={i} style={{
              flex: 1, height: 3, borderRadius: 2,
              background: i <= state.step ? 'var(--qe-accent)' : 'var(--qe-bg-active)',
              transition: 'background 300ms ease',
            }} />
          ))}
        </div>

        {/* Header */}
        <div style={{ padding: '20px 24px 0' }}>
          <h1 style={{ fontSize: 'var(--qe-text-xl)', fontWeight: 700, margin: 0 }}>{steps[state.step].title}</h1>
          <p style={{ fontSize: 'var(--qe-text-sm)', color: 'var(--qe-text-muted)', margin: '4px 0 0' }}>{steps[state.step].subtitle}</p>
        </div>

        {/* Content */}
        <div style={{ padding: '24px', minHeight: 200 }}>
          {state.step === 0 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <p style={{ fontSize: 'var(--qe-text-sm)', color: 'var(--qe-text-secondary)', margin: 0, lineHeight: 1.65 }}>
                Question Engine OS is a cognitive architecture for autonomous knowledge discovery.
                It decomposes goals into subtasks, executes them with AI agents, and builds a persistent knowledge base.
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10 }}>
                {[
                  { label: 'Multi-Agent Orchestration', desc: 'Parallel inquiry with competitive verification' },
                  { label: 'Belief Ledger', desc: 'Persistent knowledge with confidence tracking' },
                  { label: 'Cognitive Loop', desc: '7-phase inquiry with epistemic reasoning' },
                  { label: 'Budget Control', desc: 'Per-model cost tracking and governance' },
                ].map((f) => (
                  <div key={f.label} style={{ padding: '10px', background: 'var(--qe-bg-overlay)', borderRadius: 'var(--qe-radius-md)' }}>
                    <div style={{ fontSize: 'var(--qe-text-sm)', fontWeight: 600, marginBottom: 3 }}>{f.label}</div>
                    <div style={{ fontSize: 'var(--qe-text-xs)', color: 'var(--qe-text-muted)' }}>{f.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {state.step === 1 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <Select
                label="LLM Provider"
                value={state.provider}
                onChange={(v) => setState({ ...state, provider: v })}
                options={PROVIDERS}
              />
              <TextInput
                label="API Key"
                type="password"
                value={state.apiKey}
                onChange={(e) => setState({ ...state, apiKey: e.target.value })}
                placeholder="sk-... or your provider key"
                hint="Your key is stored in .env and never exposed in config files"
              />
            </div>
          )}

          {state.step === 2 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <TextInput
                label="Fast Model"
                value={state.modelFast}
                onChange={(e) => setState({ ...state, modelFast: e.target.value })}
                hint="Used for quick operations, question generation"
              />
              <TextInput
                label="Balanced Model"
                value={state.modelBalanced}
                onChange={(e) => setState({ ...state, modelBalanced: e.target.value })}
                hint="Default for research, analysis, synthesis"
              />
              <TextInput
                label="Powerful Model"
                value={state.modelPowerful}
                onChange={(e) => setState({ ...state, modelPowerful: e.target.value })}
                hint="Used for complex reasoning, final synthesis"
              />
            </div>
          )}

          {state.step === 3 && (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, padding: '16px 0' }}>
              <div style={{
                width: 56, height: 56, borderRadius: '50%', background: 'var(--qe-success-bg)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 24, color: 'var(--qe-success)',
              }}>
                {'\u2713'}
              </div>
              <p style={{ fontSize: 'var(--qe-text-md)', fontWeight: 600, textAlign: 'center', margin: 0 }}>
                Question Engine OS is ready
              </p>
              <p style={{ fontSize: 'var(--qe-text-sm)', color: 'var(--qe-text-muted)', textAlign: 'center', margin: 0 }}>
                Submit your first goal or open the chat to start exploring.
              </p>
            </div>
          )}
        </div>

        {/* Actions */}
        <div style={{
          display: 'flex', justifyContent: 'space-between', padding: '0 24px 20px',
        }}>
          {state.step > 0 && state.step < 3 ? (
            <Button variant="ghost" onClick={() => setState({ ...state, step: state.step - 1 })}>Back</Button>
          ) : <div />}
          {state.step < 3 ? (
            <Button variant="primary" onClick={() => setState({ ...state, step: state.step + 1 })} disabled={!canProceed()}>
              {state.step === 0 ? 'Get Started' : 'Continue'}
            </Button>
          ) : (
            <Button variant="primary" onClick={onComplete}>Launch Dashboard</Button>
          )}
        </div>
      </div>
    </div>
  );
}

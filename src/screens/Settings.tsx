// ── Question Engine OS — Settings Screen (Comprehensive) ──
import { useEffect, useState } from 'react';
import { useSettings, useUI } from '../store';
import {
  Card, Button, Toggle, Select, Slider, NumberInput, TextInput,
  Badge, LoadingState, Modal, Kbd,
} from '../components/primitives';

type SettingsTab = 'general' | 'flags' | 'budget' | 'retrieval' | 'scout' | 'harvest' | 'guardrails' | 'a2a' | 'otel' | 'shortcuts' | 'export';

export default function Settings() {
  const { settings, flags, loading, saving, dirty, fetch, fetchFlags, update, save, toggleFlag, reset } = useSettings();
  const { addToast } = useUI();
  const [activeTab, setActiveTab] = useState<SettingsTab>('general');
  const [resetConfirm, setResetConfirm] = useState(false);
  const [resetInput, setResetInput] = useState('');
  const [exportData, setExportData] = useState<string | null>(null);

  useEffect(() => { fetch(); fetchFlags(); }, []);

  if (loading && !settings) return <LoadingState message="Loading settings..." />;
  if (!settings) return null;

  const handleSave = async () => {
    await save();
    addToast({ type: 'success', message: 'Settings saved' });
  };

  const handleReset = () => {
    if (resetInput !== 'RESET') return;
    reset();
    setResetConfirm(false);
    setResetInput('');
    addToast({ type: 'warning', message: 'Settings reset to defaults' });
  };

  const handleExport = () => {
    const data = JSON.stringify({ settings, flags, exported_at: new Date().toISOString() }, null, 2);
    setExportData(data);
  };

  const handleImport = (text: string) => {
    try {
      const parsed = JSON.parse(text);
      if (parsed.settings) update(parsed.settings);
      addToast({ type: 'success', message: 'Settings imported' });
    } catch {
      addToast({ type: 'error', message: 'Invalid JSON' });
    }
  };

  const TABS: { id: SettingsTab; label: string }[] = [
    { id: 'general', label: 'General' },
    { id: 'flags', label: 'Feature Flags' },
    { id: 'budget', label: 'Budget' },
    { id: 'retrieval', label: 'Retrieval' },
    { id: 'scout', label: 'Scout' },
    { id: 'harvest', label: 'Harvest' },
    { id: 'guardrails', label: 'Guardrails' },
    { id: 'a2a', label: 'A2A Protocol' },
    { id: 'otel', label: 'Observability' },
    { id: 'shortcuts', label: 'Shortcuts' },
    { id: 'export', label: 'Import / Export' },
  ];

  return (
    <div style={{ display: 'flex', gap: 20, maxWidth: 'var(--qe-content-max)' }}>
      {/* Sidebar Nav */}
      <div style={{ width: 180, flexShrink: 0, position: 'sticky', top: 0 }}>
        <h1 style={{ fontSize: 'var(--qe-text-xl)', fontWeight: 700, margin: '0 0 16px' }}>Settings</h1>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {TABS.map((tab) => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{
              padding: '7px 12px', borderRadius: 'var(--qe-radius-md)', textAlign: 'left',
              fontSize: 'var(--qe-text-sm)', cursor: 'pointer', border: 'none',
              background: activeTab === tab.id ? 'var(--qe-accent-bg)' : 'transparent',
              color: activeTab === tab.id ? 'var(--qe-accent-light)' : 'var(--qe-text-secondary)',
              fontWeight: activeTab === tab.id ? 600 : 400, transition: 'all 100ms',
            }}>
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 16 }}>
        {/* Save Bar */}
        {dirty && (
          <div style={{
            display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 16px',
            background: 'var(--qe-warning-bg)', border: '1px solid var(--qe-warning-dim)',
            borderRadius: 'var(--qe-radius-md)',
          }}>
            <span style={{ fontSize: 'var(--qe-text-sm)', color: 'var(--qe-warning)' }}>You have unsaved changes</span>
            <div style={{ display: 'flex', gap: 8 }}>
              <Button variant="ghost" size="sm" onClick={reset}>Discard</Button>
              <Button variant="primary" size="sm" loading={saving} onClick={handleSave}>Save Changes</Button>
            </div>
          </div>
        )}

        {/* ── General ── */}
        {activeTab === 'general' && (
          <SettingsSection title="General / Runtime">
            <SettingsGroup label="Runtime Configuration">
              <Select
                label="Log Level"
                value={settings.runtime.log_level}
                onChange={(v) => update({ runtime: { ...settings.runtime, log_level: v } })}
                options={['DEBUG', 'INFO', 'WARNING', 'ERROR'].map((v) => ({ value: v, label: v }))}
              />
              <NumberInput
                label="HIL Timeout"
                value={settings.runtime.hil_timeout_seconds}
                onChange={(v) => update({ runtime: { ...settings.runtime, hil_timeout_seconds: v } })}
                min={60} max={86400} step={60} unit="seconds"
              />
              <Toggle
                label="Prefer Local Models"
                description="Prioritize local models when available"
                checked={settings.runtime.prefer_local_models}
                onChange={(v) => update({ runtime: { ...settings.runtime, prefer_local_models: v } })}
              />
            </SettingsGroup>

            <SettingsGroup label="Agent Access Control">
              <Select
                label="Access Mode"
                value={settings.agent_access.mode}
                onChange={(v) => update({ agent_access: { mode: v as 'strict' | 'balanced' | 'full' } })}
                options={[
                  { value: 'strict', label: 'Strict — Web-only tools' },
                  { value: 'balanced', label: 'Balanced — Filesystem constrained to workspace' },
                  { value: 'full', label: 'Full — Full local FS + code execution' },
                ]}
              />
              <div style={{ fontSize: 'var(--qe-text-xs)', color: 'var(--qe-text-muted)', padding: '4px 0', lineHeight: 1.5 }}>
                {settings.agent_access.mode === 'strict' && 'Agents can only use web search and browser tools.'}
                {settings.agent_access.mode === 'balanced' && 'Agents can read/write files within the workspace directory.'}
                {settings.agent_access.mode === 'full' && 'Agents have full filesystem access and can execute code. Use with caution.'}
              </div>
            </SettingsGroup>

            <SettingsGroup label="System Information">
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12 }}>
                <InfoRow label="Version" value="1.0.0" />
                <InfoRow label="Python" value="3.14" />
                <InfoRow label="Framework" value="FastAPI" />
                <InfoRow label="Database" value="SQLite (aiosqlite)" />
                <InfoRow label="Bus" value="Memory" />
                <InfoRow label="LLM Provider" value="LiteLLM" />
              </div>
            </SettingsGroup>
          </SettingsSection>
        )}

        {/* ── Feature Flags ── */}
        {activeTab === 'flags' && (
          <SettingsSection title="Feature Flags">
            <div style={{ fontSize: 'var(--qe-text-sm)', color: 'var(--qe-text-muted)', marginBottom: 8 }}>
              Toggle system capabilities at runtime. Changes take effect immediately.
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {flags.map((flag) => (
                <Card key={flag.name}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div style={{ flex: 1, marginRight: 16 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                        <span style={{ fontFamily: 'var(--qe-font-mono)', fontSize: 'var(--qe-text-sm)', fontWeight: 600 }}>
                          {flag.name}
                        </span>
                        {flag.rollout_pct > 0 && flag.rollout_pct < 100 && (
                          <Badge variant="info" size="xs">{flag.rollout_pct}% rollout</Badge>
                        )}
                      </div>
                      <p style={{ fontSize: 'var(--qe-text-xs)', color: 'var(--qe-text-muted)', margin: 0, lineHeight: 1.5 }}>
                        {flag.description}
                      </p>
                    </div>
                    <Toggle checked={flag.enabled} onChange={() => toggleFlag(flag.name)} />
                  </div>
                </Card>
              ))}
            </div>
          </SettingsSection>
        )}

        {/* ── Budget ── */}
        {activeTab === 'budget' && (
          <SettingsSection title="Budget & Cost Control">
            <SettingsGroup label="Monthly Budget">
              <NumberInput
                label="Monthly Limit"
                value={settings.budget.monthly_limit_usd}
                onChange={(v) => update({ budget: { ...settings.budget, monthly_limit_usd: v } })}
                min={1} max={1000} step={1} unit="USD"
              />
              <Slider
                label="Alert Threshold"
                value={settings.budget.alert_at_pct * 100}
                onChange={(v) => update({ budget: { ...settings.budget, alert_at_pct: v / 100 } })}
                min={10} max={100} step={5} unit="%"
              />
              <div style={{ fontSize: 'var(--qe-text-xs)', color: 'var(--qe-text-muted)', lineHeight: 1.5 }}>
                An alert will be triggered when spending reaches {(settings.budget.alert_at_pct * 100).toFixed(0)}% of the monthly limit (${(settings.budget.monthly_limit_usd * settings.budget.alert_at_pct).toFixed(2)} USD).
              </div>
            </SettingsGroup>
          </SettingsSection>
        )}

        {/* ── Retrieval ── */}
        {activeTab === 'retrieval' && (
          <SettingsSection title="Retrieval & Search">
            <SettingsGroup label="Hybrid Search Parameters">
              <NumberInput label="FTS Top K" value={settings.retrieval.fts_top_k} onChange={(v) => update({ retrieval: { ...settings.retrieval, fts_top_k: v } })} min={1} max={100} unit="results" />
              <NumberInput label="Semantic Top K" value={settings.retrieval.semantic_top_k} onChange={(v) => update({ retrieval: { ...settings.retrieval, semantic_top_k: v } })} min={1} max={100} unit="results" />
              <Slider label="Semantic Min Similarity" value={settings.retrieval.semantic_min_similarity} onChange={(v) => update({ retrieval: { ...settings.retrieval, semantic_min_similarity: v } })} min={0} max={1} step={0.05} />
            </SettingsGroup>
            <SettingsGroup label="Fusion Weights">
              <Slider label="FTS Weight" value={settings.retrieval.fts_weight} onChange={(v) => update({ retrieval: { ...settings.retrieval, fts_weight: v } })} min={0} max={1} step={0.1} />
              <Slider label="Semantic Weight" value={settings.retrieval.semantic_weight} onChange={(v) => update({ retrieval: { ...settings.retrieval, semantic_weight: v } })} min={0} max={1} step={0.1} />
              <NumberInput label="RRF K" value={settings.retrieval.rrf_k} onChange={(v) => update({ retrieval: { ...settings.retrieval, rrf_k: v } })} min={1} max={200} />
            </SettingsGroup>
          </SettingsSection>
        )}

        {/* ── Scout ── */}
        {activeTab === 'scout' && (
          <SettingsSection title="Innovation Scout">
            <SettingsGroup label="Service Configuration">
              <Toggle label="Enabled" description="Enable the Innovation Scout background service" checked={settings.scout.enabled} onChange={(v) => update({ scout: { ...settings.scout, enabled: v } })} />
              <NumberInput label="Poll Interval" value={settings.scout.poll_interval_seconds} onChange={(v) => update({ scout: { ...settings.scout, poll_interval_seconds: v } })} min={300} max={86400} step={300} unit="seconds" />
              <NumberInput label="Max Findings per Cycle" value={settings.scout.max_findings_per_cycle} onChange={(v) => update({ scout: { ...settings.scout, max_findings_per_cycle: v } })} min={1} max={100} />
              <NumberInput label="Max Proposals per Cycle" value={settings.scout.max_proposals_per_cycle} onChange={(v) => update({ scout: { ...settings.scout, max_proposals_per_cycle: v } })} min={1} max={20} />
              <Slider label="Min Composite Score" value={settings.scout.min_composite_score} onChange={(v) => update({ scout: { ...settings.scout, min_composite_score: v } })} min={0} max={1} step={0.05} />
              <NumberInput label="Budget per Cycle" value={settings.scout.budget_limit_per_cycle_usd} onChange={(v) => update({ scout: { ...settings.scout, budget_limit_per_cycle_usd: v } })} min={0} max={50} step={0.5} unit="USD" />
            </SettingsGroup>
          </SettingsSection>
        )}

        {/* ── Harvest ── */}
        {activeTab === 'harvest' && (
          <SettingsSection title="Harvest Service">
            <SettingsGroup label="Service Configuration">
              <Toggle label="Enabled" description="Enable the Harvest autonomous verification service" checked={settings.harvest.enabled} onChange={(v) => update({ harvest: { ...settings.harvest, enabled: v } })} />
              <NumberInput label="Poll Interval" value={settings.harvest.poll_interval_seconds} onChange={(v) => update({ harvest: { ...settings.harvest, poll_interval_seconds: v } })} min={300} max={86400} step={300} unit="seconds" />
              <NumberInput label="Max Claims per Cycle" value={settings.harvest.max_claims_per_cycle} onChange={(v) => update({ harvest: { ...settings.harvest, max_claims_per_cycle: v } })} min={1} max={50} />
              <NumberInput label="Consensus Model Count" value={settings.harvest.consensus_model_count} onChange={(v) => update({ harvest: { ...settings.harvest, consensus_model_count: v } })} min={2} max={20} />
              <Slider label="Adversarial Confidence Threshold" value={settings.harvest.adversarial_confidence_threshold} onChange={(v) => update({ harvest: { ...settings.harvest, adversarial_confidence_threshold: v } })} min={0.5} max={1} step={0.05} />
              <NumberInput label="Budget per Cycle" value={settings.harvest.budget_limit_per_cycle_usd} onChange={(v) => update({ harvest: { ...settings.harvest, budget_limit_per_cycle_usd: v } })} min={0} max={50} step={0.5} unit="USD (0 = unlimited)" />
            </SettingsGroup>
          </SettingsSection>
        )}

        {/* ── Guardrails ── */}
        {activeTab === 'guardrails' && (
          <SettingsSection title="Guardrails & Safety">
            <SettingsGroup label="Safety Filters">
              <Toggle label="Guardrails Enabled" description="Master switch for all safety guardrails" checked={settings.guardrails.enabled} onChange={(v) => update({ guardrails: { ...settings.guardrails, enabled: v } })} />
              <Toggle label="Content Filter" description="Filter harmful or inappropriate content" checked={settings.guardrails.content_filter_enabled} onChange={(v) => update({ guardrails: { ...settings.guardrails, content_filter_enabled: v } })} disabled={!settings.guardrails.enabled} />
              <Toggle label="PII Detection" description="Detect and flag personally identifiable information" checked={settings.guardrails.pii_detection_enabled} onChange={(v) => update({ guardrails: { ...settings.guardrails, pii_detection_enabled: v } })} disabled={!settings.guardrails.enabled} />
              <Toggle label="Hallucination Guard" description="Check outputs for factual grounding" checked={settings.guardrails.hallucination_guard_enabled} onChange={(v) => update({ guardrails: { ...settings.guardrails, hallucination_guard_enabled: v } })} disabled={!settings.guardrails.enabled} />
            </SettingsGroup>
            <SettingsGroup label="Cost Guard">
              <Toggle label="Cost Guard" description="Block operations exceeding cost threshold" checked={settings.guardrails.cost_guard_enabled} onChange={(v) => update({ guardrails: { ...settings.guardrails, cost_guard_enabled: v } })} disabled={!settings.guardrails.enabled} />
              <NumberInput label="Threshold" value={settings.guardrails.cost_guard_threshold_usd} onChange={(v) => update({ guardrails: { ...settings.guardrails, cost_guard_threshold_usd: v } })} min={0.1} max={100} step={0.1} unit="USD per call" disabled={!settings.guardrails.cost_guard_enabled || !settings.guardrails.enabled} />
            </SettingsGroup>
          </SettingsSection>
        )}

        {/* ── A2A ── */}
        {activeTab === 'a2a' && (
          <SettingsSection title="Agent-to-Agent Protocol">
            <SettingsGroup label="A2A Configuration">
              <Toggle label="A2A Enabled" description="Enable the Agent-to-Agent interoperability protocol" checked={settings.a2a.enabled} onChange={(v) => update({ a2a: { ...settings.a2a, enabled: v } })} />
              <TextInput label="Agent Name" value={settings.a2a.agent_name} onChange={(e) => update({ a2a: { ...settings.a2a, agent_name: e.target.value } })} disabled={!settings.a2a.enabled} />
              <TextInput label="Agent Description" value={settings.a2a.agent_description} onChange={(e) => update({ a2a: { ...settings.a2a, agent_description: e.target.value } })} disabled={!settings.a2a.enabled} />
              <Toggle label="Require Authentication" description="Require auth tokens for inbound A2A requests" checked={settings.a2a.require_auth} onChange={(v) => update({ a2a: { ...settings.a2a, require_auth: v } })} disabled={!settings.a2a.enabled} />
            </SettingsGroup>
          </SettingsSection>
        )}

        {/* ── OTEL ── */}
        {activeTab === 'otel' && (
          <SettingsSection title="Observability (OpenTelemetry)">
            <SettingsGroup label="OTEL Configuration">
              <Toggle label="OTEL Enabled" description="Enable OpenTelemetry instrumentation" checked={settings.otel.enabled} onChange={(v) => update({ otel: { ...settings.otel, enabled: v } })} />
              <Select label="Exporter" value={settings.otel.exporter} onChange={(v) => update({ otel: { ...settings.otel, exporter: v } })} options={[{ value: 'console', label: 'Console' }, { value: 'otlp', label: 'OTLP' }]} disabled={!settings.otel.enabled} />
              {settings.otel.exporter === 'otlp' && (
                <TextInput label="OTLP Endpoint" value={settings.otel.otlp_endpoint} onChange={(e) => update({ otel: { ...settings.otel, otlp_endpoint: e.target.value } })} placeholder="https://otel-collector:4317" disabled={!settings.otel.enabled} />
              )}
              <TextInput label="Service Name" value={settings.otel.service_name} onChange={(e) => update({ otel: { ...settings.otel, service_name: e.target.value } })} disabled={!settings.otel.enabled} />
            </SettingsGroup>
          </SettingsSection>
        )}

        {/* ── Shortcuts ── */}
        {activeTab === 'shortcuts' && (
          <SettingsSection title="Keyboard Shortcuts">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {[
                { keys: `${navigator.platform.includes('Mac') ? '\u2318' : 'Ctrl'}+K`, desc: 'Open command palette' },
                { keys: 'G D', desc: 'Go to Dashboard' },
                { keys: 'G G', desc: 'Go to Goals' },
                { keys: 'G C', desc: 'Go to Chat' },
                { keys: 'G K', desc: 'Go to Knowledge' },
                { keys: 'G E', desc: 'Go to Events' },
                { keys: 'G S', desc: 'Go to Settings' },
                { keys: 'N', desc: 'New goal' },
                { keys: '?', desc: 'Show shortcuts overlay' },
                { keys: 'Esc', desc: 'Close modal / command palette' },
              ].map((s) => (
                <div key={s.keys} style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  padding: '8px 12px', background: 'var(--qe-bg-raised)', borderRadius: 'var(--qe-radius-md)',
                }}>
                  <span style={{ fontSize: 'var(--qe-text-sm)', color: 'var(--qe-text-secondary)' }}>{s.desc}</span>
                  <Kbd>{s.keys}</Kbd>
                </div>
              ))}
            </div>
          </SettingsSection>
        )}

        {/* ── Import / Export / Reset ── */}
        {activeTab === 'export' && (
          <SettingsSection title="Import / Export / Reset">
            <SettingsGroup label="Export">
              <p style={{ fontSize: 'var(--qe-text-sm)', color: 'var(--qe-text-muted)', margin: '0 0 8px' }}>
                Export all settings and feature flag states as JSON.
              </p>
              <Button variant="secondary" onClick={handleExport}>Export Settings</Button>
              {exportData && (
                <pre style={{
                  fontFamily: 'var(--qe-font-mono)', fontSize: 'var(--qe-text-xs)',
                  background: 'var(--qe-bg-base)', padding: '12px', borderRadius: 'var(--qe-radius-md)',
                  overflow: 'auto', maxHeight: 200, marginTop: 8,
                }}>
                  {exportData}
                </pre>
              )}
            </SettingsGroup>

            <SettingsGroup label="Import">
              <p style={{ fontSize: 'var(--qe-text-sm)', color: 'var(--qe-text-muted)', margin: '0 0 8px' }}>
                Paste a previously exported JSON to import settings.
              </p>
              <ImportField onImport={handleImport} />
            </SettingsGroup>

            <SettingsGroup label="Factory Reset">
              <p style={{ fontSize: 'var(--qe-text-sm)', color: 'var(--qe-text-muted)', margin: '0 0 8px' }}>
                Reset all settings to their default values. This cannot be undone.
              </p>
              <Button variant="danger" onClick={() => setResetConfirm(true)}>Factory Reset</Button>
            </SettingsGroup>
          </SettingsSection>
        )}

        {/* Reset Confirmation */}
        <Modal open={resetConfirm} onClose={() => { setResetConfirm(false); setResetInput(''); }} title="Factory Reset"
          actions={<>
            <Button variant="ghost" onClick={() => { setResetConfirm(false); setResetInput(''); }}>Cancel</Button>
            <Button variant="danger" onClick={handleReset} disabled={resetInput !== 'RESET'}>Reset Everything</Button>
          </>}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <p style={{ fontSize: 'var(--qe-text-sm)', color: 'var(--qe-text-secondary)', margin: 0 }}>
              This will reset all settings to their default values. Feature flags will be disabled. This action cannot be undone.
            </p>
            <TextInput
              label='Type "RESET" to confirm'
              value={resetInput}
              onChange={(e) => setResetInput(e.target.value)}
              placeholder="RESET"
              style={{ fontFamily: 'var(--qe-font-mono)' }}
            />
          </div>
        </Modal>
      </div>
    </div>
  );
}

// ── Helpers ──

function SettingsSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <h2 style={{ fontSize: 'var(--qe-text-lg)', fontWeight: 700, margin: 0, paddingBottom: 8, borderBottom: '1px solid var(--qe-border-subtle)' }}>{title}</h2>
      {children}
    </div>
  );
}

function SettingsGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <Card>
      <div style={{ fontSize: 'var(--qe-text-xs)', color: 'var(--qe-text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 600, marginBottom: 14 }}>
        {label}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {children}
      </div>
    </Card>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--qe-text-sm)' }}>
      <span style={{ color: 'var(--qe-text-muted)' }}>{label}</span>
      <span style={{ fontFamily: 'var(--qe-font-mono)', color: 'var(--qe-text-primary)' }}>{value}</span>
    </div>
  );
}

function ImportField({ onImport }: { onImport: (text: string) => void }) {
  const [text, setText] = useState('');
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <textarea
        value={text} onChange={(e) => setText(e.target.value)}
        placeholder="Paste exported JSON here..."
        rows={4}
        style={{
          width: '100%', padding: '10px 12px', background: 'var(--qe-bg-input)',
          border: '1px solid var(--qe-border-default)', borderRadius: 'var(--qe-radius-md)',
          color: 'var(--qe-text-primary)', fontFamily: 'var(--qe-font-mono)', fontSize: 'var(--qe-text-xs)',
          resize: 'vertical', outline: 'none',
        }}
      />
      <Button variant="secondary" size="sm" onClick={() => { onImport(text); setText(''); }} disabled={!text.trim()}>
        Import
      </Button>
    </div>
  );
}

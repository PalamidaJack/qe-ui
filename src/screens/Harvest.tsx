// ── Question Engine OS — Harvest Service Screen ──
import { useState } from 'react';
import { Card, Badge, Stat, EmptyState } from '../components/primitives';
import type { HarvestMode } from '../types';
import { mockHarvestStatus } from '../mock/data';

const MODES: { id: HarvestMode; label: string; description: string; icon: string }[] = [
  { id: 'premium_sprint', label: 'Premium Sprint', description: 'Use temporarily-free powerful models on hard questions', icon: '\u26A1' },
  { id: 'model_profile', label: 'Model Profile', description: 'Profile untested free models with standardized prompts', icon: '\u25A3' },
  { id: 'consensus_validate', label: 'Consensus Validate', description: 'Multi-model validation of low-confidence claims', icon: '\u2713' },
  { id: 'adversarial_challenge', label: 'Adversarial Challenge', description: 'Red-team high-confidence claims for robustness', icon: '\u2694' },
  { id: 'knowledge_gap', label: 'Knowledge Gap', description: 'Research registered unknowns and fill gaps', icon: '\u25C7' },
];

export default function Harvest() {
  const [status] = useState(mockHarvestStatus);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 'var(--qe-content-max)' }}>
      <div>
        <h1 style={{ fontSize: 'var(--qe-text-xl)', fontWeight: 700, margin: 0 }}>Harvest Service</h1>
        <p style={{ fontSize: 'var(--qe-text-sm)', color: 'var(--qe-text-muted)', margin: '2px 0 0' }}>
          Autonomous consensus verification and knowledge improvement
        </p>
      </div>

      {/* Status */}
      <Card style={{ background: 'var(--qe-bg-overlay)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: status.running ? 'var(--qe-running)' : 'var(--qe-text-muted)' }} />
            <span style={{ fontSize: 'var(--qe-text-sm)', color: 'var(--qe-text-secondary)' }}>Harvest Service</span>
            <Badge variant={status.running ? 'success' : 'default'}>{status.running ? 'Running' : 'Disabled'}</Badge>
          </div>
          <span style={{ fontSize: 'var(--qe-text-xs)', color: 'var(--qe-text-muted)' }}>
            Enable via feature flag: <span className="mono">harvest_service</span>
          </span>
        </div>
      </Card>

      {/* Metrics */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 12 }}>
        <Card><Stat label="Claims Processed" value={status.claims_processed} /></Card>
        <Card><Stat label="Claims Validated" value={status.claims_validated} variant="success" /></Card>
        <Card><Stat label="Claims Challenged" value={status.claims_challenged} variant="warning" /></Card>
        <Card><Stat label="Current Mode" value={status.current_mode || 'None'} variant="accent" /></Card>
      </div>

      {/* Operating Modes */}
      <div>
        <h2 style={{ fontSize: 'var(--qe-text-md)', fontWeight: 600, margin: '0 0 12px' }}>Operating Modes</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 10 }}>
          {MODES.map((mode) => (
            <Card key={mode.id}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontSize: 18 }}>{mode.icon}</span>
                  <span style={{ fontSize: 'var(--qe-text-sm)', fontWeight: 600 }}>{mode.label}</span>
                </div>
                <p style={{ fontSize: 'var(--qe-text-xs)', color: 'var(--qe-text-muted)', margin: 0, lineHeight: 1.5 }}>
                  {mode.description}
                </p>
                <Badge variant={status.current_mode === mode.id ? 'accent' : 'default'} size="xs">
                  {status.current_mode === mode.id ? 'Active' : 'Inactive'}
                </Badge>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <Card title="Recent Activity">
        <EmptyState icon={'\u2740'} title="No harvest activity yet" description="Enable the harvest_service feature flag to start autonomous knowledge improvement" />
      </Card>
    </div>
  );
}

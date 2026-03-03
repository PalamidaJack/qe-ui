// ── Question Engine OS — Innovation Scout Screen ──
import { useEffect, useState } from 'react';
import { useScout, useUI } from '../store';
import { Card, Badge, Button, Tabs, ConfidenceBar, LoadingState, EmptyState, Modal } from '../components/primitives';
import type { ScoutProposal } from '../types';

export default function Scout() {
  const { proposals, loading, fetch } = useScout();
  const { addToast } = useUI();
  const [activeTab, setActiveTab] = useState('all');
  const [selected, setSelected] = useState<ScoutProposal | null>(null);

  useEffect(() => { fetch(); }, []);

  const filtered = activeTab === 'all'
    ? proposals
    : proposals.filter((p) => p.status === activeTab);

  if (loading && proposals.length === 0) return <LoadingState message="Loading scout proposals..." />;

  const statusVariant = (s: string) => {
    const map: Record<string, 'success' | 'error' | 'warning' | 'accent' | 'info' | 'default'> = {
      approved: 'success', applied: 'success', rejected: 'error', test_failed: 'error',
      pending_review: 'warning', testing: 'info', draft: 'default', test_passed: 'accent',
    };
    return map[s] || 'default';
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 'var(--qe-content-max)' }}>
      <div>
        <h1 style={{ fontSize: 'var(--qe-text-xl)', fontWeight: 700, margin: 0 }}>Innovation Scout</h1>
        <p style={{ fontSize: 'var(--qe-text-sm)', color: 'var(--qe-text-muted)', margin: '2px 0 0' }}>
          Autonomous discovery and improvement proposals
        </p>
      </div>

      {/* Status Banner */}
      <Card style={{ background: 'var(--qe-bg-overlay)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--qe-text-muted)' }} />
            <span style={{ fontSize: 'var(--qe-text-sm)', color: 'var(--qe-text-secondary)' }}>Scout Service</span>
            <Badge variant="default">Disabled</Badge>
          </div>
          <span style={{ fontSize: 'var(--qe-text-xs)', color: 'var(--qe-text-muted)' }}>
            Enable via feature flag: <span className="mono">innovation_scout</span>
          </span>
        </div>
      </Card>

      <Tabs
        active={activeTab} onChange={setActiveTab}
        tabs={[
          { id: 'all', label: 'All', count: proposals.length },
          { id: 'pending_review', label: 'Pending Review', count: proposals.filter((p) => p.status === 'pending_review').length },
          { id: 'approved', label: 'Approved', count: proposals.filter((p) => p.status === 'approved').length },
        ]}
      />

      {filtered.length === 0 ? (
        <EmptyState icon={'\u2605'} title="No proposals" description="Enable the innovation_scout flag to start discovering improvements" />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {filtered.map((p) => (
            <button key={p.proposal_id} onClick={() => setSelected(p)} style={{
              display: 'flex', flexDirection: 'column', gap: 8, padding: '14px 16px',
              background: 'var(--qe-bg-raised)', border: '1px solid var(--qe-border-subtle)',
              borderRadius: 'var(--qe-radius-lg)', cursor: 'pointer', textAlign: 'left', color: 'inherit',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                    <Badge variant={statusVariant(p.status)} size="xs">{p.status.replace('_', ' ')}</Badge>
                    <Badge variant="default" size="xs">{p.idea.category}</Badge>
                  </div>
                  <span style={{ fontSize: 'var(--qe-text-md)', fontWeight: 600 }}>{p.idea.title}</span>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 'var(--qe-text-xl)', fontWeight: 700, fontFamily: 'var(--qe-font-mono)', color: 'var(--qe-accent-light)' }}>
                    {(p.idea.composite_score * 100).toFixed(0)}
                  </div>
                  <div style={{ fontSize: 'var(--qe-text-xs)', color: 'var(--qe-text-muted)' }}>score</div>
                </div>
              </div>
              <p style={{ fontSize: 'var(--qe-text-sm)', color: 'var(--qe-text-secondary)', margin: 0, lineHeight: 1.5 }}>
                {p.idea.description}
              </p>
              <div style={{ display: 'flex', gap: 16 }}>
                <ScoreBar label="Relevance" value={p.idea.relevance_score} />
                <ScoreBar label="Feasibility" value={p.idea.feasibility_score} />
                <ScoreBar label="Impact" value={p.idea.impact_score} />
              </div>
              {p.test_result && (
                <div style={{ display: 'flex', gap: 8, alignItems: 'center', fontSize: 'var(--qe-text-xs)' }}>
                  <Badge variant={p.test_result.passed ? 'success' : 'error'} size="xs">
                    Tests: {p.test_result.passed_tests}/{p.test_result.total_tests}
                  </Badge>
                </div>
              )}
            </button>
          ))}
        </div>
      )}

      {/* Proposal Detail */}
      <Modal open={!!selected} onClose={() => setSelected(null)} title={selected?.idea.title || ''} width={700}
        actions={selected?.status === 'pending_review' ? (
          <>
            <Button variant="danger" onClick={() => { addToast({ type: 'info', message: 'Proposal rejected' }); setSelected(null); }}>Reject</Button>
            <Button variant="primary" onClick={() => { addToast({ type: 'success', message: 'Proposal approved' }); setSelected(null); }}>Approve</Button>
          </>
        ) : undefined}
      >
        {selected && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ display: 'flex', gap: 8 }}>
              <Badge variant={statusVariant(selected.status)}>{selected.status.replace('_', ' ')}</Badge>
              <Badge variant="default">{selected.idea.category}</Badge>
            </div>
            <p style={{ fontSize: 'var(--qe-text-sm)', color: 'var(--qe-text-secondary)', margin: 0, lineHeight: 1.6 }}>{selected.idea.description}</p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
              <ScoreBar label="Relevance" value={selected.idea.relevance_score} />
              <ScoreBar label="Feasibility" value={selected.idea.feasibility_score} />
              <ScoreBar label="Impact" value={selected.idea.impact_score} />
            </div>

            {selected.impact_assessment && (
              <div>
                <div style={{ fontSize: 'var(--qe-text-xs)', color: 'var(--qe-text-muted)', fontWeight: 600, marginBottom: 4 }}>Impact Assessment</div>
                <p style={{ fontSize: 'var(--qe-text-sm)', margin: 0, color: 'var(--qe-text-secondary)' }}>{selected.impact_assessment}</p>
              </div>
            )}

            {selected.risk_assessment && (
              <div>
                <div style={{ fontSize: 'var(--qe-text-xs)', color: 'var(--qe-text-muted)', fontWeight: 600, marginBottom: 4 }}>Risk Assessment</div>
                <p style={{ fontSize: 'var(--qe-text-sm)', margin: 0, color: 'var(--qe-text-secondary)' }}>{selected.risk_assessment}</p>
              </div>
            )}

            {selected.idea.affected_files.length > 0 && (
              <div>
                <div style={{ fontSize: 'var(--qe-text-xs)', color: 'var(--qe-text-muted)', fontWeight: 600, marginBottom: 4 }}>Affected Files</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  {selected.idea.affected_files.map((f) => (
                    <span key={f} style={{ fontFamily: 'var(--qe-font-mono)', fontSize: 'var(--qe-text-xs)', color: 'var(--qe-info)' }}>{f}</span>
                  ))}
                </div>
              </div>
            )}

            {selected.changes.length > 0 && (
              <div>
                <div style={{ fontSize: 'var(--qe-text-xs)', color: 'var(--qe-text-muted)', fontWeight: 600, marginBottom: 4 }}>Changes</div>
                {selected.changes.map((c, i) => (
                  <div key={i} style={{ marginBottom: 8 }}>
                    <div style={{ fontSize: 'var(--qe-text-xs)', fontFamily: 'var(--qe-font-mono)', color: 'var(--qe-text-secondary)', marginBottom: 4 }}>
                      {c.file_path} ({c.change_type})
                    </div>
                    {c.diff && (
                      <pre style={{
                        fontFamily: 'var(--qe-font-mono)', fontSize: 'var(--qe-text-xs)',
                        background: 'var(--qe-bg-base)', padding: '8px 10px', borderRadius: 'var(--qe-radius-md)',
                        overflow: 'auto', maxHeight: 150, margin: 0,
                      }}>
                        {c.diff}
                      </pre>
                    )}
                  </div>
                ))}
              </div>
            )}

            {selected.idea.source_url && (
              <div style={{ fontSize: 'var(--qe-text-xs)', color: 'var(--qe-text-muted)' }}>
                Source: <a href={selected.idea.source_url} target="_blank" rel="noopener">{selected.idea.source_url}</a>
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}

function ScoreBar({ label, value }: { label: string; value: number }) {
  return (
    <div style={{ flex: 1 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 3 }}>
        <span style={{ fontSize: 'var(--qe-text-xs)', color: 'var(--qe-text-muted)' }}>{label}</span>
        <span style={{ fontSize: 'var(--qe-text-xs)', fontFamily: 'var(--qe-font-mono)', color: 'var(--qe-text-secondary)' }}>{(value * 100).toFixed(0)}%</span>
      </div>
      <ConfidenceBar value={value} size="xs" />
    </div>
  );
}

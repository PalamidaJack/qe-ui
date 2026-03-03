// ── Question Engine OS — Competitive Arena Screen ──
import { useState } from 'react';
import { Card, Badge, EmptyState, ProgressBar } from '../components/primitives';
import { mockEloRankings } from '../mock/data';

export default function Arena() {
  const [rankings] = useState(mockEloRankings);
  const enabled = false;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 'var(--qe-content-max)' }}>
      <div>
        <h1 style={{ fontSize: 'var(--qe-text-xl)', fontWeight: 700, margin: 0 }}>Competitive Arena</h1>
        <p style={{ fontSize: 'var(--qe-text-sm)', color: 'var(--qe-text-muted)', margin: '2px 0 0' }}>
          Agent-vs-agent tournaments with Elo rankings
        </p>
      </div>

      {/* Status */}
      <Card style={{ background: 'var(--qe-bg-overlay)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: enabled ? 'var(--qe-running)' : 'var(--qe-text-muted)' }} />
            <span style={{ fontSize: 'var(--qe-text-sm)' }}>Arena</span>
            <Badge variant={enabled ? 'success' : 'default'}>{enabled ? 'Active' : 'Disabled'}</Badge>
          </div>
          <span style={{ fontSize: 'var(--qe-text-xs)', color: 'var(--qe-text-muted)' }}>
            Enable via feature flag: <span className="mono">competitive_arena</span>
          </span>
        </div>
      </Card>

      {/* Rankings */}
      <Card title="Elo Rankings" actions={<Badge variant="info">{rankings.length} agents</Badge>}>
        {rankings.length === 0 ? (
          <EmptyState icon={'\u2694'} title="No rankings yet" description="Enable the competitive arena to start tournaments" />
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {rankings.sort((a, b) => b.elo - a.elo).map((r, idx) => {
              const total = r.wins + r.losses + r.draws;
              const winRate = total > 0 ? r.wins / total : 0;
              return (
                <div key={r.agent_id} style={{
                  display: 'flex', alignItems: 'center', gap: 14, padding: '10px 14px',
                  background: idx === 0 ? 'var(--qe-accent-bg)' : 'var(--qe-bg-overlay)',
                  borderRadius: 'var(--qe-radius-md)',
                }}>
                  <span style={{
                    fontSize: 'var(--qe-text-lg)', fontWeight: 700, fontFamily: 'var(--qe-font-mono)',
                    color: idx === 0 ? 'var(--qe-accent-light)' : 'var(--qe-text-muted)', width: 24,
                  }}>
                    #{idx + 1}
                  </span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 'var(--qe-text-sm)', fontWeight: 600 }}>{r.agent_id}</div>
                    <div style={{ display: 'flex', gap: 12, marginTop: 3, fontSize: 'var(--qe-text-xs)', color: 'var(--qe-text-muted)' }}>
                      <span style={{ color: 'var(--qe-success)' }}>{r.wins}W</span>
                      <span style={{ color: 'var(--qe-error)' }}>{r.losses}L</span>
                      <span>{r.draws}D</span>
                    </div>
                  </div>
                  <div style={{ width: 80 }}>
                    <div style={{ fontSize: 'var(--qe-text-xs)', color: 'var(--qe-text-muted)', marginBottom: 2, textAlign: 'right' }}>Win rate</div>
                    <ProgressBar value={winRate * 100} color={winRate > 0.6 ? 'var(--qe-success)' : 'var(--qe-warning)'} height={4} />
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: 'var(--qe-text-xl)', fontWeight: 700, fontFamily: 'var(--qe-font-mono)', color: idx === 0 ? 'var(--qe-accent-light)' : 'var(--qe-text-primary)' }}>
                      {Math.round(r.elo)}
                    </div>
                    <div style={{ fontSize: 'var(--qe-text-xs)', color: 'var(--qe-text-muted)' }}>Elo</div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </Card>

      {/* Arena Mechanics */}
      <Card title="How It Works">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 14 }}>
          {[
            { title: 'Cross-Examination', desc: 'Agents challenge each other\'s findings and identify weaknesses' },
            { title: 'Defense Responses', desc: 'Agents rebut challenges with evidence and concessions' },
            { title: 'Judgment', desc: 'Independent judge scores factual accuracy, evidence quality, novelty' },
            { title: 'Divergence Check', desc: 'Detects sycophancy/groupthink; triggers devil\'s advocate fallback' },
            { title: 'Elo Ranking', desc: 'K=32 system with Bayesian updates from match outcomes' },
          ].map((item) => (
            <div key={item.title} style={{ padding: '10px', background: 'var(--qe-bg-overlay)', borderRadius: 'var(--qe-radius-md)' }}>
              <div style={{ fontSize: 'var(--qe-text-sm)', fontWeight: 600, marginBottom: 4 }}>{item.title}</div>
              <p style={{ fontSize: 'var(--qe-text-xs)', color: 'var(--qe-text-muted)', margin: 0, lineHeight: 1.5 }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

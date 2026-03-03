// ── Question Engine OS — Dashboard / Command Center ──
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSystem, useGoals, useEvents, useSettings } from '../store';
import { Card, Stat, Badge, StatusDot, ProgressBar, ConfidenceBar, LoadingState, ErrorState, Button } from '../components/primitives';

export default function Dashboard() {
  const { status, loading, error, fetch } = useSystem();
  const { goals, fetch: fetchGoals } = useGoals();
  const { events, fetch: fetchEvents } = useEvents();
  const { flags, fetchFlags } = useSettings();
  const navigate = useNavigate();

  useEffect(() => { fetch(); fetchGoals(); fetchEvents(); fetchFlags(); }, []);

  if (loading && !status) return <LoadingState message="Loading system status..." />;
  if (error) return <ErrorState message={error} onRetry={fetch} />;
  if (!status) return null;

  const budget = status.budget;
  const activeGoals = goals.filter((g) => g.status === 'executing');
  const recentEvents = events.slice(0, 8);
  const enabledFlags = flags.filter((f) => f.enabled).length;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20, maxWidth: 'var(--qe-content-max)' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: 'var(--qe-text-2xl)', fontWeight: 700, margin: 0 }}>Command Center</h1>
          <p style={{ fontSize: 'var(--qe-text-sm)', color: 'var(--qe-text-muted)', margin: '4px 0 0' }}>
            Question Engine OS — Cognitive Operations
          </p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <Button variant="primary" onClick={() => navigate('/goals?new=1')}>Submit Goal</Button>
          <Button variant="secondary" onClick={() => navigate('/chat')}>Open Chat</Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12 }}>
        <Card>
          <Stat label="Services" value={`${status.services.filter((s) => s.status === 'running').length}/${status.services.length}`} variant="success" />
        </Card>
        <Card>
          <Stat label="Budget Used" value={`$${budget.total_spend_usd.toFixed(2)}`} unit={`/ $${budget.limit_usd}`}
            variant={budget.remaining_pct < 0.2 ? 'error' : budget.remaining_pct < 0.5 ? 'warning' : 'default'} />
        </Card>
        <Card>
          <Stat label="Active Goals" value={activeGoals.length} variant="accent" />
        </Card>
        <Card>
          <Stat label="Claims" value={0} variant="default" />
        </Card>
        <Card>
          <Stat label="Feature Flags" value={`${enabledFlags}/${flags.length}`} variant="accent" />
        </Card>
        <Card>
          <Stat label="Strategy" value={status.strategy?.current_strategy.replace('_', ' ') || 'N/A'} variant="accent" />
        </Card>
      </div>

      {/* Two Column Layout */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        {/* Left Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Budget Breakdown */}
          <Card title="Budget" actions={<Badge variant={budget.remaining_pct < 0.2 ? 'error' : 'success'}>{(budget.remaining_pct * 100).toFixed(0)}% remaining</Badge>}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <ProgressBar value={budget.total_spend_usd} max={budget.limit_usd}
                color={budget.remaining_pct < 0.2 ? 'var(--qe-error)' : budget.remaining_pct < 0.5 ? 'var(--qe-warning)' : 'var(--qe-accent)'} />
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {Object.entries(budget.by_model).sort((a, b) => b[1].cost_usd - a[1].cost_usd).slice(0, 5).map(([model, data]) => (
                  <div key={model} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 'var(--qe-text-sm)' }}>
                    <span style={{ color: 'var(--qe-text-secondary)', fontFamily: 'var(--qe-font-mono)' }}>{model}</span>
                    <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
                      <span style={{ color: 'var(--qe-text-muted)', fontSize: 'var(--qe-text-xs)' }}>{(data.tokens / 1000).toFixed(0)}k tok</span>
                      <span style={{ fontFamily: 'var(--qe-font-mono)', fontWeight: 600 }}>${data.cost_usd.toFixed(2)}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          {/* Active Goals */}
          <Card title="Active Goals" actions={
            <button onClick={() => navigate('/goals')} style={{ fontSize: 'var(--qe-text-xs)', color: 'var(--qe-accent-light)', cursor: 'pointer', background: 'none', border: 'none' }}>
              View all
            </button>
          }>
            {activeGoals.length === 0 ? (
              <div style={{ padding: '16px 0', textAlign: 'center', color: 'var(--qe-text-muted)', fontSize: 'var(--qe-text-sm)' }}>
                No active goals
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {activeGoals.map((goal) => {
                  const total = Object.keys(goal.subtask_states).length;
                  const done = Object.values(goal.subtask_states).filter((s) => s === 'completed').length;
                  return (
                    <button key={goal.goal_id} onClick={() => navigate(`/goals?id=${goal.goal_id}`)} style={{
                      display: 'flex', flexDirection: 'column', gap: 6, padding: '10px 12px',
                      background: 'var(--qe-bg-overlay)', borderRadius: 'var(--qe-radius-md)',
                      cursor: 'pointer', textAlign: 'left', border: 'none', color: 'inherit',
                    }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontSize: 'var(--qe-text-sm)', fontWeight: 500, color: 'var(--qe-text-primary)' }}>
                          {goal.description.slice(0, 60)}{goal.description.length > 60 ? '...' : ''}
                        </span>
                        <Badge variant="accent">{done}/{total}</Badge>
                      </div>
                      {total > 0 && <ProgressBar value={done} max={total} height={4} />}
                    </button>
                  );
                })}
              </div>
            )}
          </Card>

          {/* Strategy */}
          {status.strategy && (
            <Card title="Strategy Performance">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {status.strategy.snapshots.map((snap) => {
                  const winRate = snap.alpha / (snap.alpha + snap.beta);
                  return (
                    <div key={snap.strategy_name} style={{
                      display: 'flex', alignItems: 'center', gap: 12, padding: '8px 10px',
                      borderRadius: 'var(--qe-radius-md)',
                      background: snap.strategy_name === status.strategy!.current_strategy ? 'var(--qe-accent-bg)' : 'transparent',
                    }}>
                      <span style={{
                        width: 6, height: 6, borderRadius: '50%', flexShrink: 0,
                        background: snap.strategy_name === status.strategy!.current_strategy ? 'var(--qe-accent-light)' : 'var(--qe-text-muted)',
                      }} />
                      <span style={{ flex: 1, fontSize: 'var(--qe-text-sm)', fontWeight: 500 }}>
                        {snap.strategy_name.replace(/_/g, ' ')}
                      </span>
                      <span style={{ fontSize: 'var(--qe-text-xs)', fontFamily: 'var(--qe-font-mono)', color: 'var(--qe-text-muted)' }}>
                        {snap.sample_count} runs
                      </span>
                      <div style={{ width: 60 }}>
                        <ConfidenceBar value={winRate} size="xs" />
                      </div>
                      <span style={{ fontSize: 'var(--qe-text-xs)', fontFamily: 'var(--qe-font-mono)', color: 'var(--qe-text-secondary)', width: 50, textAlign: 'right' }}>
                        ${snap.avg_cost.toFixed(2)}
                      </span>
                    </div>
                  );
                })}
              </div>
            </Card>
          )}
        </div>

        {/* Right Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Services */}
          <Card title="Services" actions={<Badge variant="success">{status.services.filter((s) => s.status === 'running').length} running</Badge>}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
              {status.services.map((svc) => (
                <div key={svc.service_id} style={{
                  display: 'flex', alignItems: 'center', gap: 8, padding: '6px 8px',
                  borderRadius: 'var(--qe-radius-sm)', fontSize: 'var(--qe-text-sm)',
                }}>
                  <StatusDot status={svc.status} size={6} />
                  <span style={{ color: svc.status === 'running' ? 'var(--qe-text-primary)' : 'var(--qe-text-muted)', flex: 1 }} className="truncate">
                    {svc.display_name}
                  </span>
                  {svc.circuit_broken && <Badge variant="error" size="xs">CB</Badge>}
                </div>
              ))}
            </div>
          </Card>

          {/* Recent Events */}
          <Card title="Recent Events" actions={
            <button onClick={() => navigate('/events')} style={{ fontSize: 'var(--qe-text-xs)', color: 'var(--qe-accent-light)', cursor: 'pointer', background: 'none', border: 'none' }}>
              View all
            </button>
          }>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {recentEvents.map((evt) => (
                <div key={evt.envelope_id} style={{
                  display: 'flex', alignItems: 'center', gap: 10, padding: '5px 0',
                  borderBottom: '1px solid var(--qe-border-subtle)', fontSize: 'var(--qe-text-sm)',
                }}>
                  <TopicDot topic={evt.topic} />
                  <span style={{ fontFamily: 'var(--qe-font-mono)', fontSize: 'var(--qe-text-xs)', color: 'var(--qe-accent-light)', minWidth: 140 }} className="truncate">
                    {evt.topic}
                  </span>
                  <span style={{ flex: 1, color: 'var(--qe-text-muted)', fontSize: 'var(--qe-text-xs)' }} className="truncate">
                    {evt.source_service_id}
                  </span>
                  <span style={{ fontSize: 'var(--qe-text-xs)', color: 'var(--qe-text-muted)', fontFamily: 'var(--qe-font-mono)' }}>
                    {formatRelativeTime(evt.timestamp)}
                  </span>
                </div>
              ))}
            </div>
          </Card>

          {/* Feature Flags */}
          <Card title="Feature Flags" actions={
            <button onClick={() => navigate('/settings?tab=flags')} style={{ fontSize: 'var(--qe-text-xs)', color: 'var(--qe-accent-light)', cursor: 'pointer', background: 'none', border: 'none' }}>
              Manage
            </button>
          }>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {flags.map((flag) => (
                <div key={flag.name} style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  padding: '4px 0', fontSize: 'var(--qe-text-sm)',
                }}>
                  <span style={{ color: flag.enabled ? 'var(--qe-text-primary)' : 'var(--qe-text-muted)' }}>
                    {flag.name.replace(/_/g, ' ')}
                  </span>
                  <Badge variant={flag.enabled ? 'success' : 'default'} size="xs">
                    {flag.enabled ? 'ON' : 'OFF'}
                  </Badge>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

function TopicDot({ topic }: { topic: string }) {
  let color = 'var(--qe-text-muted)';
  if (topic.startsWith('goals.')) color = 'var(--qe-accent-light)';
  else if (topic.startsWith('tasks.')) color = 'var(--qe-info)';
  else if (topic.startsWith('claims.')) color = 'var(--qe-success)';
  else if (topic.startsWith('system.')) color = 'var(--qe-warning)';
  else if (topic.startsWith('cognitive.') || topic.startsWith('inquiry.')) color = 'var(--qe-accent)';
  else if (topic.startsWith('knowledge.')) color = '#a78bfa';
  else if (topic.startsWith('prompt.')) color = '#f472b6';
  return <span style={{ width: 6, height: 6, borderRadius: '50%', background: color, flexShrink: 0 }} />;
}

function formatRelativeTime(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'now';
  if (mins < 60) return `${mins}m`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h`;
  return `${Math.floor(hrs / 24)}d`;
}

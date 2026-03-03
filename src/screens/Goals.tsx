// ── Question Engine OS — Goals Screen ──
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useGoals, useUI } from '../store';
import { Badge, Button, Tabs, StatusDot, ProgressBar, LoadingState, EmptyState, Modal } from '../components/primitives';
import type { GoalState } from '../types';

export default function Goals() {
  const { goals, loading, fetch, submitGoal } = useGoals();
  const { addToast } = useUI();
  const [params, setParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState<string>('all');
  const [newGoalOpen, setNewGoalOpen] = useState(false);
  const [newGoalText, setNewGoalText] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [selectedGoal, setSelectedGoal] = useState<GoalState | null>(null);

  useEffect(() => { fetch(); }, []);
  useEffect(() => {
    if (params.get('new') === '1') { setNewGoalOpen(true); setParams({}); }
    const id = params.get('id');
    if (id) { const g = goals.find((g) => g.goal_id === id); if (g) setSelectedGoal(g); }
  }, [params, goals]);

  const filtered = activeTab === 'all' ? goals : goals.filter((g) => g.status === activeTab);

  const handleSubmit = async () => {
    if (!newGoalText.trim()) return;
    setSubmitting(true);
    await submitGoal(newGoalText);
    addToast({ type: 'success', message: 'Goal submitted for planning' });
    setNewGoalText('');
    setNewGoalOpen(false);
    setSubmitting(false);
  };

  if (loading && goals.length === 0) return <LoadingState message="Loading goals..." />;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 'var(--qe-content-max)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ fontSize: 'var(--qe-text-xl)', fontWeight: 700, margin: 0 }}>Goals</h1>
        <Button variant="primary" onClick={() => setNewGoalOpen(true)}>Submit Goal</Button>
      </div>

      <Tabs
        active={activeTab}
        onChange={setActiveTab}
        tabs={[
          { id: 'all', label: 'All', count: goals.length },
          { id: 'executing', label: 'Executing', count: goals.filter((g) => g.status === 'executing').length },
          { id: 'planning', label: 'Planning', count: goals.filter((g) => g.status === 'planning').length },
          { id: 'completed', label: 'Completed', count: goals.filter((g) => g.status === 'completed').length },
          { id: 'failed', label: 'Failed', count: goals.filter((g) => g.status === 'failed').length },
        ]}
      />

      {filtered.length === 0 ? (
        <EmptyState
          icon="\u25B6"
          title="No goals found"
          description={activeTab === 'all' ? 'Submit a goal to get started' : `No ${activeTab} goals`}
          action={<Button variant="primary" size="sm" onClick={() => setNewGoalOpen(true)}>Submit Goal</Button>}
        />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {filtered.map((goal) => (
            <GoalRow key={goal.goal_id} goal={goal} onClick={() => setSelectedGoal(goal)} />
          ))}
        </div>
      )}

      {/* New Goal Modal */}
      <Modal
        open={newGoalOpen}
        onClose={() => setNewGoalOpen(false)}
        title="Submit New Goal"
        actions={
          <>
            <Button variant="ghost" onClick={() => setNewGoalOpen(false)}>Cancel</Button>
            <Button variant="primary" loading={submitting} onClick={handleSubmit} disabled={!newGoalText.trim()}>Submit</Button>
          </>
        }
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <p style={{ fontSize: 'var(--qe-text-sm)', color: 'var(--qe-text-muted)', margin: 0 }}>
            Describe what you want to investigate. The engine will decompose it into subtasks and execute them.
          </p>
          <textarea
            value={newGoalText}
            onChange={(e) => setNewGoalText(e.target.value)}
            placeholder="e.g., Research the impact of quantum computing on current encryption standards..."
            rows={4}
            style={{
              width: '100%', padding: '10px 12px', background: 'var(--qe-bg-input)',
              border: '1px solid var(--qe-border-default)', borderRadius: 'var(--qe-radius-md)',
              color: 'var(--qe-text-primary)', fontSize: 'var(--qe-text-base)', resize: 'vertical',
              fontFamily: 'var(--qe-font-sans)', outline: 'none',
            }}
          />
        </div>
      </Modal>

      {/* Goal Detail Modal */}
      <Modal
        open={!!selectedGoal}
        onClose={() => setSelectedGoal(null)}
        title={selectedGoal ? `Goal: ${selectedGoal.goal_id}` : ''}
        width={680}
      >
        {selectedGoal && <GoalDetail goal={selectedGoal} />}
      </Modal>
    </div>
  );
}

function GoalRow({ goal, onClick }: { goal: GoalState; onClick: () => void }) {
  const total = Object.keys(goal.subtask_states).length;
  const done = Object.values(goal.subtask_states).filter((s) => s === 'completed').length;
  const statusColors: Record<string, string> = {
    completed: 'running', executing: 'running', planning: 'pending', failed: 'error', paused: 'idle',
  };
  return (
    <button onClick={onClick} style={{
      display: 'flex', flexDirection: 'column', gap: 8, padding: '14px 16px',
      background: 'var(--qe-bg-raised)', border: '1px solid var(--qe-border-subtle)',
      borderRadius: 'var(--qe-radius-lg)', cursor: 'pointer', textAlign: 'left', color: 'inherit',
      transition: 'border-color 100ms',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
            <StatusDot status={statusColors[goal.status] as 'running'} size={7} />
            <Badge variant={goal.status === 'completed' ? 'success' : goal.status === 'failed' ? 'error' : goal.status === 'executing' ? 'accent' : 'default'}>
              {goal.status}
            </Badge>
            <span style={{ fontSize: 'var(--qe-text-xs)', color: 'var(--qe-text-muted)', fontFamily: 'var(--qe-font-mono)' }}>{goal.goal_id}</span>
          </div>
          <p style={{ fontSize: 'var(--qe-text-sm)', color: 'var(--qe-text-primary)', margin: 0, lineHeight: 1.5 }}>
            {goal.description}
          </p>
        </div>
        {total > 0 && (
          <span style={{ fontSize: 'var(--qe-text-xs)', color: 'var(--qe-text-muted)', fontFamily: 'var(--qe-font-mono)', whiteSpace: 'nowrap' }}>
            {done}/{total} tasks
          </span>
        )}
      </div>
      {total > 0 && <ProgressBar value={done} max={total} height={3} />}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {goal.tags.map((tag) => <Badge key={tag} variant="default" size="xs">{tag}</Badge>)}
        {goal.project_id && <Badge variant="info" size="xs">{goal.project_id}</Badge>}
      </div>
    </button>
  );
}

function GoalDetail({ goal }: { goal: GoalState }) {
  const decomp = goal.decomposition;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
          <Badge variant={goal.status === 'completed' ? 'success' : goal.status === 'failed' ? 'error' : 'accent'}>
            {goal.status}
          </Badge>
          <span style={{ fontSize: 'var(--qe-text-xs)', color: 'var(--qe-text-muted)', fontFamily: 'var(--qe-font-mono)' }}>{goal.goal_id}</span>
        </div>
        <p style={{ fontSize: 'var(--qe-text-md)', margin: 0, lineHeight: 1.6 }}>{goal.description}</p>
      </div>

      {/* Metadata */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
        <div style={{ fontSize: 'var(--qe-text-sm)' }}>
          <div style={{ color: 'var(--qe-text-muted)', fontSize: 'var(--qe-text-xs)', marginBottom: 2 }}>Created</div>
          <div style={{ fontFamily: 'var(--qe-font-mono)', fontSize: 'var(--qe-text-sm)' }}>{new Date(goal.created_at).toLocaleString()}</div>
        </div>
        {goal.started_at && (
          <div style={{ fontSize: 'var(--qe-text-sm)' }}>
            <div style={{ color: 'var(--qe-text-muted)', fontSize: 'var(--qe-text-xs)', marginBottom: 2 }}>Started</div>
            <div style={{ fontFamily: 'var(--qe-font-mono)', fontSize: 'var(--qe-text-sm)' }}>{new Date(goal.started_at).toLocaleString()}</div>
          </div>
        )}
        {goal.completed_at && (
          <div style={{ fontSize: 'var(--qe-text-sm)' }}>
            <div style={{ color: 'var(--qe-text-muted)', fontSize: 'var(--qe-text-xs)', marginBottom: 2 }}>Completed</div>
            <div style={{ fontFamily: 'var(--qe-font-mono)', fontSize: 'var(--qe-text-sm)' }}>{new Date(goal.completed_at).toLocaleString()}</div>
          </div>
        )}
      </div>

      {/* Decomposition */}
      {decomp && (
        <>
          <div style={{ borderTop: '1px solid var(--qe-border-subtle)', paddingTop: 12 }}>
            <div style={{ fontSize: 'var(--qe-text-xs)', color: 'var(--qe-text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 8, fontWeight: 600 }}>
              Strategy
            </div>
            <p style={{ fontSize: 'var(--qe-text-sm)', color: 'var(--qe-text-secondary)', margin: 0 }}>{decomp.strategy}</p>
          </div>

          <div>
            <div style={{ fontSize: 'var(--qe-text-xs)', color: 'var(--qe-text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 8, fontWeight: 600 }}>
              Subtasks ({decomp.subtasks.length})
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {decomp.subtasks.map((st) => {
                const status = goal.subtask_states[st.subtask_id] || 'pending';
                return (
                  <div key={st.subtask_id} style={{
                    display: 'flex', alignItems: 'center', gap: 10, padding: '8px 10px',
                    background: 'var(--qe-bg-overlay)', borderRadius: 'var(--qe-radius-md)',
                    fontSize: 'var(--qe-text-sm)',
                  }}>
                    <StatusDot status={status === 'completed' ? 'success' : status === 'running' ? 'running' : status === 'failed' ? 'error' : 'pending'} size={7} />
                    <div style={{ flex: 1 }}>
                      <div style={{ color: 'var(--qe-text-primary)' }}>{st.description}</div>
                      <div style={{ display: 'flex', gap: 6, marginTop: 3 }}>
                        <Badge variant="default" size="xs">{st.task_type}</Badge>
                        <Badge variant="default" size="xs">{st.model_tier}</Badge>
                        {st.assigned_model && <Badge variant="info" size="xs">{st.assigned_model}</Badge>}
                      </div>
                    </div>
                    <Badge variant={status === 'completed' ? 'success' : status === 'running' ? 'accent' : status === 'failed' ? 'error' : 'default'} size="xs">
                      {status}
                    </Badge>
                  </div>
                );
              })}
            </div>
          </div>

          {decomp.assumptions.length > 0 && (
            <div>
              <div style={{ fontSize: 'var(--qe-text-xs)', color: 'var(--qe-text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 6, fontWeight: 600 }}>
                Assumptions
              </div>
              <ul style={{ margin: 0, paddingLeft: 16, fontSize: 'var(--qe-text-sm)', color: 'var(--qe-text-secondary)', display: 'flex', flexDirection: 'column', gap: 3 }}>
                {decomp.assumptions.map((a, i) => <li key={i}>{a}</li>)}
              </ul>
            </div>
          )}

          <div style={{ display: 'flex', gap: 16, fontSize: 'var(--qe-text-sm)', color: 'var(--qe-text-muted)' }}>
            <span>Est. cost: <strong style={{ color: 'var(--qe-text-primary)', fontFamily: 'var(--qe-font-mono)' }}>${decomp.estimated_cost_usd.toFixed(2)}</strong></span>
            <span>Est. time: <strong style={{ color: 'var(--qe-text-primary)', fontFamily: 'var(--qe-font-mono)' }}>{decomp.estimated_time_seconds}s</strong></span>
          </div>
        </>
      )}
    </div>
  );
}

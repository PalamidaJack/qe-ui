// ── Question Engine OS — Event Bus Viewer ──
import { useEffect, useState } from 'react';
import { useEvents } from '../store';
import { SearchInput, LoadingState, EmptyState, Button } from '../components/primitives';

const TOPIC_CATEGORIES: Record<string, { label: string; color: string }> = {
  'goals.': { label: 'Goals', color: 'var(--qe-accent-light)' },
  'tasks.': { label: 'Tasks', color: 'var(--qe-info)' },
  'claims.': { label: 'Claims', color: 'var(--qe-success)' },
  'system.': { label: 'System', color: 'var(--qe-warning)' },
  'inquiry.': { label: 'Inquiry', color: '#c084fc' },
  'cognitive.': { label: 'Cognitive', color: '#f472b6' },
  'knowledge.': { label: 'Knowledge', color: '#a78bfa' },
  'prompt.': { label: 'Prompts', color: '#fb923c' },
  'arena.': { label: 'Arena', color: '#f87171' },
  'scout.': { label: 'Scout', color: '#34d399' },
  'harvest.': { label: 'Harvest', color: '#38bdf8' },
};

function getTopicCategory(topic: string) {
  for (const [prefix, cat] of Object.entries(TOPIC_CATEGORIES)) {
    if (topic.startsWith(prefix)) return cat;
  }
  return { label: 'Other', color: 'var(--qe-text-muted)' };
}

export default function Events() {
  const { events, loading, fetch } = useEvents();
  const [search, setSearch] = useState('');
  const [activeCats, setActiveCats] = useState<Set<string>>(new Set());
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => { fetch(); }, []);

  const filtered = events.filter((evt) => {
    if (search && !`${evt.topic} ${evt.source_service_id} ${JSON.stringify(evt.payload)}`.toLowerCase().includes(search.toLowerCase())) return false;
    if (activeCats.size > 0) {
      const cat = getTopicCategory(evt.topic).label;
      if (!activeCats.has(cat)) return false;
    }
    return true;
  });

  const categories = [...new Set(events.map((e) => getTopicCategory(e.topic).label))].sort();

  const toggleCat = (cat: string) => {
    setActiveCats((prev) => {
      const next = new Set(prev);
      if (next.has(cat)) next.delete(cat);
      else next.add(cat);
      return next;
    });
  };

  if (loading && events.length === 0) return <LoadingState message="Loading events..." />;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 'var(--qe-content-max)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: 'var(--qe-text-xl)', fontWeight: 700, margin: 0 }}>Event Bus</h1>
          <p style={{ fontSize: 'var(--qe-text-sm)', color: 'var(--qe-text-muted)', margin: '2px 0 0' }}>
            185+ topics across {events.length} events
          </p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <Button variant={paused ? 'primary' : 'secondary'} size="sm" onClick={() => setPaused(!paused)}>
            {paused ? 'Resume' : 'Pause'}
          </Button>
          <Button variant="ghost" size="sm" onClick={fetch}>Refresh</Button>
        </div>
      </div>

      <SearchInput value={search} onChange={setSearch} placeholder="Filter events by topic, service, or payload..." />

      {/* Category Filters */}
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        {categories.map((cat) => {
          const active = activeCats.size === 0 || activeCats.has(cat);
          const catInfo = Object.values(TOPIC_CATEGORIES).find((c) => c.label === cat) || { color: 'var(--qe-text-muted)' };
          return (
            <button key={cat} onClick={() => toggleCat(cat)} style={{
              padding: '3px 10px', borderRadius: 'var(--qe-radius-full)',
              fontSize: 'var(--qe-text-xs)', fontWeight: 500, cursor: 'pointer',
              background: active ? `${catInfo.color}15` : 'var(--qe-bg-overlay)',
              color: active ? catInfo.color : 'var(--qe-text-muted)',
              border: `1px solid ${active ? catInfo.color + '30' : 'var(--qe-border-subtle)'}`,
              transition: 'all 100ms',
            }}>
              {cat}
            </button>
          );
        })}
        {activeCats.size > 0 && (
          <button onClick={() => setActiveCats(new Set())} style={{
            padding: '3px 10px', borderRadius: 'var(--qe-radius-full)', fontSize: 'var(--qe-text-xs)',
            color: 'var(--qe-text-muted)', cursor: 'pointer', background: 'none', border: 'none',
          }}>
            Clear filters
          </button>
        )}
      </div>

      {/* Event List */}
      {filtered.length === 0 ? (
        <EmptyState icon={'\u25CC'} title="No events match" description="Adjust your filters or wait for new events" />
      ) : (
        <div style={{
          display: 'flex', flexDirection: 'column', gap: 1,
          background: 'var(--qe-bg-raised)', border: '1px solid var(--qe-border-subtle)',
          borderRadius: 'var(--qe-radius-lg)', overflow: 'hidden',
        }}>
          {filtered.map((evt) => {
            const cat = getTopicCategory(evt.topic);
            const expanded = expandedId === evt.envelope_id;
            return (
              <div key={evt.envelope_id}>
                <button onClick={() => setExpandedId(expanded ? null : evt.envelope_id)} style={{
                  width: '100%', display: 'flex', alignItems: 'center', gap: 10, padding: '8px 14px',
                  background: expanded ? 'var(--qe-bg-hover)' : 'transparent', cursor: 'pointer',
                  textAlign: 'left', color: 'inherit', borderBottom: '1px solid var(--qe-border-subtle)',
                  border: 'none', transition: 'background 100ms',
                }}>
                  <span style={{ width: 6, height: 6, borderRadius: '50%', background: cat.color, flexShrink: 0 }} />
                  <span style={{
                    fontFamily: 'var(--qe-font-mono)', fontSize: 'var(--qe-text-xs)',
                    color: cat.color, minWidth: 180, fontWeight: 500,
                  }}>
                    {evt.topic}
                  </span>
                  <span style={{ fontSize: 'var(--qe-text-xs)', color: 'var(--qe-text-muted)', minWidth: 120 }} className="truncate">
                    {evt.source_service_id}
                  </span>
                  <span style={{ flex: 1, fontSize: 'var(--qe-text-xs)', color: 'var(--qe-text-muted)' }} className="truncate">
                    {JSON.stringify(evt.payload).slice(0, 80)}
                  </span>
                  <span style={{ fontSize: 'var(--qe-text-xs)', color: 'var(--qe-text-muted)', fontFamily: 'var(--qe-font-mono)', whiteSpace: 'nowrap' }}>
                    {new Date(evt.timestamp).toLocaleTimeString()}
                  </span>
                  <span style={{ fontSize: 10, color: 'var(--qe-text-muted)', transition: 'transform 100ms', transform: expanded ? 'rotate(90deg)' : 'none' }}>
                    {'\u25B6'}
                  </span>
                </button>
                {expanded && (
                  <div style={{ padding: '12px 14px 12px 30px', background: 'var(--qe-bg-overlay)', borderBottom: '1px solid var(--qe-border-subtle)' }}>
                    <div style={{ display: 'flex', gap: 16, marginBottom: 8, fontSize: 'var(--qe-text-xs)', color: 'var(--qe-text-muted)' }}>
                      <span>ID: <span className="mono">{evt.envelope_id}</span></span>
                      {evt.correlation_id && <span>Correlation: <span className="mono">{evt.correlation_id}</span></span>}
                    </div>
                    <pre style={{
                      fontFamily: 'var(--qe-font-mono)', fontSize: 'var(--qe-text-xs)',
                      background: 'var(--qe-bg-base)', padding: '10px 12px', borderRadius: 'var(--qe-radius-md)',
                      overflow: 'auto', maxHeight: 200, color: 'var(--qe-text-secondary)', margin: 0,
                    }}>
                      {JSON.stringify(evt.payload, null, 2)}
                    </pre>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

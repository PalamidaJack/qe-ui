// ── Question Engine OS — Memory Screen ──
import { useEffect, useState } from 'react';
import { useMemory } from '../store';
import { Card, Badge, Tabs, SearchInput, LoadingState, EmptyState, ConfidenceBar } from '../components/primitives';

export default function Memory() {
  const { memories, episodes, loading, fetch } = useMemory();
  const [activeTab, setActiveTab] = useState('memories');
  const [search, setSearch] = useState('');

  useEffect(() => { fetch(); }, []);

  const filteredMemories = search
    ? memories.filter((m) => `${m.key} ${m.value}`.toLowerCase().includes(search.toLowerCase()))
    : memories;

  const filteredEpisodes = search
    ? episodes.filter((e) => e.content.toLowerCase().includes(search.toLowerCase()))
    : episodes;

  if (loading && memories.length === 0) return <LoadingState message="Loading memory..." />;

  const categoryColors: Record<string, 'accent' | 'success' | 'info' | 'warning' | 'default'> = {
    preference: 'accent', context: 'info', pattern: 'warning', entity: 'success', project: 'default',
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 'var(--qe-content-max)' }}>
      <h1 style={{ fontSize: 'var(--qe-text-xl)', fontWeight: 700, margin: 0 }}>Memory</h1>
      <p style={{ fontSize: 'var(--qe-text-sm)', color: 'var(--qe-text-muted)', margin: 0 }}>
        Four-tier memory: working, episodic, semantic, procedural
      </p>

      <SearchInput value={search} onChange={setSearch} placeholder="Search memories and episodes..." />

      <Tabs
        active={activeTab} onChange={setActiveTab}
        tabs={[
          { id: 'memories', label: 'Stored Memories', count: memories.length },
          { id: 'episodic', label: 'Episodic', count: episodes.length },
        ]}
      />

      {activeTab === 'memories' && (
        filteredMemories.length === 0 ? (
          <EmptyState icon={'\u29BE'} title="No memories" description="Memories are created through interaction" />
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {filteredMemories.map((mem) => (
              <Card key={mem.memory_id}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                      <Badge variant={categoryColors[mem.category] || 'default'} size="xs">{mem.category}</Badge>
                      <span style={{ fontFamily: 'var(--qe-font-mono)', fontSize: 'var(--qe-text-sm)', color: 'var(--qe-accent-light)' }}>{mem.key}</span>
                    </div>
                    <Badge variant="default" size="xs">{mem.source}</Badge>
                  </div>
                  <p style={{ fontSize: 'var(--qe-text-sm)', color: 'var(--qe-text-primary)', margin: 0 }}>{mem.value}</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ width: 80 }}>
                      <ConfidenceBar value={mem.confidence} size="xs" />
                    </div>
                    <span style={{ fontSize: 'var(--qe-text-xs)', color: 'var(--qe-text-muted)', fontFamily: 'var(--qe-font-mono)' }}>
                      updated {new Date(mem.updated_at).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )
      )}

      {activeTab === 'episodic' && (
        filteredEpisodes.length === 0 ? (
          <EmptyState icon={'\u29BE'} title="No episodes" description="Episodic entries are recorded during goal execution" />
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {filteredEpisodes.map((ep) => {
              const typeColors: Record<string, 'info' | 'accent' | 'success' | 'warning' | 'default'> = {
                llm_response: 'accent', tool_call: 'info', claim_committed: 'success',
                observation: 'warning', question_generated: 'default', synthesis: 'accent',
              };
              return (
                <div key={ep.episode_id} style={{
                  display: 'flex', gap: 12, padding: '10px 14px',
                  background: 'var(--qe-bg-raised)', border: '1px solid var(--qe-border-subtle)',
                  borderRadius: 'var(--qe-radius-md)',
                }}>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, minWidth: 50 }}>
                    <Badge variant={typeColors[ep.episode_type] || 'default'} size="xs">{ep.episode_type.replace('_', ' ')}</Badge>
                    <span style={{ fontSize: 'var(--qe-text-xs)', fontFamily: 'var(--qe-font-mono)', color: 'var(--qe-text-muted)' }}>
                      {(ep.relevance * 100).toFixed(0)}%
                    </span>
                  </div>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: 'var(--qe-text-sm)', margin: 0, color: 'var(--qe-text-primary)', lineHeight: 1.5 }}>{ep.content}</p>
                    <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
                      <span style={{ fontSize: 'var(--qe-text-xs)', color: 'var(--qe-text-muted)', fontFamily: 'var(--qe-font-mono)' }}>{ep.goal_id}</span>
                      <span style={{ fontSize: 'var(--qe-text-xs)', color: 'var(--qe-text-muted)' }}>{new Date(ep.timestamp).toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )
      )}
    </div>
  );
}

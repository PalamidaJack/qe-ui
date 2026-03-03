// ── Question Engine OS — Knowledge Base Screen ──
import { useEffect, useState } from 'react';
import { useKnowledge, useUI } from '../store';
import { Badge, Tabs, ConfidenceBar, SearchInput, LoadingState, EmptyState, Button, Modal } from '../components/primitives';
import type { Claim, Entity } from '../types';

export default function Knowledge() {
  const { claims, entities, loading, fetchClaims, fetchEntities } = useKnowledge();
  const { addToast } = useUI();
  const [activeTab, setActiveTab] = useState('claims');
  const [search, setSearch] = useState('');
  const [submitOpen, setSubmitOpen] = useState(false);
  const [submitText, setSubmitText] = useState('');
  const [selectedClaim, setSelectedClaim] = useState<Claim | null>(null);
  const [selectedEntity, setSelectedEntity] = useState<Entity | null>(null);

  useEffect(() => { fetchClaims(); fetchEntities(); }, []);

  const filteredClaims = search
    ? claims.filter((c) => `${c.subject_entity_id} ${c.predicate} ${c.object_value}`.toLowerCase().includes(search.toLowerCase()))
    : claims;

  const filteredEntities = search
    ? entities.filter((e) => e.canonical_name.toLowerCase().includes(search.toLowerCase()))
    : entities;

  if (loading && claims.length === 0) return <LoadingState message="Loading knowledge base..." />;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 'var(--qe-content-max)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ fontSize: 'var(--qe-text-xl)', fontWeight: 700, margin: 0 }}>Knowledge Base</h1>
        <div style={{ display: 'flex', gap: 8 }}>
          <Button variant="secondary" onClick={() => setSubmitOpen(true)}>Submit Observation</Button>
        </div>
      </div>

      <SearchInput value={search} onChange={setSearch} placeholder="Search claims and entities..." />

      <Tabs
        active={activeTab} onChange={setActiveTab}
        tabs={[
          { id: 'claims', label: 'Claims', count: claims.length },
          { id: 'entities', label: 'Entities', count: entities.length },
        ]}
      />

      {activeTab === 'claims' && (
        filteredClaims.length === 0 ? (
          <EmptyState icon={'\u25C7'} title="No claims" description="Submit observations to build the knowledge base" />
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {filteredClaims.map((claim) => (
              <button key={claim.claim_id} onClick={() => setSelectedClaim(claim)} style={{
                display: 'flex', flexDirection: 'column', gap: 6, padding: '12px 14px',
                background: 'var(--qe-bg-raised)', border: '1px solid var(--qe-border-subtle)',
                borderRadius: 'var(--qe-radius-md)', cursor: 'pointer', textAlign: 'left', color: 'inherit',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Badge variant="accent" size="xs">{claim.subject_entity_id}</Badge>
                  <span style={{ color: 'var(--qe-text-muted)', fontSize: 'var(--qe-text-xs)', fontStyle: 'italic' }}>{claim.predicate}</span>
                </div>
                <p style={{ fontSize: 'var(--qe-text-sm)', color: 'var(--qe-text-primary)', margin: 0, lineHeight: 1.5 }}>
                  {claim.object_value}
                </p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ width: 120 }}>
                    <ConfidenceBar value={claim.confidence} size="xs" />
                  </div>
                  <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                    <span style={{ fontSize: 'var(--qe-text-xs)', color: 'var(--qe-text-muted)', fontFamily: 'var(--qe-font-mono)' }}>
                      {claim.source_service_id}
                    </span>
                    {claim.tags.map((t) => <Badge key={t} variant="default" size="xs">{t}</Badge>)}
                  </div>
                </div>
              </button>
            ))}
          </div>
        )
      )}

      {activeTab === 'entities' && (
        filteredEntities.length === 0 ? (
          <EmptyState icon={'\u25C7'} title="No entities" description="Entities are extracted from claims" />
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: 10 }}>
            {filteredEntities.map((entity) => (
              <button key={entity.canonical_name} onClick={() => setSelectedEntity(entity)} style={{
                display: 'flex', flexDirection: 'column', gap: 6, padding: '14px 16px',
                background: 'var(--qe-bg-raised)', border: '1px solid var(--qe-border-subtle)',
                borderRadius: 'var(--qe-radius-md)', cursor: 'pointer', textAlign: 'left', color: 'inherit',
              }}>
                <span style={{ fontSize: 'var(--qe-text-md)', fontWeight: 600 }}>{entity.canonical_name}</span>
                <div style={{ display: 'flex', gap: 12, fontSize: 'var(--qe-text-xs)', color: 'var(--qe-text-muted)' }}>
                  <span>{entity.claim_count} claims</span>
                  {entity.aliases.length > 0 && <span>{entity.aliases.length} aliases</span>}
                </div>
                {entity.aliases.length > 0 && (
                  <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                    {entity.aliases.map((a) => <Badge key={a} variant="default" size="xs">{a}</Badge>)}
                  </div>
                )}
              </button>
            ))}
          </div>
        )
      )}

      {/* Claim Detail */}
      <Modal open={!!selectedClaim} onClose={() => setSelectedClaim(null)} title="Claim Detail" width={600}>
        {selectedClaim && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <div style={{ fontSize: 'var(--qe-text-xs)', color: 'var(--qe-text-muted)' }}>ID: <span className="mono">{selectedClaim.claim_id}</span></div>
              <div style={{ fontSize: 'var(--qe-text-xs)', color: 'var(--qe-text-muted)' }}>Source: <span className="mono">{selectedClaim.source_service_id}</span></div>
            </div>
            <div style={{ padding: '12px', background: 'var(--qe-bg-overlay)', borderRadius: 'var(--qe-radius-md)' }}>
              <div style={{ fontSize: 'var(--qe-text-sm)', marginBottom: 4 }}>
                <strong style={{ color: 'var(--qe-accent-light)' }}>{selectedClaim.subject_entity_id}</strong>
                <span style={{ color: 'var(--qe-text-muted)', padding: '0 8px' }}>{selectedClaim.predicate}</span>
              </div>
              <p style={{ fontSize: 'var(--qe-text-base)', margin: 0, lineHeight: 1.6 }}>{selectedClaim.object_value}</p>
            </div>
            <div>
              <div style={{ fontSize: 'var(--qe-text-xs)', color: 'var(--qe-text-muted)', marginBottom: 4 }}>Confidence</div>
              <ConfidenceBar value={selectedClaim.confidence} size="md" />
            </div>
            <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
              {selectedClaim.tags.map((t) => <Badge key={t} variant="default">{t}</Badge>)}
            </div>
            <div style={{ fontSize: 'var(--qe-text-xs)', color: 'var(--qe-text-muted)' }}>
              Created: {new Date(selectedClaim.created_at).toLocaleString()}
              {selectedClaim.superseded_by && <span style={{ color: 'var(--qe-warning)' }}> (superseded by {selectedClaim.superseded_by})</span>}
            </div>
          </div>
        )}
      </Modal>

      {/* Entity Detail */}
      <Modal open={!!selectedEntity} onClose={() => setSelectedEntity(null)} title={`Entity: ${selectedEntity?.canonical_name || ''}`}>
        {selectedEntity && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', gap: 8 }}>
              <Badge variant="accent">{selectedEntity.claim_count} claims</Badge>
              {selectedEntity.aliases.map((a) => <Badge key={a} variant="default">{a}</Badge>)}
            </div>
            <div style={{ fontSize: 'var(--qe-text-sm)', color: 'var(--qe-text-muted)' }}>
              Related claims from the belief ledger will appear here when connected to the API.
            </div>
          </div>
        )}
      </Modal>

      {/* Submit Observation */}
      <Modal open={submitOpen} onClose={() => setSubmitOpen(false)} title="Submit Observation"
        actions={<>
          <Button variant="ghost" onClick={() => setSubmitOpen(false)}>Cancel</Button>
          <Button variant="primary" onClick={() => { addToast({ type: 'success', message: 'Observation submitted' }); setSubmitOpen(false); setSubmitText(''); }} disabled={!submitText.trim()}>Submit</Button>
        </>}
      >
        <textarea
          value={submitText} onChange={(e) => setSubmitText(e.target.value)}
          placeholder="Enter an observation to feed into the knowledge engine..."
          rows={4}
          style={{
            width: '100%', padding: '10px 12px', background: 'var(--qe-bg-input)',
            border: '1px solid var(--qe-border-default)', borderRadius: 'var(--qe-radius-md)',
            color: 'var(--qe-text-primary)', fontSize: 'var(--qe-text-base)', resize: 'vertical',
            fontFamily: 'var(--qe-font-sans)', outline: 'none',
          }}
        />
      </Modal>
    </div>
  );
}

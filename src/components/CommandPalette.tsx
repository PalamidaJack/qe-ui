// ── Question Engine OS — Command Palette ──
import { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUI, useSettings } from '../store';
import { Kbd } from './primitives';

interface Command {
  id: string;
  label: string;
  category: string;
  shortcut?: string;
  action: () => void;
}

export function CommandPalette() {
  const { commandPaletteOpen, closeCommandPalette } = useUI();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const { flags, toggleFlag } = useSettings();

  const commands: Command[] = [
    // Navigation
    { id: 'nav-dashboard', label: 'Go to Dashboard', category: 'Navigation', shortcut: 'G D', action: () => { navigate('/'); closeCommandPalette(); } },
    { id: 'nav-goals', label: 'Go to Goals', category: 'Navigation', shortcut: 'G G', action: () => { navigate('/goals'); closeCommandPalette(); } },
    { id: 'nav-chat', label: 'Go to Chat', category: 'Navigation', shortcut: 'G C', action: () => { navigate('/chat'); closeCommandPalette(); } },
    { id: 'nav-knowledge', label: 'Go to Knowledge Base', category: 'Navigation', shortcut: 'G K', action: () => { navigate('/knowledge'); closeCommandPalette(); } },
    { id: 'nav-memory', label: 'Go to Memory', category: 'Navigation', action: () => { navigate('/memory'); closeCommandPalette(); } },
    { id: 'nav-events', label: 'Go to Event Bus', category: 'Navigation', shortcut: 'G E', action: () => { navigate('/events'); closeCommandPalette(); } },
    { id: 'nav-scout', label: 'Go to Innovation Scout', category: 'Navigation', action: () => { navigate('/scout'); closeCommandPalette(); } },
    { id: 'nav-harvest', label: 'Go to Harvest Service', category: 'Navigation', action: () => { navigate('/harvest'); closeCommandPalette(); } },
    { id: 'nav-arena', label: 'Go to Competitive Arena', category: 'Navigation', action: () => { navigate('/arena'); closeCommandPalette(); } },
    { id: 'nav-settings', label: 'Go to Settings', category: 'Navigation', shortcut: 'G S', action: () => { navigate('/settings'); closeCommandPalette(); } },
    // Actions
    { id: 'act-new-goal', label: 'Submit New Goal', category: 'Actions', shortcut: 'N', action: () => { navigate('/goals?new=1'); closeCommandPalette(); } },
    { id: 'act-new-observation', label: 'Submit Observation', category: 'Actions', action: () => { navigate('/knowledge?submit=1'); closeCommandPalette(); } },
    { id: 'act-shortcuts', label: 'Show Keyboard Shortcuts', category: 'Actions', shortcut: '?', action: () => { useUI.getState().toggleShortcuts(); closeCommandPalette(); } },
    // Feature Flags
    ...flags.map((f) => ({
      id: `flag-${f.name}`,
      label: `${f.enabled ? 'Disable' : 'Enable'} ${f.name.replace(/_/g, ' ')}`,
      category: 'Feature Flags',
      action: () => { toggleFlag(f.name); closeCommandPalette(); },
    })),
  ];

  const filtered = query.trim()
    ? commands.filter((c) => c.label.toLowerCase().includes(query.toLowerCase()) || c.category.toLowerCase().includes(query.toLowerCase()))
    : commands;

  useEffect(() => {
    if (commandPaletteOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [commandPaletteOpen]);

  useEffect(() => { setSelectedIndex(0); }, [query]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setSelectedIndex((i) => Math.min(i + 1, filtered.length - 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setSelectedIndex((i) => Math.max(i - 1, 0)); }
    else if (e.key === 'Enter' && filtered[selectedIndex]) { filtered[selectedIndex].action(); }
    else if (e.key === 'Escape') { closeCommandPalette(); }
  }, [filtered, selectedIndex, closeCommandPalette]);

  if (!commandPaletteOpen) return null;

  const grouped = filtered.reduce<Record<string, Command[]>>((acc, cmd) => {
    (acc[cmd.category] = acc[cmd.category] || []).push(cmd);
    return acc;
  }, {});

  let flatIndex = 0;

  return (
    <div
      onClick={closeCommandPalette}
      style={{
        position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)',
        display: 'flex', alignItems: 'flex-start', justifyContent: 'center',
        paddingTop: '15vh', zIndex: 'var(--qe-z-command)' as unknown as number,
        animation: 'qe-fade-in 100ms ease',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: 560, maxHeight: '60vh', background: 'var(--qe-bg-raised)',
          border: '1px solid var(--qe-border-default)', borderRadius: 'var(--qe-radius-xl)',
          boxShadow: 'var(--qe-shadow-lg)', display: 'flex', flexDirection: 'column',
          animation: 'qe-slide-down 150ms ease', overflow: 'hidden',
        }}
      >
        <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--qe-border-subtle)' }}>
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type a command..."
            style={{
              width: '100%', padding: '8px 0', background: 'transparent', border: 'none',
              color: 'var(--qe-text-primary)', fontSize: 'var(--qe-text-md)', outline: 'none',
            }}
          />
        </div>
        <div style={{ overflow: 'auto', maxHeight: '50vh' }}>
          {filtered.length === 0 ? (
            <div style={{ padding: '24px', textAlign: 'center', color: 'var(--qe-text-muted)', fontSize: 'var(--qe-text-sm)' }}>
              No commands found
            </div>
          ) : (
            Object.entries(grouped).map(([category, cmds]) => (
              <div key={category}>
                <div style={{
                  padding: '8px 16px 4px', fontSize: 'var(--qe-text-xs)', color: 'var(--qe-text-muted)',
                  textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 600,
                }}>
                  {category}
                </div>
                {cmds.map((cmd) => {
                  const idx = flatIndex++;
                  return (
                    <button
                      key={cmd.id}
                      onClick={cmd.action}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      style={{
                        width: '100%', padding: '8px 16px', display: 'flex', alignItems: 'center',
                        justifyContent: 'space-between', background: idx === selectedIndex ? 'var(--qe-bg-hover)' : 'transparent',
                        border: 'none', cursor: 'pointer', color: 'var(--qe-text-primary)',
                        fontSize: 'var(--qe-text-sm)', textAlign: 'left',
                      }}
                    >
                      <span>{cmd.label}</span>
                      {cmd.shortcut && <Kbd>{cmd.shortcut}</Kbd>}
                    </button>
                  );
                })}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

// ── Keyboard Shortcuts Modal ──
export function ShortcutsModal() {
  const { shortcutsModalOpen, toggleShortcuts } = useUI();
  if (!shortcutsModalOpen) return null;

  const sections = [
    {
      title: 'Navigation',
      shortcuts: [
        { keys: 'G D', description: 'Go to Dashboard' },
        { keys: 'G G', description: 'Go to Goals' },
        { keys: 'G C', description: 'Go to Chat' },
        { keys: 'G K', description: 'Go to Knowledge' },
        { keys: 'G E', description: 'Go to Events' },
        { keys: 'G S', description: 'Go to Settings' },
      ],
    },
    {
      title: 'Actions',
      shortcuts: [
        { keys: `${navigator.platform.includes('Mac') ? '\u2318' : 'Ctrl'}+K`, description: 'Open command palette' },
        { keys: 'N', description: 'New goal' },
        { keys: '?', description: 'Show shortcuts' },
        { keys: 'Esc', description: 'Close modal / palette' },
      ],
    },
  ];

  return (
    <div
      onClick={toggleShortcuts}
      style={{
        position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        zIndex: 'var(--qe-z-modal)' as unknown as number, animation: 'qe-fade-in 100ms ease',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: 480, background: 'var(--qe-bg-raised)', border: '1px solid var(--qe-border-default)',
          borderRadius: 'var(--qe-radius-xl)', boxShadow: 'var(--qe-shadow-lg)',
          animation: 'qe-scale-in 150ms ease',
        }}
      >
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          padding: '14px 20px', borderBottom: '1px solid var(--qe-border-subtle)',
        }}>
          <span style={{ fontSize: 'var(--qe-text-md)', fontWeight: 600 }}>Keyboard Shortcuts</span>
          <button onClick={toggleShortcuts} style={{ color: 'var(--qe-text-muted)', cursor: 'pointer', background: 'none', border: 'none', fontSize: 16 }}>\u2715</button>
        </div>
        <div style={{ padding: '16px 20px' }}>
          {sections.map((section) => (
            <div key={section.title} style={{ marginBottom: 16 }}>
              <div style={{ fontSize: 'var(--qe-text-xs)', color: 'var(--qe-text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 600, marginBottom: 8 }}>
                {section.title}
              </div>
              {section.shortcuts.map((s) => (
                <div key={s.keys} style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  padding: '6px 0', fontSize: 'var(--qe-text-sm)',
                }}>
                  <span style={{ color: 'var(--qe-text-secondary)' }}>{s.description}</span>
                  <Kbd>{s.keys}</Kbd>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Global Keyboard Handler ──
export function useGlobalKeyboard() {
  const navigate = useNavigate();
  const { openCommandPalette, commandPaletteOpen } = useUI();
  const pendingKey = useRef<string | null>(null);
  const pendingTimer = useRef<number>(0);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      // Don't intercept if typing in input
      const tag = (e.target as HTMLElement).tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (commandPaletteOpen) return;

      // Cmd/Ctrl+K -> command palette
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        openCommandPalette();
        return;
      }

      // ? -> shortcuts
      if (e.key === '?' && !e.metaKey && !e.ctrlKey) {
        useUI.getState().toggleShortcuts();
        return;
      }

      // N -> new goal
      if (e.key === 'n' && !e.metaKey && !e.ctrlKey) {
        navigate('/goals?new=1');
        return;
      }

      // G + X chord navigation
      if (e.key === 'g' && !e.metaKey && !e.ctrlKey) {
        pendingKey.current = 'g';
        clearTimeout(pendingTimer.current);
        pendingTimer.current = window.setTimeout(() => { pendingKey.current = null; }, 500);
        return;
      }

      if (pendingKey.current === 'g') {
        pendingKey.current = null;
        clearTimeout(pendingTimer.current);
        const routes: Record<string, string> = { d: '/', g: '/goals', c: '/chat', k: '/knowledge', e: '/events', s: '/settings' };
        if (routes[e.key]) { navigate(routes[e.key]); }
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [navigate, openCommandPalette, commandPaletteOpen]);
}

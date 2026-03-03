// ── Question Engine OS — Layout Shell ──
import { NavLink, Outlet } from 'react-router-dom';
import { useUI } from '../store';
import { Kbd } from './primitives';

const NAV_ITEMS = [
  { to: '/', label: 'Dashboard', icon: '\u25A3' },
  { to: '/goals', label: 'Goals', icon: '\u25B6' },
  { to: '/chat', label: 'Chat', icon: '\u25C8' },
  { to: '/knowledge', label: 'Knowledge', icon: '\u25C7' },
  { to: '/memory', label: 'Memory', icon: '\u29BE' },
  { to: '/events', label: 'Events', icon: '\u25CC' },
  { to: '/scout', label: 'Scout', icon: '\u2605' },
  { to: '/harvest', label: 'Harvest', icon: '\u2740' },
  { to: '/arena', label: 'Arena', icon: '\u2694' },
  { to: '/settings', label: 'Settings', icon: '\u2699' },
];

export function Layout() {
  const { sidebarCollapsed, toggleSidebar, openCommandPalette } = useUI();
  const w = sidebarCollapsed ? 'var(--qe-sidebar-collapsed)' : 'var(--qe-sidebar-width)';

  return (
    <div style={{ display: 'flex', height: '100vh', width: '100vw', background: 'var(--qe-bg-root)' }}>
      {/* ── Sidebar ── */}
      <nav style={{
        width: w, minWidth: w, height: '100vh', background: 'var(--qe-bg-base)',
        borderRight: '1px solid var(--qe-border-subtle)', display: 'flex', flexDirection: 'column',
        transition: 'width 200ms ease, min-width 200ms ease', overflow: 'hidden',
      }}>
        {/* Logo */}
        <div style={{
          padding: sidebarCollapsed ? '14px 0' : '14px 16px', height: 'var(--qe-header-height)',
          display: 'flex', alignItems: 'center', gap: 10, borderBottom: '1px solid var(--qe-border-subtle)',
          justifyContent: sidebarCollapsed ? 'center' : 'flex-start',
        }}>
          <span style={{ fontSize: 18, color: 'var(--qe-accent-light)', fontWeight: 700, fontFamily: 'var(--qe-font-mono)' }}>
            QE
          </span>
          {!sidebarCollapsed && (
            <span style={{ fontSize: 'var(--qe-text-sm)', color: 'var(--qe-text-secondary)', fontWeight: 500 }}>
              Question Engine
            </span>
          )}
        </div>

        {/* Nav Items */}
        <div style={{ flex: 1, padding: '8px', display: 'flex', flexDirection: 'column', gap: 2, overflowY: 'auto' }}>
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to} to={item.to}
              style={({ isActive }) => ({
                display: 'flex', alignItems: 'center', gap: 10,
                padding: sidebarCollapsed ? '8px 0' : '8px 12px',
                borderRadius: 'var(--qe-radius-md)', textDecoration: 'none',
                color: isActive ? 'var(--qe-accent-light)' : 'var(--qe-text-secondary)',
                background: isActive ? 'var(--qe-accent-bg)' : 'transparent',
                fontSize: 'var(--qe-text-sm)', fontWeight: isActive ? 600 : 400,
                transition: 'all 100ms ease',
                justifyContent: sidebarCollapsed ? 'center' : 'flex-start',
              })}
            >
              <span style={{ fontSize: 16, width: 20, textAlign: 'center', flexShrink: 0 }}>{item.icon}</span>
              {!sidebarCollapsed && item.label}
            </NavLink>
          ))}
        </div>

        {/* Collapse Toggle */}
        <div style={{
          padding: '8px', borderTop: '1px solid var(--qe-border-subtle)',
          display: 'flex', justifyContent: 'center',
        }}>
          <button
            onClick={toggleSidebar}
            style={{
              padding: '6px 12px', borderRadius: 'var(--qe-radius-md)', cursor: 'pointer',
              color: 'var(--qe-text-muted)', fontSize: 14, background: 'none', border: 'none',
              transition: 'color 100ms',
            }}
            title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {sidebarCollapsed ? '\u276F' : '\u276E'}
          </button>
        </div>
      </nav>

      {/* ── Main Content ── */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        {/* Header */}
        <header style={{
          height: 'var(--qe-header-height)', display: 'flex', alignItems: 'center',
          justifyContent: 'space-between', padding: '0 20px',
          borderBottom: '1px solid var(--qe-border-subtle)', background: 'var(--qe-bg-base)',
          flexShrink: 0,
        }}>
          <div />
          <button
            onClick={openCommandPalette}
            style={{
              display: 'flex', alignItems: 'center', gap: 8, padding: '5px 12px',
              borderRadius: 'var(--qe-radius-md)', border: '1px solid var(--qe-border-default)',
              background: 'var(--qe-bg-input)', cursor: 'pointer', color: 'var(--qe-text-muted)',
              fontSize: 'var(--qe-text-sm)',
            }}
          >
            <span>\u2315</span>
            <span>Command</span>
            <Kbd>{navigator.platform.includes('Mac') ? '\u2318' : 'Ctrl'}+K</Kbd>
          </button>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <button
              onClick={() => useUI.getState().toggleShortcuts()}
              style={{ color: 'var(--qe-text-muted)', fontSize: 'var(--qe-text-sm)', cursor: 'pointer', background: 'none', border: 'none', padding: 4 }}
              title="Keyboard shortcuts"
            >
              <Kbd>?</Kbd>
            </button>
            <div style={{
              width: 28, height: 28, borderRadius: 'var(--qe-radius-full)',
              background: 'var(--qe-accent-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'var(--qe-accent-light)', fontSize: 'var(--qe-text-sm)', fontWeight: 700,
            }}>
              QE
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main style={{ flex: 1, overflow: 'auto', padding: '20px' }}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}

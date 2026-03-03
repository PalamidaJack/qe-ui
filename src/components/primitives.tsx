// ── Question Engine OS — Design Primitives ──
import { type ReactNode, type ButtonHTMLAttributes, type InputHTMLAttributes, useEffect } from 'react';

// ── Status Dot ──
export function StatusDot({ status, size = 8 }: { status: 'running' | 'idle' | 'error' | 'stopped' | 'success' | 'warning' | 'pending'; size?: number }) {
  const colors: Record<string, string> = {
    running: 'var(--qe-running)', success: 'var(--qe-success)', idle: 'var(--qe-warning)',
    error: 'var(--qe-error)', stopped: 'var(--qe-text-muted)', warning: 'var(--qe-warning)', pending: 'var(--qe-text-muted)',
  };
  const pulse = status === 'running';
  return (
    <span style={{
      display: 'inline-block', width: size, height: size, borderRadius: '50%',
      background: colors[status] || 'var(--qe-text-muted)', flexShrink: 0,
      animation: pulse ? 'qe-pulse 2s ease-in-out infinite' : undefined,
    }} />
  );
}

// ── Badge ──
export function Badge({ children, variant = 'default', size = 'sm' }: {
  children: ReactNode; variant?: 'default' | 'accent' | 'success' | 'warning' | 'error' | 'info'; size?: 'xs' | 'sm';
}) {
  const styles: Record<string, { bg: string; color: string }> = {
    default: { bg: 'var(--qe-bg-overlay)', color: 'var(--qe-text-secondary)' },
    accent: { bg: 'var(--qe-accent-bg)', color: 'var(--qe-accent-light)' },
    success: { bg: 'var(--qe-success-bg)', color: 'var(--qe-success)' },
    warning: { bg: 'var(--qe-warning-bg)', color: 'var(--qe-warning)' },
    error: { bg: 'var(--qe-error-bg)', color: 'var(--qe-error)' },
    info: { bg: 'var(--qe-info-bg)', color: 'var(--qe-info)' },
  };
  const s = styles[variant];
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', padding: size === 'xs' ? '1px 6px' : '2px 8px',
      borderRadius: 'var(--qe-radius-full)', background: s.bg, color: s.color,
      fontSize: size === 'xs' ? 'var(--qe-text-xs)' : 'var(--qe-text-sm)',
      fontWeight: 'var(--qe-weight-medium)' as unknown as number, lineHeight: 1.4,
      whiteSpace: 'nowrap',
    }}>
      {children}
    </span>
  );
}

// ── Button ──
interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  icon?: ReactNode;
}

export function Button({ variant = 'secondary', size = 'md', loading, icon, children, disabled, style, ...props }: ButtonProps) {
  const base: Record<string, React.CSSProperties> = {
    primary: { background: 'var(--qe-accent)', color: 'var(--qe-text-inverse)', fontWeight: 600 },
    secondary: { background: 'var(--qe-bg-overlay)', color: 'var(--qe-text-primary)', border: '1px solid var(--qe-border-default)' },
    ghost: { background: 'transparent', color: 'var(--qe-text-secondary)' },
    danger: { background: 'var(--qe-error-bg)', color: 'var(--qe-error)', border: '1px solid var(--qe-error-dim)' },
  };
  const sizes: Record<string, React.CSSProperties> = {
    sm: { padding: '4px 10px', fontSize: 'var(--qe-text-sm)' },
    md: { padding: '6px 14px', fontSize: 'var(--qe-text-base)' },
    lg: { padding: '8px 18px', fontSize: 'var(--qe-text-md)' },
  };
  return (
    <button {...props} disabled={disabled || loading} style={{
      display: 'inline-flex', alignItems: 'center', gap: '6px', borderRadius: 'var(--qe-radius-md)',
      cursor: disabled || loading ? 'not-allowed' : 'pointer', transition: 'all 150ms ease',
      opacity: disabled ? 0.5 : 1, whiteSpace: 'nowrap', border: 'none',
      ...base[variant], ...sizes[size], ...style,
    }}>
      {loading ? <Spinner size={14} /> : icon}
      {children}
    </button>
  );
}

// ── Spinner ──
export function Spinner({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" style={{ animation: 'qe-spin 1s linear infinite' }}>
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" opacity={0.2} />
      <path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

// ── Input ──
interface TextInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  error?: string;
  icon?: ReactNode;
}

export function TextInput({ label, hint, error, icon, style, ...props }: TextInputProps) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
      {label && <label style={{ fontSize: 'var(--qe-text-sm)', color: 'var(--qe-text-secondary)', fontWeight: 500 }}>{label}</label>}
      <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
        {icon && <span style={{ position: 'absolute', left: 10, color: 'var(--qe-text-muted)' }}>{icon}</span>}
        <input {...props} style={{
          width: '100%', padding: '7px 12px', paddingLeft: icon ? 34 : 12,
          background: 'var(--qe-bg-input)', border: `1px solid ${error ? 'var(--qe-error)' : 'var(--qe-border-default)'}`,
          borderRadius: 'var(--qe-radius-md)', color: 'var(--qe-text-primary)',
          fontSize: 'var(--qe-text-base)', outline: 'none', transition: 'border-color 100ms',
          ...style,
        }} />
      </div>
      {hint && !error && <span style={{ fontSize: 'var(--qe-text-xs)', color: 'var(--qe-text-muted)' }}>{hint}</span>}
      {error && <span style={{ fontSize: 'var(--qe-text-xs)', color: 'var(--qe-error)' }}>{error}</span>}
    </div>
  );
}

// ── Toggle ──
export function Toggle({ checked, onChange, label, disabled, description }: {
  checked: boolean; onChange: (val: boolean) => void; label?: string; disabled?: boolean; description?: string;
}) {
  return (
    <label style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', cursor: disabled ? 'not-allowed' : 'pointer', opacity: disabled ? 0.5 : 1 }}>
      <button
        role="switch"
        aria-checked={checked}
        onClick={() => !disabled && onChange(!checked)}
        style={{
          width: 36, height: 20, borderRadius: 10, padding: 2, flexShrink: 0,
          background: checked ? 'var(--qe-accent)' : 'var(--qe-bg-active)',
          border: 'none', cursor: disabled ? 'not-allowed' : 'pointer', position: 'relative',
          transition: 'background 150ms ease', marginTop: 1,
        }}
      >
        <span style={{
          display: 'block', width: 16, height: 16, borderRadius: '50%',
          background: 'white', transition: 'transform 150ms ease',
          transform: checked ? 'translateX(16px)' : 'translateX(0)',
        }} />
      </button>
      {(label || description) && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {label && <span style={{ fontSize: 'var(--qe-text-base)', color: 'var(--qe-text-primary)' }}>{label}</span>}
          {description && <span style={{ fontSize: 'var(--qe-text-xs)', color: 'var(--qe-text-muted)', lineHeight: 1.4 }}>{description}</span>}
        </div>
      )}
    </label>
  );
}

// ── Select ──
export function Select({ label, value, onChange, options, disabled }: {
  label?: string; value: string; onChange: (val: string) => void;
  options: { value: string; label: string }[]; disabled?: boolean;
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
      {label && <label style={{ fontSize: 'var(--qe-text-sm)', color: 'var(--qe-text-secondary)', fontWeight: 500 }}>{label}</label>}
      <select
        value={value} onChange={(e) => onChange(e.target.value)} disabled={disabled}
        style={{
          padding: '7px 12px', background: 'var(--qe-bg-input)', border: '1px solid var(--qe-border-default)',
          borderRadius: 'var(--qe-radius-md)', color: 'var(--qe-text-primary)',
          fontSize: 'var(--qe-text-base)', cursor: 'pointer',
        }}
      >
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </div>
  );
}

// ── Slider ──
export function Slider({ label, value, onChange, min = 0, max = 100, step = 1, unit, disabled }: {
  label?: string; value: number; onChange: (val: number) => void;
  min?: number; max?: number; step?: number; unit?: string; disabled?: boolean;
}) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
      {label && (
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <label style={{ fontSize: 'var(--qe-text-sm)', color: 'var(--qe-text-secondary)', fontWeight: 500 }}>{label}</label>
          <span style={{ fontSize: 'var(--qe-text-sm)', fontFamily: 'var(--qe-font-mono)', color: 'var(--qe-text-primary)' }}>
            {value}{unit || ''}
          </span>
        </div>
      )}
      <input
        type="range" min={min} max={max} step={step} value={value}
        onChange={(e) => onChange(Number(e.target.value))} disabled={disabled}
        style={{
          width: '100%', height: 4, appearance: 'none', background: `linear-gradient(to right, var(--qe-accent) ${pct}%, var(--qe-bg-active) ${pct}%)`,
          borderRadius: 2, cursor: disabled ? 'not-allowed' : 'pointer', outline: 'none',
        }}
      />
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--qe-text-xs)', color: 'var(--qe-text-muted)' }}>
        <span>{min}{unit || ''}</span>
        <span>{max}{unit || ''}</span>
      </div>
    </div>
  );
}

// ── Number Input ──
export function NumberInput({ label, value, onChange, min, max, step = 1, unit, disabled }: {
  label?: string; value: number; onChange: (val: number) => void;
  min?: number; max?: number; step?: number; unit?: string; disabled?: boolean;
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
      {label && <label style={{ fontSize: 'var(--qe-text-sm)', color: 'var(--qe-text-secondary)', fontWeight: 500 }}>{label}</label>}
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <input
          type="number" value={value} min={min} max={max} step={step} disabled={disabled}
          onChange={(e) => onChange(Number(e.target.value))}
          style={{
            width: 100, padding: '7px 12px', background: 'var(--qe-bg-input)',
            border: '1px solid var(--qe-border-default)', borderRadius: 'var(--qe-radius-md)',
            color: 'var(--qe-text-primary)', fontFamily: 'var(--qe-font-mono)',
            fontSize: 'var(--qe-text-base)',
          }}
        />
        {unit && <span style={{ fontSize: 'var(--qe-text-sm)', color: 'var(--qe-text-muted)' }}>{unit}</span>}
      </div>
    </div>
  );
}

// ── Card ──
export function Card({ children, title, actions, padding = true, style: extraStyle }: {
  children: ReactNode; title?: ReactNode; actions?: ReactNode; padding?: boolean; style?: React.CSSProperties;
}) {
  return (
    <div style={{
      background: 'var(--qe-bg-raised)', border: '1px solid var(--qe-border-subtle)',
      borderRadius: 'var(--qe-radius-lg)', overflow: 'hidden', ...extraStyle,
    }}>
      {title && (
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          padding: '10px 16px', borderBottom: '1px solid var(--qe-border-subtle)',
        }}>
          <div style={{ fontSize: 'var(--qe-text-sm)', fontWeight: 600, color: 'var(--qe-text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            {title}
          </div>
          {actions}
        </div>
      )}
      {padding ? <div style={{ padding: '16px' }}>{children}</div> : children}
    </div>
  );
}

// ── Stat Card ──
export function Stat({ label, value, unit, trend, variant }: {
  label: string; value: string | number; unit?: string; trend?: 'up' | 'down' | 'flat';
  variant?: 'default' | 'accent' | 'success' | 'warning' | 'error';
}) {
  const colors: Record<string, string> = {
    default: 'var(--qe-text-primary)', accent: 'var(--qe-accent-light)',
    success: 'var(--qe-success)', warning: 'var(--qe-warning)', error: 'var(--qe-error)',
  };
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <span style={{ fontSize: 'var(--qe-text-xs)', color: 'var(--qe-text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
        {label}
      </span>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
        <span style={{ fontSize: 'var(--qe-text-xl)', fontWeight: 700, fontFamily: 'var(--qe-font-mono)', color: colors[variant || 'default'] }}>
          {value}
        </span>
        {unit && <span style={{ fontSize: 'var(--qe-text-xs)', color: 'var(--qe-text-muted)' }}>{unit}</span>}
        {trend && <span style={{ fontSize: 'var(--qe-text-xs)', color: trend === 'up' ? 'var(--qe-success)' : trend === 'down' ? 'var(--qe-error)' : 'var(--qe-text-muted)' }}>
          {trend === 'up' ? '\u2191' : trend === 'down' ? '\u2193' : '\u2192'}
        </span>}
      </div>
    </div>
  );
}

// ── Empty State ──
export function EmptyState({ icon, title, description, action }: {
  icon?: string; title: string; description?: string; action?: ReactNode;
}) {
  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      padding: '48px 24px', textAlign: 'center', gap: 12,
    }}>
      {icon && <span style={{ fontSize: 32, opacity: 0.4 }}>{icon}</span>}
      <span style={{ fontSize: 'var(--qe-text-md)', fontWeight: 600, color: 'var(--qe-text-secondary)' }}>{title}</span>
      {description && <span style={{ fontSize: 'var(--qe-text-sm)', color: 'var(--qe-text-muted)', maxWidth: 400 }}>{description}</span>}
      {action}
    </div>
  );
}

// ── Loading State ──
export function LoadingState({ message = 'Loading...' }: { message?: string }) {
  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      padding: '48px 24px', gap: 12,
    }}>
      <Spinner size={24} />
      <span style={{ fontSize: 'var(--qe-text-sm)', color: 'var(--qe-text-muted)' }}>{message}</span>
    </div>
  );
}

// ── Error State ──
export function ErrorState({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      padding: '48px 24px', gap: 12,
    }}>
      <span style={{ fontSize: 32, opacity: 0.5 }}>!</span>
      <span style={{ fontSize: 'var(--qe-text-md)', color: 'var(--qe-error)', fontWeight: 500 }}>Something went wrong</span>
      <span style={{ fontSize: 'var(--qe-text-sm)', color: 'var(--qe-text-muted)', maxWidth: 400, textAlign: 'center' }}>{message}</span>
      {onRetry && <Button variant="secondary" size="sm" onClick={onRetry}>Retry</Button>}
    </div>
  );
}

// ── Confidence Bar ──
export function ConfidenceBar({ value, size = 'sm' }: { value: number; size?: 'xs' | 'sm' | 'md' }) {
  const h = size === 'xs' ? 3 : size === 'sm' ? 5 : 8;
  const color = value >= 0.8 ? 'var(--qe-success)' : value >= 0.5 ? 'var(--qe-warning)' : 'var(--qe-error)';
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <div style={{ flex: 1, height: h, background: 'var(--qe-bg-active)', borderRadius: h / 2, overflow: 'hidden' }}>
        <div style={{ width: `${value * 100}%`, height: '100%', background: color, borderRadius: h / 2, transition: 'width 300ms ease' }} />
      </div>
      <span style={{ fontSize: 'var(--qe-text-xs)', fontFamily: 'var(--qe-font-mono)', color: 'var(--qe-text-secondary)', minWidth: 32, textAlign: 'right' }}>
        {(value * 100).toFixed(0)}%
      </span>
    </div>
  );
}

// ── Tabs ──
export function Tabs({ tabs, active, onChange }: {
  tabs: { id: string; label: string; count?: number }[]; active: string; onChange: (id: string) => void;
}) {
  return (
    <div style={{
      display: 'flex', gap: 0, borderBottom: '1px solid var(--qe-border-subtle)',
    }}>
      {tabs.map((tab) => (
        <button
          key={tab.id} onClick={() => onChange(tab.id)}
          style={{
            padding: '8px 16px', fontSize: 'var(--qe-text-sm)', fontWeight: 500,
            color: active === tab.id ? 'var(--qe-accent-light)' : 'var(--qe-text-muted)',
            borderBottom: active === tab.id ? '2px solid var(--qe-accent)' : '2px solid transparent',
            transition: 'all 150ms ease', display: 'flex', alignItems: 'center', gap: 6,
            background: 'none', cursor: 'pointer',
          }}
        >
          {tab.label}
          {tab.count !== undefined && (
            <span style={{
              fontSize: 'var(--qe-text-xs)', padding: '0 5px', borderRadius: 'var(--qe-radius-full)',
              background: active === tab.id ? 'var(--qe-accent-bg)' : 'var(--qe-bg-overlay)',
              color: active === tab.id ? 'var(--qe-accent-light)' : 'var(--qe-text-muted)',
            }}>
              {tab.count}
            </span>
          )}
        </button>
      ))}
    </div>
  );
}

// ── Modal ──
export function Modal({ open, onClose, title, children, width = 520, actions }: {
  open: boolean; onClose: () => void; title: string; children: ReactNode; width?: number; actions?: ReactNode;
}) {
  if (!open) return null;
  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', display: 'flex',
        alignItems: 'center', justifyContent: 'center', zIndex: 'var(--qe-z-modal)' as unknown as number,
        animation: 'qe-fade-in 150ms ease',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: 'var(--qe-bg-raised)', border: '1px solid var(--qe-border-default)',
          borderRadius: 'var(--qe-radius-xl)', width, maxWidth: '90vw', maxHeight: '80vh',
          display: 'flex', flexDirection: 'column', animation: 'qe-scale-in 200ms ease',
          boxShadow: 'var(--qe-shadow-lg)',
        }}
      >
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          padding: '14px 20px', borderBottom: '1px solid var(--qe-border-subtle)',
        }}>
          <span style={{ fontSize: 'var(--qe-text-md)', fontWeight: 600 }}>{title}</span>
          <button onClick={onClose} style={{ color: 'var(--qe-text-muted)', fontSize: 18, cursor: 'pointer', background: 'none', border: 'none', padding: 4 }}>
            \u2715
          </button>
        </div>
        <div style={{ padding: '20px', overflow: 'auto', flex: 1 }}>{children}</div>
        {actions && (
          <div style={{
            display: 'flex', justifyContent: 'flex-end', gap: 8, padding: '14px 20px',
            borderTop: '1px solid var(--qe-border-subtle)',
          }}>
            {actions}
          </div>
        )}
      </div>
    </div>
  );
}

// ── Toast Container ──
export function ToastContainer() {
  const { activeToasts, removeToast } = useUI();
  return (
    <div style={{
      position: 'fixed', bottom: 16, right: 16, display: 'flex', flexDirection: 'column',
      gap: 8, zIndex: 'var(--qe-z-toast)' as unknown as number, pointerEvents: 'none',
    }}>
      {activeToasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} onDismiss={() => removeToast(toast.id)} />
      ))}
    </div>
  );
}

function ToastItem({ toast, onDismiss }: { toast: import('../store').Toast; onDismiss: () => void }) {
  useEffect(() => {
    const t = setTimeout(onDismiss, toast.duration || 4000);
    return () => clearTimeout(t);
  }, []);
  const colors: Record<string, string> = {
    success: 'var(--qe-success)', error: 'var(--qe-error)', warning: 'var(--qe-warning)', info: 'var(--qe-info)',
  };
  return (
    <div style={{
      padding: '10px 16px', borderRadius: 'var(--qe-radius-md)',
      background: 'var(--qe-bg-overlay)', border: `1px solid ${colors[toast.type]}`,
      color: 'var(--qe-text-primary)', fontSize: 'var(--qe-text-sm)',
      display: 'flex', alignItems: 'center', gap: 8, pointerEvents: 'auto',
      animation: 'qe-slide-up 200ms ease', boxShadow: 'var(--qe-shadow-md)', maxWidth: 380,
    }}>
      <span style={{ color: colors[toast.type], fontWeight: 600 }}>
        {toast.type === 'success' ? '\u2713' : toast.type === 'error' ? '!' : toast.type === 'warning' ? '\u26A0' : 'i'}
      </span>
      <span style={{ flex: 1 }}>{toast.message}</span>
      <button onClick={onDismiss} style={{ color: 'var(--qe-text-muted)', cursor: 'pointer', background: 'none', border: 'none', padding: 2 }}>\u2715</button>
    </div>
  );
}

// need the store import for ToastContainer
import { useUI } from '../store';

// ── SearchInput ──
export function SearchInput({ value, onChange, placeholder = 'Search...', style: extraStyle }: {
  value: string; onChange: (val: string) => void; placeholder?: string; style?: React.CSSProperties;
}) {
  return (
    <div style={{ position: 'relative', ...extraStyle }}>
      <span style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--qe-text-muted)', fontSize: 14 }}>
        \u2315
      </span>
      <input
        value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder}
        style={{
          width: '100%', padding: '7px 12px 7px 30px',
          background: 'var(--qe-bg-input)', border: '1px solid var(--qe-border-default)',
          borderRadius: 'var(--qe-radius-md)', color: 'var(--qe-text-primary)',
          fontSize: 'var(--qe-text-sm)', outline: 'none',
        }}
      />
      {value && (
        <button
          onClick={() => onChange('')}
          style={{ position: 'absolute', right: 8, top: '50%', transform: 'translateY(-50%)', color: 'var(--qe-text-muted)', cursor: 'pointer', background: 'none', border: 'none', fontSize: 12, padding: 2 }}
        >
          \u2715
        </button>
      )}
    </div>
  );
}

// ── Progress Bar ──
export function ProgressBar({ value, max = 100, color, height = 6 }: {
  value: number; max?: number; color?: string; height?: number;
}) {
  const pct = Math.min(100, (value / max) * 100);
  return (
    <div style={{ width: '100%', height, background: 'var(--qe-bg-active)', borderRadius: height / 2, overflow: 'hidden' }}>
      <div style={{
        width: `${pct}%`, height: '100%',
        background: color || 'var(--qe-accent)',
        borderRadius: height / 2, transition: 'width 300ms ease',
      }} />
    </div>
  );
}

// ── Kbd ──
export function Kbd({ children }: { children: ReactNode }) {
  return (
    <kbd style={{
      display: 'inline-flex', alignItems: 'center', padding: '1px 5px',
      background: 'var(--qe-bg-overlay)', border: '1px solid var(--qe-border-default)',
      borderRadius: 'var(--qe-radius-sm)', fontSize: 'var(--qe-text-xs)',
      fontFamily: 'var(--qe-font-mono)', color: 'var(--qe-text-secondary)',
      lineHeight: 1.6,
    }}>
      {children}
    </kbd>
  );
}

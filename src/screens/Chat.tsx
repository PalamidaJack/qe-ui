// ── Question Engine OS — Chat Screen ──
import { useState, useRef, useEffect } from 'react';
import { useChat } from '../store';
import { Badge, Spinner } from '../components/primitives';
import type { ChatMessage } from '../types';

export default function Chat() {
  const { messages, sending, send } = useChat();
  const [input, setInput] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);
  useEffect(() => { inputRef.current?.focus(); }, []);

  const handleSend = () => {
    if (!input.trim() || sending) return;
    send(input.trim());
    setInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - var(--qe-header-height) - 40px)', maxWidth: 800, margin: '0 auto', width: '100%' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <div>
          <h1 style={{ fontSize: 'var(--qe-text-xl)', fontWeight: 700, margin: 0 }}>Chat</h1>
          <p style={{ fontSize: 'var(--qe-text-sm)', color: 'var(--qe-text-muted)', margin: '2px 0 0' }}>
            Conversational interface with cognitive tools
          </p>
        </div>
        <Badge variant="success">Connected</Badge>
      </div>

      {/* Messages */}
      <div style={{ flex: 1, overflow: 'auto', display: 'flex', flexDirection: 'column', gap: 16, paddingBottom: 8 }}>
        {messages.length === 0 && (
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12 }}>
            <span style={{ fontSize: 40, opacity: 0.3 }}>{'\u25C8'}</span>
            <span style={{ fontSize: 'var(--qe-text-md)', color: 'var(--qe-text-muted)' }}>Start a conversation</span>
            <span style={{ fontSize: 'var(--qe-text-sm)', color: 'var(--qe-text-muted)', maxWidth: 400, textAlign: 'center' }}>
              Ask questions about the knowledge base, submit observations, or get insights from the cognitive engine.
            </span>
          </div>
        )}
        {messages.map((msg) => <MessageBubble key={msg.id} message={msg} />)}
        {sending && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '12px 16px' }}>
            <Spinner size={14} />
            <span style={{ fontSize: 'var(--qe-text-sm)', color: 'var(--qe-text-muted)' }}>Thinking...</span>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div style={{
        display: 'flex', gap: 8, padding: '12px 0', borderTop: '1px solid var(--qe-border-subtle)',
      }}>
        <textarea
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask a question, share an observation..."
          rows={1}
          style={{
            flex: 1, padding: '10px 14px', background: 'var(--qe-bg-input)',
            border: '1px solid var(--qe-border-default)', borderRadius: 'var(--qe-radius-lg)',
            color: 'var(--qe-text-primary)', fontSize: 'var(--qe-text-base)',
            resize: 'none', outline: 'none', fontFamily: 'var(--qe-font-sans)',
            minHeight: 42, maxHeight: 120,
          }}
        />
        <button
          onClick={handleSend}
          disabled={!input.trim() || sending}
          style={{
            padding: '10px 18px', background: input.trim() ? 'var(--qe-accent)' : 'var(--qe-bg-overlay)',
            color: input.trim() ? 'var(--qe-text-inverse)' : 'var(--qe-text-muted)',
            borderRadius: 'var(--qe-radius-lg)', fontWeight: 600, fontSize: 'var(--qe-text-sm)',
            cursor: input.trim() && !sending ? 'pointer' : 'not-allowed', border: 'none',
            transition: 'all 150ms ease',
          }}
        >
          Send
        </button>
      </div>
    </div>
  );
}

function MessageBubble({ message }: { message: ChatMessage }) {
  const isUser = message.role === 'user';
  return (
    <div style={{
      display: 'flex', flexDirection: 'column', gap: 6,
      alignSelf: isUser ? 'flex-end' : 'flex-start',
      maxWidth: '85%', animation: 'qe-slide-up 200ms ease',
    }}>
      <div style={{
        padding: '12px 16px', borderRadius: 'var(--qe-radius-lg)',
        background: isUser ? 'var(--qe-accent-bg)' : 'var(--qe-bg-raised)',
        border: `1px solid ${isUser ? 'var(--qe-accent-dim)' : 'var(--qe-border-subtle)'}`,
      }}>
        {/* Tool calls */}
        {message.tool_calls && message.tool_calls.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginBottom: 8 }}>
            {message.tool_calls.map((tc, i) => (
              <Badge key={i} variant="info" size="xs">
                {tc.name}: {tc.result_preview}
              </Badge>
            ))}
          </div>
        )}
        {/* Content */}
        <div style={{
          fontSize: 'var(--qe-text-sm)', lineHeight: 1.65, color: 'var(--qe-text-primary)',
          whiteSpace: 'pre-wrap', wordBreak: 'break-word',
        }}>
          {renderMarkdownLite(message.content)}
        </div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '0 4px' }}>
        <span style={{ fontSize: 'var(--qe-text-xs)', color: 'var(--qe-text-muted)' }}>
          {new Date(message.timestamp).toLocaleTimeString()}
        </span>
        {message.cognitive_process_used && (
          <Badge variant="accent" size="xs">cognitive</Badge>
        )}
      </div>
    </div>
  );
}

function renderMarkdownLite(text: string): React.ReactNode[] {
  return text.split('\n').map((line, i) => {
    // Bold
    let processed: React.ReactNode = line.replace(/\*\*(.+?)\*\*/g, '\u0000BOLD:$1\u0000');
    // Simple table detection
    if (line.startsWith('|') && line.endsWith('|')) {
      return (
        <div key={i} style={{ fontFamily: 'var(--qe-font-mono)', fontSize: 'var(--qe-text-xs)', padding: '1px 0' }}>
          {line}
        </div>
      );
    }
    // Numbered list
    const listMatch = line.match(/^(\d+)\.\s\*\*(.+?)\*\*\s*(.*)$/);
    if (listMatch) {
      return (
        <div key={i} style={{ padding: '2px 0', display: 'flex', gap: 6 }}>
          <span style={{ color: 'var(--qe-accent-light)', fontWeight: 600, minWidth: 16 }}>{listMatch[1]}.</span>
          <span><strong>{listMatch[2]}</strong> {listMatch[3]}</span>
        </div>
      );
    }
    // Regular bold substitution
    if (typeof processed === 'string' && processed.includes('\u0000')) {
      const parts = processed.split('\u0000').map((part, j) => {
        if (part.startsWith('BOLD:')) return <strong key={j}>{part.slice(5)}</strong>;
        return part;
      });
      return <div key={i} style={{ padding: '1px 0' }}>{parts}</div>;
    }
    return <div key={i} style={{ padding: '1px 0', minHeight: line === '' ? 8 : undefined }}>{line || '\u00A0'}</div>;
  });
}

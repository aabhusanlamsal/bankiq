'use client';

import React, { useRef, useEffect } from 'react';
import { suggestQueries } from '@/lib/sqlGenerator';

interface QueryInputProps {
  value: string;
  onChange: (val: string) => void;
  onSubmit: () => void;
  loading: boolean;
}

const suggestions = suggestQueries().slice(0, 5);

export default function QueryInput({ value, onChange, onSubmit, loading }: QueryInputProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-resize textarea
  useEffect(() => {
    const ta = textareaRef.current;
    if (ta) {
      ta.style.height = 'auto';
      ta.style.height = `${Math.min(ta.scrollHeight, 140)}px`;
    }
  }, [value]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (!loading && value.trim()) onSubmit();
    }
  };

  const handleSuggestion = (s: string) => {
    onChange(s);
    textareaRef.current?.focus();
  };

  return (
    <div className="query-panel">
      <div className="query-panel-header">
        <div className="query-panel-title">🔍 Natural Language Query</div>
        <div className="ai-badge">⚡ AI-Powered SQL</div>
        <div className="ai-badge" style={{ background: 'rgba(0,229,176,0.08)', borderColor: 'rgba(0,229,176,0.2)', color: 'var(--accent-green)' }}>
          🔒 Read-Only
        </div>
      </div>

      <div className="query-input-wrapper">
        <span className="query-input-icon">💬</span>
        <textarea
          id="query-input"
          ref={textareaRef}
          className="query-input"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder='Ask anything... e.g. "Show top 5 branches with highest loan amount"'
          rows={1}
          disabled={loading}
        />
      </div>

      <div className="query-actions">
        <div className="suggestions-row">
          {suggestions.map((s) => (
            <button
              key={s}
              id={`suggestion-${s.replace(/\s+/g, '-').toLowerCase()}`}
              className="suggestion-chip"
              onClick={() => handleSuggestion(s)}
              disabled={loading}
              type="button"
            >
              {s}
            </button>
          ))}
        </div>

        <button
          id="run-query-btn"
          className="btn btn-primary"
          onClick={onSubmit}
          disabled={loading || !value.trim()}
          type="button"
          style={{ minWidth: 120, flexShrink: 0 }}
        >
          {loading ? (
            <>
              <span className="spinner" />
              Analyzing...
            </>
          ) : (
            <>
              ▶ Run Query
            </>
          )}
        </button>
      </div>

      <div style={{ marginTop: 10, fontSize: '0.72rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
        💡 <strong style={{ color: 'var(--text-secondary)' }}>Tip:</strong> Press <kbd style={{
          padding: '1px 5px', background: 'var(--bg-card)', border: '1px solid var(--border)',
          borderRadius: 3, fontFamily: 'monospace', fontSize: '0.7rem'
        }}>Enter</kbd> to run query, <kbd style={{
          padding: '1px 5px', background: 'var(--bg-card)', border: '1px solid var(--border)',
          borderRadius: 3, fontFamily: 'monospace', fontSize: '0.7rem'
        }}>Shift+Enter</kbd> for new line.
        Only SELECT queries are allowed.
      </div>
    </div>
  );
}

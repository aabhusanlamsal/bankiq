'use client';

import React, { useState } from 'react';

interface SqlViewerProps {
  sql: string;
  explanation: string;
  interpretedIntent: string;
  visualizationType: string;
  rowCount?: number;
  reportReady?: boolean;
  powerBiReady?: boolean;
}

export default function SqlViewer({
  sql, explanation, interpretedIntent,
  visualizationType, rowCount, reportReady, powerBiReady,
}: SqlViewerProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(sql);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="sql-viewer fade-in">
      {/* Intent */}
      <div style={{
        padding: '10px 14px',
        background: 'rgba(79,123,255,0.06)',
        border: '1px solid rgba(79,123,255,0.12)',
        borderRadius: 8,
        marginBottom: 14,
        fontSize: '0.82rem',
        color: 'var(--text-secondary)',
      }}>
        <strong style={{ color: 'var(--accent-blue)' }}>🎯 Intent:</strong> {interpretedIntent}
      </div>

      {/* Meta chips */}
      <div className="sql-meta">
        <div className="meta-chip green">✅ Read-Only SELECT</div>
        <div className="meta-chip blue">📊 {visualizationType.replace('_', ' ').toUpperCase()}</div>
        {rowCount !== undefined && (
          <div className="meta-chip gold">📋 {rowCount} rows</div>
        )}
        {reportReady && <div className="meta-chip green">📄 Report Ready</div>}
        {powerBiReady && <div className="meta-chip gold">⚡ Power BI Ready</div>}
      </div>

      {/* SQL block */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
        <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
          Generated SQL (MySQL)
        </div>
        <button
          id="copy-sql-btn"
          className="btn btn-ghost"
          onClick={handleCopy}
          type="button"
          style={{ fontSize: '0.75rem', padding: '4px 10px' }}
        >
          {copied ? '✓ Copied!' : '📋 Copy'}
        </button>
      </div>

      <div className="sql-code-block">
        <pre>{sql}</pre>
      </div>

      {/* Explanation */}
      <div className="sql-explanation">
        <strong style={{ color: 'var(--text-secondary)' }}>💡 Explanation:</strong>{' '}{explanation}
      </div>

      {/* Power BI note */}
      {powerBiReady && (
        <div className="powerbi-row" style={{ marginTop: 14 }}>
          <span>⚡</span>
          <span>
            This output is structured for <strong>Power BI</strong> ingestion via Direct MySQL connection,
            REST API, or scheduled CSV/Azure export.
          </span>
        </div>
      )}
    </div>
  );
}

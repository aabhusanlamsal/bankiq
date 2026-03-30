'use client';

import React from 'react';

type DbRow = Record<string, unknown>;

interface ResultsTableProps {
  rows: DbRow[];
  columns: string[];
}

const STATUS_COLUMNS = ['kyc_status', 'status', 'risk_level'];
const NUM_COLUMNS_HINT = ['amount', 'balance', 'total', 'loan', 'rate', 'count', 'avg'];
const MASKED_COLS = ['account_id'];

function isNumericCol(col: string): boolean {
  const lower = col.toLowerCase();
  return NUM_COLUMNS_HINT.some(h => lower.includes(h));
}

function isMaskedCol(col: string): boolean {
  return MASKED_COLS.includes(col.toLowerCase());
}

function isStatusCol(col: string): boolean {
  return STATUS_COLUMNS.includes(col.toLowerCase());
}

function getStatusClass(val: string): string {
  const lower = String(val).toLowerCase();
  if (['verified', 'active', 'low'].includes(lower)) return 'verified';
  if (['pending', 'medium'].includes(lower)) return 'pending';
  if (['rejected', 'defaulted', 'high'].includes(lower)) return 'rejected';
  if (lower === 'closed') return 'closed';
  return '';
}

function formatCellValue(val: unknown, col: string): React.ReactNode {
  if (val === null || val === undefined) return <span style={{ color: 'var(--text-muted)' }}>—</span>;

  if (isStatusCol(col)) {
    const cls = getStatusClass(String(val));
    return <span className={`status-pill ${cls}`}>{String(val)}</span>;
  }

  if (typeof val === 'number') {
    const lower = col.toLowerCase();
    if (lower.includes('rate')) return `${val.toFixed(2)}%`;
    if (lower.includes('amount') || lower.includes('balance') || lower.includes('loan') || lower.includes('total')) {
      return `NPR ${val.toLocaleString('en-IN')}`;
    }
    return val.toLocaleString();
  }

  return String(val);
}

function formatColHeader(col: string): string {
  return col
    .replace(/_/g, ' ')
    .replace(/\b\w/g, c => c.toUpperCase());
}

export default function ResultsTable({ rows, columns }: ResultsTableProps) {
  if (rows.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">📭</div>
        <div className="empty-title">No Results</div>
        <div className="empty-desc">The query returned 0 rows.</div>
      </div>
    );
  }

  return (
    <div className="table-wrapper">
      <table className="data-table" id="results-data-table">
        <thead>
          <tr>
            <th style={{ width: 40 }}>#</th>
            {columns.map(col => (
              <th key={col}>{formatColHeader(col)}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, idx) => (
            <tr key={idx} className="fade-in" style={{ animationDelay: `${idx * 20}ms` }}>
              <td style={{ color: 'var(--text-muted)', fontSize: '0.72rem' }}>{idx + 1}</td>
              {columns.map(col => {
                const val = row[col];
                const numClass = (typeof val === 'number' && isNumericCol(col)) ? 'num' : '';
                const maskedClass = isMaskedCol(col) ? 'masked' : '';
                return (
                  <td
                    key={col}
                    className={`${numClass} ${maskedClass}`.trim()}
                  >
                    {formatCellValue(val, col)}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

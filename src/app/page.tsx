'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Sidebar from '@/components/Sidebar';
import KpiCards from '@/components/KpiCards';
import QueryInput from '@/components/QueryInput';
import ResultsTable from '@/components/ResultsTable';
import ChartViewer from '@/components/ChartViewer';
import SqlViewer from '@/components/SqlViewer';
import { downloadCsv, downloadExcel } from '@/lib/exportUtils';

type DbRow = Record<string, unknown>;

interface QueryResult {
  user_query: string;
  interpreted_intent: string;
  sql_query: string;
  explanation: string;
  visualization_suggestion: 'table' | 'bar_chart' | 'line_chart' | 'pie_chart';
  download_formats: string[];
  report_ready: boolean;
  power_bi_ready: boolean;
  results: DbRow[];
  row_count: number;
  columns: string[];
  executed_at: string;
  error?: string;
}

interface KpiData {
  total_customers?: number;
  verified_customers?: number;
  total_accounts?: number;
  total_balance?: number;
  total_transactions?: number;
  total_txn_volume?: number;
  total_loans?: number;
  total_loan_amount?: number;
  active_loans?: number;
  defaulted_loans?: number;
  [key: string]: unknown;
}

type TabType = 'table' | 'chart' | 'sql';

export default function DashboardPage() {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<QueryResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<TabType>('table');
  const [recentQueries, setRecentQueries] = useState<string[]>([]);
  const [kpiData, setKpiData] = useState<KpiData | undefined>(undefined);
  const [kpiLoading, setKpiLoading] = useState(true);

  // Load KPI overview on mount
  useEffect(() => {
    const loadKpi = async () => {
      setKpiLoading(true);
      try {
        const res = await fetch('/api/query', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ query: 'KPI overview dashboard summary' }),
        });
        const data = await res.json();
        if (data.results?.[0]) {
          setKpiData(data.results[0] as KpiData);
        }
      } catch {
        // KPIs failed silently
      } finally {
        setKpiLoading(false);
      }
    };
    loadKpi();
  }, []);

  const runQuery = useCallback(async (q?: string) => {
    const queryText = (q ?? query).trim();
    if (!queryText) return;

    setLoading(true);
    setError(null);
    setResult(null);
    setActiveTab('table');

    try {
      const res = await fetch('/api/query', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: queryText }),
      });

      const data: QueryResult = await res.json();

      if (data.error) {
        setError(data.error);
      } else {
        setResult(data);
        // Auto-switch to chart tab if visualization is recommended
        if (data.visualization_suggestion !== 'table') {
          setActiveTab('chart');
        }
        // Track in recent queries
        setRecentQueries(prev => [queryText, ...prev.filter(q => q !== queryText)].slice(0, 8));
      }
    } catch {
      setError('Failed to connect to the analysis engine. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [query]);

  const handleQuickQuery = (q: string) => {
    setQuery(q);
    runQuery(q);
  };

  const handleDownloadCsv = () => {
    if (result?.results) {
      downloadCsv(result.results, `bankiq_${Date.now()}.csv`);
    }
  };

  const handleDownloadExcel = () => {
    if (result?.results) {
      downloadExcel(result.results, `bankiq_${Date.now()}.xlsx`);
    }
  };

  return (
    <div className="app-shell">
      <Sidebar onQuickQuery={handleQuickQuery} recentQueries={recentQueries} />

      <main className="main-content">
        {/* Top Bar */}
        <div className="top-bar">
          <div>
            <h1 className="page-title">AI Banking Analyst</h1>
            <div className="page-subtitle">
              Convert natural language to safe MySQL · Real-time visualization · Power BI ready
            </div>
          </div>
          <div className="top-bar-actions">
            <div style={{
              display: 'flex', alignItems: 'center', gap: 6,
              padding: '6px 12px', background: 'rgba(0,229,176,0.06)',
              border: '1px solid rgba(0,229,176,0.15)', borderRadius: 8,
              fontSize: '0.72rem', color: 'var(--accent-green)',
            }}>
              <div className="status-dot" />
              Live · Secure
            </div>
            <div style={{
              fontSize: '0.72rem', color: 'var(--text-muted)',
              padding: '6px 12px', background: 'var(--bg-card)',
              border: '1px solid var(--border)', borderRadius: 8,
            }}>
              🕐 {new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}
            </div>
          </div>
        </div>

        {/* KPI Cards */}
        <KpiCards data={kpiData} loading={kpiLoading} />

        {/* Query Input */}
        <QueryInput
          value={query}
          onChange={setQuery}
          onSubmit={() => runQuery()}
          loading={loading}
        />

        {/* Error Banner */}
        {error && (
          <div className="error-banner fade-in">
            <span className="error-icon">🚫</span>
            <div className="error-text">
              <strong>Query Rejected:</strong> {error}
            </div>
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="results-panel">
            <div className="loading-state">
              <div className="spinner" />
              <div style={{ marginTop: 14, fontWeight: 600, color: 'var(--text-secondary)' }}>
                Analyzing query...
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 6 }}>
                Generating SQL · Validating security · Executing query
              </div>
            </div>
          </div>
        )}

        {/* Results Panel */}
        {!loading && result && (
          <div className="results-panel fade-in">
            {/* Results Header */}
            <div className="results-header">
              <div className="results-meta">
                <div className="results-title">Query Results</div>
                <div className="results-count">{result.row_count} rows</div>
                {result.report_ready && (
                  <div className="results-count" style={{ background: 'rgba(245,200,66,0.08)', borderColor: 'rgba(245,200,66,0.2)', color: 'var(--accent-gold)' }}>
                    📄 Report Ready
                  </div>
                )}
              </div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                Executed: {new Date(result.executed_at).toLocaleTimeString()}
              </div>
            </div>

            {/* Tab Bar */}
            <div className="tab-bar">
              <button
                id="tab-table"
                className={`tab ${activeTab === 'table' ? 'active' : ''}`}
                onClick={() => setActiveTab('table')}
                type="button"
              >
                📋 Table
              </button>
              {result.visualization_suggestion !== 'table' && (
                <button
                  id="tab-chart"
                  className={`tab ${activeTab === 'chart' ? 'active' : ''}`}
                  onClick={() => setActiveTab('chart')}
                  type="button"
                >
                  {result.visualization_suggestion === 'bar_chart' && '📊'}
                  {result.visualization_suggestion === 'line_chart' && '📈'}
                  {result.visualization_suggestion === 'pie_chart' && '🥧'}
                  {' '}Chart
                </button>
              )}
              <button
                id="tab-sql"
                className={`tab ${activeTab === 'sql' ? 'active' : ''}`}
                onClick={() => setActiveTab('sql')}
                type="button"
              >
                🔧 SQL
              </button>
            </div>

            {/* Tab Content */}
            {activeTab === 'table' && (
              <ResultsTable rows={result.results} columns={result.columns} />
            )}

            {activeTab === 'chart' && (
              <ChartViewer
                rows={result.results}
                columns={result.columns}
                chartType={result.visualization_suggestion}
                title={result.interpreted_intent}
              />
            )}

            {activeTab === 'sql' && (
              <SqlViewer
                sql={result.sql_query}
                explanation={result.explanation}
                interpretedIntent={result.interpreted_intent}
                visualizationType={result.visualization_suggestion}
                rowCount={result.row_count}
                reportReady={result.report_ready}
                powerBiReady={result.power_bi_ready}
              />
            )}

            {/* Download Bar */}
            <div className="download-bar">
              <div className="download-info">
                <strong>{result.user_query}</strong>
                {' '}· {result.row_count} rows · Power BI {result.power_bi_ready ? '✅' : '❌'}
              </div>
              <div className="download-buttons">
                <button
                  id="download-csv-btn"
                  className="btn btn-secondary"
                  onClick={handleDownloadCsv}
                  type="button"
                  style={{ fontSize: '0.78rem' }}
                >
                  ⬇ CSV
                </button>
                <button
                  id="download-excel-btn"
                  className="btn btn-green"
                  onClick={handleDownloadExcel}
                  type="button"
                  style={{ fontSize: '0.78rem' }}
                >
                  ⬇ Excel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Welcome State (no query yet) */}
        {!loading && !result && !error && (
          <div className="results-panel">
            <div className="empty-state">
              <div className="empty-icon">🏦</div>
              <div className="empty-title">Welcome to BankIQ Analyst</div>
              <div className="empty-desc" style={{ maxWidth: 420, margin: '8px auto 20px' }}>
                Ask any question about the banking data in plain English.
                Your query will be converted to a secure, read-only MySQL query and executed instantly.
              </div>
              <div style={{ display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap' }}>
                {[
                  'Show top 5 branches by loan amount',
                  'Loan status breakdown',
                  'Monthly transaction trend',
                  'KPI overview',
                ].map(q => (
                  <button
                    key={q}
                    className="btn btn-secondary"
                    onClick={() => handleQuickQuery(q)}
                    type="button"
                    style={{ fontSize: '0.78rem' }}
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <div style={{
          marginTop: 24, paddingTop: 16, borderTop: '1px solid var(--border)',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          flexWrap: 'wrap', gap: 8,
          fontSize: '0.7rem', color: 'var(--text-muted)',
        }}>
          <div>🔒 BankIQ — Production Banking Data Platform · All queries are SELECT-only and audit-logged</div>
          <div style={{ display: 'flex', gap: 16 }}>
            <span>📊 Power BI Compatible</span>
            <span>📋 CSV / Excel Export</span>
            <span>🛡 SQL Injection Protected</span>
          </div>
        </div>
      </main>
    </div>
  );
}

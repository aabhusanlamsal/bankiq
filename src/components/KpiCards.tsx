'use client';

import React from 'react';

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

interface KpiCardsProps {
  data?: KpiData;
  loading?: boolean;
}

function formatNum(val: number | undefined): string {
  if (val === undefined) return '—';
  if (val >= 1_000_000_000) return `${(val / 1_000_000_000).toFixed(1)}B`;
  if (val >= 1_000_000) return `${(val / 1_000_000).toFixed(1)}M`;
  if (val >= 1_000) return `${(val / 1_000).toFixed(0)}K`;
  return val.toLocaleString();
}

function formatCurrency(val: number | undefined): string {
  if (val === undefined) return '—';
  if (val >= 1_000_000) return `NPR ${(val / 1_000_000).toFixed(1)}M`;
  if (val >= 1_000) return `NPR ${(val / 1_000).toFixed(0)}K`;
  return `NPR ${val.toLocaleString()}`;
}

export default function KpiCards({ data, loading }: KpiCardsProps) {
  const cards = [
    {
      label: 'Total Customers',
      value: formatNum(data?.total_customers),
      sub: data ? `${data.verified_customers ?? 0} verified` : '—',
      icon: '👥',
      iconClass: 'blue',
      cardClass: '',
    },
    {
      label: 'Total Deposits',
      value: formatCurrency(data?.total_balance),
      sub: `${formatNum(data?.total_accounts)} accounts`,
      icon: '🏦',
      iconClass: 'green',
      cardClass: 'green',
    },
    {
      label: 'Txn Volume',
      value: formatCurrency(data?.total_txn_volume),
      sub: `${formatNum(data?.total_transactions)} transactions`,
      icon: '💱',
      iconClass: 'blue',
      cardClass: '',
    },
    {
      label: 'Loan Portfolio',
      value: formatCurrency(data?.total_loan_amount),
      sub: `${formatNum(data?.total_loans)} loans`,
      icon: '📑',
      iconClass: 'gold',
      cardClass: 'gold',
    },
    {
      label: 'Active Loans',
      value: formatNum(data?.active_loans),
      sub: 'currently active',
      icon: '✅',
      iconClass: 'green',
      cardClass: '',
    },
    {
      label: 'Defaulted Loans',
      value: formatNum(data?.defaulted_loans),
      sub: 'risk exposure',
      icon: '⚠️',
      iconClass: 'red',
      cardClass: 'red',
    },
  ];

  return (
    <div className="kpi-grid">
      {cards.map((card) => (
        <div key={card.label} className={`kpi-card ${card.cardClass}`}>
          <div className={`kpi-icon ${card.iconClass}`}>{card.icon}</div>
          <div className="kpi-label">{card.label}</div>
          {loading ? (
            <div style={{ height: 28, background: 'rgba(255,255,255,0.04)', borderRadius: 6, animation: 'pulse 1.5s infinite' }} />
          ) : (
            <div className="kpi-value small">{card.value}</div>
          )}
          <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: 3 }}>{card.sub}</div>
        </div>
      ))}
    </div>
  );
}

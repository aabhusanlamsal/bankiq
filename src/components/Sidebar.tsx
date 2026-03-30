'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';

const navItems = [
  { label: 'Dashboard', href: '/', icon: '⬡' },
  { label: 'SQL Analyst', href: '/', icon: '🔍' },
  { label: 'Audit Log', href: '/', icon: '📋' },
];

const quickQueries = [
  'Top 5 branches by loan amount',
  'Monthly transaction trend',
  'Loan status breakdown',
  'High risk customers',
  'KPI overview',
];

interface SidebarProps {
  onQuickQuery?: (q: string) => void;
  recentQueries?: string[];
}

export default function Sidebar({ onQuickQuery, recentQueries = [] }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside className="sidebar">
      {/* Logo */}
      <div className="sidebar-logo">
        <div className="logo-mark">
          <div className="logo-icon">B</div>
          <div>
            <div className="logo-text">BankIQ</div>
            <div className="logo-sub">AI Data Analyst</div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="sidebar-section">
        <div className="sidebar-section-title">Platform</div>
        <nav className="sidebar-nav">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`nav-item ${pathname === item.href ? 'active' : ''}`}
            >
              <span className="nav-icon">{item.icon}</span>
              {item.label}
            </Link>
          ))}
        </nav>
      </div>

      {/* Quick Queries */}
      <div className="sidebar-section">
        <div className="sidebar-section-title">Quick Queries</div>
        <div className="recent-queries">
          {quickQueries.map((q) => (
            <div
              key={q}
              className="recent-query-item"
              onClick={() => onQuickQuery?.(q)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && onQuickQuery?.(q)}
            >
              💡 {q}
            </div>
          ))}
        </div>
      </div>

      {/* Recent Queries */}
      {recentQueries.length > 0 && (
        <div className="sidebar-section">
          <div className="sidebar-section-title">Recent</div>
          <div className="recent-queries">
            {recentQueries.slice(0, 5).map((q, i) => (
              <div
                key={i}
                className="recent-query-item"
                onClick={() => onQuickQuery?.(q)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && onQuickQuery?.(q)}
              >
                🕐 {q}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Footer Status */}
      <div className="sidebar-footer">
        <div className="status-badge">
          <div className="status-dot" />
          <span>System Online · Mock DB</span>
        </div>
        <div style={{ marginTop: 8, fontSize: '0.65rem', color: 'var(--text-muted)' }}>
          🔒 Read-Only · SQL Injection Protected
        </div>
      </div>
    </aside>
  );
}

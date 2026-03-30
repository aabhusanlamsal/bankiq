/**
 * Banking SQL Generator Engine
 * Converts natural language queries into safe, optimized MySQL SELECT statements.
 * Designed for the banking sector with built-in security and compliance logic.
 */

export interface QueryAnalysis {
  user_query: string;
  interpreted_intent: string;
  sql_query: string;
  explanation: string;
  visualization_suggestion: 'table' | 'bar_chart' | 'line_chart' | 'pie_chart';
  download_formats: string[];
  report_ready: boolean;
  power_bi_ready: boolean;
  error?: string;
}

interface QueryPattern {
  keywords: string[];
  generator: (query: string) => QueryAnalysis;
}

// ── QUERY PATTERN MATCHERS ───────────────────────────────────────────────────

const patterns: QueryPattern[] = [

  // Branch + Loan
  {
    keywords: ['branch', 'loan', 'top'],
    generator: (query) => {
      const limitMatch = query.match(/top\s+(\d+)/i);
      const limit = limitMatch ? parseInt(limitMatch[1]) : 5;
      return {
        user_query: query,
        interpreted_intent: `Top ${limit} branches ranked by total loan disbursement`,
        sql_query: `SELECT b.branch_name, b.region,
  SUM(l.amount) AS total_loans,
  COUNT(l.loan_id) AS loan_count,
  ROUND(AVG(l.interest_rate), 2) AS avg_interest_rate
FROM loans l
JOIN customers c ON l.customer_id = c.customer_id
JOIN accounts a ON c.customer_id = a.customer_id
JOIN branches b ON a.branch_id = b.branch_id
GROUP BY b.branch_id, b.branch_name, b.region
ORDER BY total_loans DESC
LIMIT ${limit};`,
        explanation: `Aggregates total loan disbursement per branch using JOINs across loans, customers, accounts, and branches tables. Returns top ${limit} branches sorted by total loan amount.`,
        visualization_suggestion: 'bar_chart',
        download_formats: ['csv', 'excel'],
        report_ready: true,
        power_bi_ready: true,
      };
    },
  },

  // Branch + Balance
  {
    keywords: ['branch', 'balance'],
    generator: (query) => ({
      user_query: query,
      interpreted_intent: 'Total account balance per branch with account count',
      sql_query: `SELECT b.branch_name, b.region,
  SUM(a.balance) AS total_balance,
  COUNT(a.account_id) AS account_count,
  ROUND(AVG(a.balance), 2) AS avg_balance
FROM accounts a
JOIN branches b ON a.branch_id = b.branch_id
GROUP BY b.branch_id, b.branch_name, b.region
ORDER BY total_balance DESC
LIMIT 100;`,
      explanation: 'Calculates total deposits and account count per branch by joining accounts with branches.',
      visualization_suggestion: 'bar_chart',
      download_formats: ['csv', 'excel'],
      report_ready: true,
      power_bi_ready: true,
    }),
  },

  // Monthly transactions / trend
  {
    keywords: ['monthly', 'trend', 'over time', 'transaction volume'],
    generator: (query) => ({
      user_query: query,
      interpreted_intent: 'Monthly transaction volume trend showing total amounts and counts',
      sql_query: `SELECT
  DATE_FORMAT(t.date, '%Y-%m') AS month,
  SUM(t.amount) AS total_amount,
  COUNT(t.txn_id) AS txn_count,
  AVG(t.amount) AS avg_amount
FROM transactions t
WHERE t.date >= DATE_SUB(CURDATE(), INTERVAL 12 MONTH)
GROUP BY month
ORDER BY month ASC
LIMIT 100;`,
      explanation: 'Groups transactions by month to show volume trends over the past 12 months.',
      visualization_suggestion: 'line_chart',
      download_formats: ['csv', 'excel'],
      report_ready: true,
      power_bi_ready: true,
    }),
  },

  // Transaction type distribution
  {
    keywords: ['transaction type', 'txn type', 'type of transaction', 'distribution'],
    generator: (query) => ({
      user_query: query,
      interpreted_intent: 'Distribution of transaction types by count and total amount',
      sql_query: `SELECT
  txn_type,
  COUNT(txn_id) AS count,
  SUM(amount) AS total_amount,
  ROUND(AVG(amount), 2) AS avg_amount
FROM transactions
GROUP BY txn_type
ORDER BY total_amount DESC
LIMIT 100;`,
      explanation: 'Breaks down transactions by type (Credit, Debit, Transfer, etc.) with totals.',
      visualization_suggestion: 'pie_chart',
      download_formats: ['csv', 'excel'],
      report_ready: true,
      power_bi_ready: true,
    }),
  },

  // Loan status
  {
    keywords: ['loan status', 'defaulted', 'active loan', 'loan overview'],
    generator: (query) => ({
      user_query: query,
      interpreted_intent: 'Loan portfolio breakdown by status (Active, Closed, Defaulted, Pending)',
      sql_query: `SELECT
  status,
  COUNT(loan_id) AS loan_count,
  SUM(amount) AS total_amount,
  ROUND(AVG(interest_rate), 2) AS avg_interest_rate
FROM loans
GROUP BY status
ORDER BY total_amount DESC
LIMIT 100;`,
      explanation: 'Summarizes loan book by status for portfolio risk assessment.',
      visualization_suggestion: 'pie_chart',
      download_formats: ['csv', 'excel'],
      report_ready: true,
      power_bi_ready: true,
    }),
  },

  // Top customers by balance
  {
    keywords: ['top', 'customer', 'balance'],
    generator: (query) => {
      const limitMatch = query.match(/top\s+(\d+)/i);
      const limit = limitMatch ? parseInt(limitMatch[1]) : 10;
      return {
        user_query: query,
        interpreted_intent: `Top ${limit} customers ranked by total account balance`,
        sql_query: `SELECT c.customer_id, c.name,
  c.KYC_status, c.risk_level,
  SUM(a.balance) AS total_balance,
  COUNT(a.account_id) AS account_count
FROM customers c
JOIN accounts a ON c.customer_id = a.customer_id
GROUP BY c.customer_id, c.name, c.KYC_status, c.risk_level
ORDER BY total_balance DESC
LIMIT ${limit};`,
        explanation: `Returns the top ${limit} customers by combined account balance with KYC and risk details.`,
        visualization_suggestion: 'bar_chart',
        download_formats: ['csv', 'excel'],
        report_ready: true,
        power_bi_ready: true,
      };
    },
  },

  // High risk customers
  {
    keywords: ['high risk', 'risk', 'kyc', 'compliance'],
    generator: (query) => ({
      user_query: query,
      interpreted_intent: 'High-risk customers with KYC status for compliance review',
      sql_query: `SELECT c.customer_id, c.name,
  c.KYC_status, c.risk_level,
  COUNT(a.account_id) AS accounts,
  SUM(a.balance) AS total_balance,
  COUNT(l.loan_id) AS active_loans
FROM customers c
LEFT JOIN accounts a ON c.customer_id = a.customer_id
LEFT JOIN loans l ON c.customer_id = l.customer_id AND l.status = 'Active'
WHERE c.risk_level = 'High'
GROUP BY c.customer_id, c.name, c.KYC_status, c.risk_level
ORDER BY total_balance DESC
LIMIT 100;`,
      explanation: "Identifies high-risk customers with their account balances and active loans for Risk & Compliance review.",
      visualization_suggestion: 'table',
      download_formats: ['csv', 'excel'],
      report_ready: true,
      power_bi_ready: true,
    }),
  },

  // Account type distribution
  {
    keywords: ['account type', 'savings', 'current', 'fixed'],
    generator: (query) => ({
      user_query: query,
      interpreted_intent: 'Account portfolio distribution by account type',
      sql_query: `SELECT
  account_type,
  COUNT(account_id) AS account_count,
  SUM(balance) AS total_balance,
  ROUND(AVG(balance), 2) AS avg_balance
FROM accounts
GROUP BY account_type
ORDER BY total_balance DESC
LIMIT 100;`,
      explanation: 'Breaks down accounts by type showing total and average balances.',
      visualization_suggestion: 'pie_chart',
      download_formats: ['csv', 'excel'],
      report_ready: true,
      power_bi_ready: true,
    }),
  },

  // All transactions / recent
  {
    keywords: ['transaction', 'recent', 'latest'],
    generator: (query) => ({
      user_query: query,
      interpreted_intent: 'Recent transactions with account and type details',
      sql_query: `SELECT t.txn_id,
  CONCAT('****', RIGHT(t.account_id, 4)) AS account_id,
  t.amount, t.txn_type, t.date
FROM transactions t
ORDER BY t.date DESC
LIMIT 100;`,
      explanation: 'Lists recent transactions with masked account IDs for security compliance.',
      visualization_suggestion: 'table',
      download_formats: ['csv', 'excel'],
      report_ready: true,
      power_bi_ready: true,
    }),
  },

  // All loans / loan details
  {
    keywords: ['loan', 'interest', 'borrower'],
    generator: (query) => ({
      user_query: query,
      interpreted_intent: 'Loan details with customer information and interest rates',
      sql_query: `SELECT l.loan_id,
  c.name AS customer_name,
  c.risk_level,
  l.amount AS loan_amount,
  l.interest_rate,
  l.status
FROM loans l
JOIN customers c ON l.customer_id = c.customer_id
ORDER BY l.amount DESC
LIMIT 100;`,
      explanation: 'Lists all loans with borrower names, risk levels, and status.',
      visualization_suggestion: 'table',
      download_formats: ['csv', 'excel'],
      report_ready: true,
      power_bi_ready: true,
    }),
  },

  // All customers
  {
    keywords: ['customer', 'all customer', 'customer list'],
    generator: (query) => ({
      user_query: query,
      interpreted_intent: 'Full customer listing with KYC and risk level details',
      sql_query: `SELECT customer_id, name, KYC_status, risk_level
FROM customers
ORDER BY name ASC
LIMIT 100;`,
      explanation: 'Returns all customers with their KYC verification status and risk classification.',
      visualization_suggestion: 'table',
      download_formats: ['csv', 'excel'],
      report_ready: true,
      power_bi_ready: true,
    }),
  },

  // KPI / overview / summary
  {
    keywords: ['kpi', 'overview', 'summary', 'dashboard', 'total'],
    generator: (query) => ({
      user_query: query,
      interpreted_intent: 'Bank-wide KPI summary: customers, accounts, transactions, loans',
      sql_query: `SELECT
  (SELECT COUNT(*) FROM customers) AS total_customers,
  (SELECT COUNT(*) FROM customers WHERE KYC_status = 'Verified') AS verified_customers,
  (SELECT COUNT(*) FROM accounts) AS total_accounts,
  (SELECT SUM(balance) FROM accounts) AS total_deposits,
  (SELECT COUNT(*) FROM transactions) AS total_transactions,
  (SELECT SUM(amount) FROM transactions) AS total_txn_volume,
  (SELECT COUNT(*) FROM loans) AS total_loans,
  (SELECT SUM(amount) FROM loans) AS total_loan_portfolio,
  (SELECT COUNT(*) FROM loans WHERE status = 'Active') AS active_loans,
  (SELECT COUNT(*) FROM loans WHERE status = 'Defaulted') AS defaulted_loans;`,
      explanation: 'Consolidated KPI view pulling key metrics from all tables for executive dashboard.',
      visualization_suggestion: 'table',
      download_formats: ['csv', 'excel'],
      report_ready: true,
      power_bi_ready: true,
    }),
  },

  // Branch transactions
  {
    keywords: ['branch', 'transaction'],
    generator: (query) => ({
      user_query: query,
      interpreted_intent: 'Transaction volume and amount grouped by branch',
      sql_query: `SELECT b.branch_name, b.region,
  COUNT(t.txn_id) AS txn_count,
  SUM(t.amount) AS total_amount
FROM transactions t
JOIN accounts a ON t.account_id = a.account_id
JOIN branches b ON a.branch_id = b.branch_id
GROUP BY b.branch_id, b.branch_name, b.region
ORDER BY total_amount DESC
LIMIT 100;`,
      explanation: 'Aggregates transaction activity by branch to identify high-volume branches.',
      visualization_suggestion: 'bar_chart',
      download_formats: ['csv', 'excel'],
      report_ready: true,
      power_bi_ready: true,
    }),
  },

  // Region comparison
  {
    keywords: ['region', 'regional', 'compare region'],
    generator: (query) => ({
      user_query: query,
      interpreted_intent: 'Regional performance comparison across all banking metrics',
      sql_query: `SELECT b.region,
  COUNT(DISTINCT b.branch_id) AS branch_count,
  SUM(a.balance) AS total_deposits,
  SUM(l.amount) AS total_loans,
  COUNT(DISTINCT a.account_id) AS total_accounts
FROM branches b
LEFT JOIN accounts a ON a.branch_id = b.branch_id
LEFT JOIN customers c ON a.customer_id = c.customer_id
LEFT JOIN loans l ON c.customer_id = l.customer_id
GROUP BY b.region
ORDER BY total_deposits DESC
LIMIT 100;`,
      explanation: 'Compares banking performance metrics across regions for strategic planning.',
      visualization_suggestion: 'bar_chart',
      download_formats: ['csv', 'excel'],
      report_ready: true,
      power_bi_ready: true,
    }),
  },
];

// ── MAIN GENERATOR FUNCTION ───────────────────────────────────────────────────

export function generateSqlQuery(userQuery: string): QueryAnalysis {
  const lowerQuery = userQuery.toLowerCase().trim();

  // Match patterns (first match wins)
  // Multi-keyword: at least 60% must match; single-keyword: it matches alone
  for (const pattern of patterns) {
    const allMatch = pattern.keywords.length > 1
      ? pattern.keywords.filter(kw => lowerQuery.includes(kw)).length >= Math.ceil(pattern.keywords.length * 0.6)
      : lowerQuery.includes(pattern.keywords[0]);

    if (allMatch) {
      return pattern.generator(userQuery);
    }
  }

  // Fallback: KPI overview
  return {
    user_query: userQuery,
    interpreted_intent: 'Bank-wide KPI summary (default overview)',
    sql_query: `SELECT
  (SELECT COUNT(*) FROM customers) AS total_customers,
  (SELECT COUNT(*) FROM accounts) AS total_accounts,
  (SELECT SUM(balance) FROM accounts) AS total_deposits,
  (SELECT COUNT(*) FROM loans WHERE status = 'Active') AS active_loans,
  (SELECT SUM(amount) FROM loans) AS total_loan_portfolio
LIMIT 1;`,
    explanation: 'Returns a consolidated overview of key banking metrics across all tables.',
    visualization_suggestion: 'table',
    download_formats: ['csv', 'excel'],
    report_ready: true,
    power_bi_ready: true,
  };
}

export function suggestQueries(): string[] {
  return [
    'Show top 5 branches with highest loan amount this year',
    'Monthly transaction volume trend',
    'Transaction type distribution',
    'Top 10 customers by account balance',
    'Loan status breakdown - active vs defaulted',
    'High risk customers for compliance review',
    'Branch balance comparison by region',
    'Account type distribution',
    'KPI overview dashboard summary',
    'All recent transactions',
  ];
}

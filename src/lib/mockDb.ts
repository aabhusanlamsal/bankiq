/**
 * Mock Banking Database
 * Provides realistic sample data for the 5 schema tables.
 * Replace executeMockQuery() with a real MySQL connection in production.
 */

export interface Customer {
  customer_id: number;
  name: string;
  KYC_status: 'Verified' | 'Pending' | 'Rejected';
  risk_level: 'Low' | 'Medium' | 'High';
}

export interface Account {
  account_id: number;
  customer_id: number;
  balance: number;
  account_type: 'Savings' | 'Current' | 'Fixed Deposit' | 'Loan';
  branch_id: number;
}

export interface Transaction {
  txn_id: number;
  account_id: number;
  amount: number;
  txn_type: 'Credit' | 'Debit' | 'Transfer' | 'Withdrawal' | 'Deposit';
  date: string;
}

export interface Loan {
  loan_id: number;
  customer_id: number;
  amount: number;
  interest_rate: number;
  status: 'Active' | 'Closed' | 'Defaulted' | 'Pending';
}

export interface Branch {
  branch_id: number;
  branch_name: string;
  region: string;
}

// ── SEED DATA ───────────────────────────────────────────────────────────────

export const branches: Branch[] = [
  { branch_id: 1, branch_name: 'Kathmandu Central', region: 'Bagmati' },
  { branch_id: 2, branch_name: 'Pokhara Main', region: 'Gandaki' },
  { branch_id: 3, branch_name: 'Lalitpur South', region: 'Bagmati' },
  { branch_id: 4, branch_name: 'Biratnagar East', region: 'Province 1' },
  { branch_id: 5, branch_name: 'Butwal West', region: 'Lumbini' },
  { branch_id: 6, branch_name: 'Dharan North', region: 'Province 1' },
  { branch_id: 7, branch_name: 'Birgunj Metro', region: 'Madhesh' },
];

export const customers: Customer[] = [
  { customer_id: 1001, name: 'Aarav Sharma', KYC_status: 'Verified', risk_level: 'Low' },
  { customer_id: 1002, name: 'Priya Thapa', KYC_status: 'Verified', risk_level: 'Medium' },
  { customer_id: 1003, name: 'Rohan Karki', KYC_status: 'Pending', risk_level: 'High' },
  { customer_id: 1004, name: 'Sita Poudel', KYC_status: 'Verified', risk_level: 'Low' },
  { customer_id: 1005, name: 'Bikash Rai', KYC_status: 'Verified', risk_level: 'Medium' },
  { customer_id: 1006, name: 'Anita Tamang', KYC_status: 'Rejected', risk_level: 'High' },
  { customer_id: 1007, name: 'Dipak Bhandari', KYC_status: 'Verified', risk_level: 'Low' },
  { customer_id: 1008, name: 'Kamala Gurung', KYC_status: 'Verified', risk_level: 'Low' },
  { customer_id: 1009, name: 'Sunil Magar', KYC_status: 'Pending', risk_level: 'Medium' },
  { customer_id: 1010, name: 'Renu Shrestha', KYC_status: 'Verified', risk_level: 'High' },
  { customer_id: 1011, name: 'Nabin Pandey', KYC_status: 'Verified', risk_level: 'Low' },
  { customer_id: 1012, name: 'Mina Maharjan', KYC_status: 'Verified', risk_level: 'Medium' },
  { customer_id: 1013, name: 'Prabhat Adhikari', KYC_status: 'Pending', risk_level: 'High' },
  { customer_id: 1014, name: 'Sarita Koirala', KYC_status: 'Verified', risk_level: 'Low' },
  { customer_id: 1015, name: 'Anil Basnet', KYC_status: 'Verified', risk_level: 'Medium' },
];

export const accounts: Account[] = [
  { account_id: 200001, customer_id: 1001, balance: 450000, account_type: 'Savings', branch_id: 1 },
  { account_id: 200002, customer_id: 1002, balance: 1200000, account_type: 'Current', branch_id: 2 },
  { account_id: 200003, customer_id: 1003, balance: 85000, account_type: 'Savings', branch_id: 3 },
  { account_id: 200004, customer_id: 1004, balance: 3500000, account_type: 'Fixed Deposit', branch_id: 1 },
  { account_id: 200005, customer_id: 1005, balance: 670000, account_type: 'Current', branch_id: 4 },
  { account_id: 200006, customer_id: 1006, balance: 23000, account_type: 'Savings', branch_id: 5 },
  { account_id: 200007, customer_id: 1007, balance: 980000, account_type: 'Savings', branch_id: 6 },
  { account_id: 200008, customer_id: 1008, balance: 2100000, account_type: 'Fixed Deposit', branch_id: 7 },
  { account_id: 200009, customer_id: 1009, balance: 340000, account_type: 'Savings', branch_id: 2 },
  { account_id: 200010, customer_id: 1010, balance: 5800000, account_type: 'Current', branch_id: 1 },
  { account_id: 200011, customer_id: 1011, balance: 120000, account_type: 'Savings', branch_id: 3 },
  { account_id: 200012, customer_id: 1012, balance: 890000, account_type: 'Current', branch_id: 4 },
  { account_id: 200013, customer_id: 1013, balance: 45000, account_type: 'Savings', branch_id: 5 },
  { account_id: 200014, customer_id: 1014, balance: 1700000, account_type: 'Fixed Deposit', branch_id: 6 },
  { account_id: 200015, customer_id: 1015, balance: 430000, account_type: 'Savings', branch_id: 7 },
];

export const transactions: Transaction[] = [
  { txn_id: 3001, account_id: 200001, amount: 50000, txn_type: 'Deposit', date: '2026-01-15' },
  { txn_id: 3002, account_id: 200002, amount: 200000, txn_type: 'Credit', date: '2026-01-20' },
  { txn_id: 3003, account_id: 200003, amount: 15000, txn_type: 'Withdrawal', date: '2026-01-22' },
  { txn_id: 3004, account_id: 200004, amount: 500000, txn_type: 'Deposit', date: '2026-02-01' },
  { txn_id: 3005, account_id: 200005, amount: 75000, txn_type: 'Debit', date: '2026-02-10' },
  { txn_id: 3006, account_id: 200006, amount: 5000, txn_type: 'Withdrawal', date: '2026-02-14' },
  { txn_id: 3007, account_id: 200007, amount: 340000, txn_type: 'Transfer', date: '2026-02-18' },
  { txn_id: 3008, account_id: 200008, amount: 800000, txn_type: 'Deposit', date: '2026-02-22' },
  { txn_id: 3009, account_id: 200009, amount: 60000, txn_type: 'Credit', date: '2026-03-01' },
  { txn_id: 3010, account_id: 200010, amount: 1200000, txn_type: 'Transfer', date: '2026-03-05' },
  { txn_id: 3011, account_id: 200011, amount: 25000, txn_type: 'Deposit', date: '2026-03-10' },
  { txn_id: 3012, account_id: 200012, amount: 400000, txn_type: 'Credit', date: '2026-03-12' },
  { txn_id: 3013, account_id: 200013, amount: 8000, txn_type: 'Withdrawal', date: '2026-03-15' },
  { txn_id: 3014, account_id: 200014, amount: 600000, txn_type: 'Deposit', date: '2026-03-18' },
  { txn_id: 3015, account_id: 200015, amount: 90000, txn_type: 'Debit', date: '2026-03-20' },
  { txn_id: 3016, account_id: 200001, amount: 30000, txn_type: 'Withdrawal', date: '2026-03-22' },
  { txn_id: 3017, account_id: 200002, amount: 150000, txn_type: 'Transfer', date: '2026-03-25' },
  { txn_id: 3018, account_id: 200010, amount: 900000, txn_type: 'Credit', date: '2026-03-28' },
  { txn_id: 3019, account_id: 200008, amount: 450000, txn_type: 'Debit', date: '2026-03-29' },
  { txn_id: 3020, account_id: 200004, amount: 280000, txn_type: 'Withdrawal', date: '2026-03-30' },
];

export const loans: Loan[] = [
  { loan_id: 4001, customer_id: 1001, amount: 500000, interest_rate: 10.5, status: 'Active' },
  { loan_id: 4002, customer_id: 1002, amount: 2000000, interest_rate: 9.0, status: 'Active' },
  { loan_id: 4003, customer_id: 1003, amount: 300000, interest_rate: 12.0, status: 'Defaulted' },
  { loan_id: 4004, customer_id: 1004, amount: 1500000, interest_rate: 8.5, status: 'Closed' },
  { loan_id: 4005, customer_id: 1005, amount: 800000, interest_rate: 11.0, status: 'Active' },
  { loan_id: 4006, customer_id: 1006, amount: 150000, interest_rate: 14.0, status: 'Defaulted' },
  { loan_id: 4007, customer_id: 1007, amount: 1200000, interest_rate: 9.5, status: 'Active' },
  { loan_id: 4008, customer_id: 1008, amount: 3000000, interest_rate: 8.0, status: 'Active' },
  { loan_id: 4009, customer_id: 1009, amount: 400000, interest_rate: 11.5, status: 'Pending' },
  { loan_id: 4010, customer_id: 1010, amount: 5000000, interest_rate: 7.5, status: 'Active' },
  { loan_id: 4011, customer_id: 1011, amount: 250000, interest_rate: 12.5, status: 'Closed' },
  { loan_id: 4012, customer_id: 1012, amount: 900000, interest_rate: 10.0, status: 'Active' },
  { loan_id: 4013, customer_id: 1013, amount: 100000, interest_rate: 15.0, status: 'Defaulted' },
  { loan_id: 4014, customer_id: 1014, amount: 1800000, interest_rate: 8.75, status: 'Active' },
  { loan_id: 4015, customer_id: 1015, amount: 600000, interest_rate: 10.25, status: 'Pending' },
];

// ── QUERY EXECUTOR ──────────────────────────────────────────────────────────

export type DbRow = Record<string, unknown>;

/**
 * Executes a structured query intent against mock data.
 * In production, swap this for a real MySQL pool.execute() call.
 */
export function executeMockQuery(intent: string, sql: string): DbRow[] {
  const lowerIntent = intent.toLowerCase();
  const lowerSql = sql.toLowerCase();

  // ── Branch-related ──────────────────────────────────────────────────────
  if (lowerSql.includes('branch') && lowerSql.includes('loan')) {
    return getBranchLoanSummary();
  }
  if (lowerSql.includes('branch') && lowerSql.includes('balance')) {
    return getBranchBalanceSummary();
  }
  if (lowerSql.includes('branch') && lowerSql.includes('transaction')) {
    return getBranchTransactionSummary();
  }
  if (lowerSql.includes('branch') || lowerIntent.includes('branch')) {
    return branches.map(b => ({ ...b }));
  }

  // ── Transaction-related ─────────────────────────────────────────────────
  if (lowerSql.includes('transaction') || lowerSql.includes('txn') || lowerIntent.includes('transaction')) {
    if (lowerSql.includes('sum') || lowerSql.includes('total') || lowerSql.includes('group')) {
      return getTransactionTypeSummary();
    }
    if (lowerSql.includes('monthly') || lowerSql.includes('month')) {
      return getMonthlyTransactions();
    }
    return transactions.slice(0, 20).map(t => ({ ...t }));
  }

  // ── Loan-related ────────────────────────────────────────────────────────
  if (lowerSql.includes('loan') || lowerIntent.includes('loan')) {
    if (lowerSql.includes('status') || lowerSql.includes('group')) {
      return getLoanStatusSummary();
    }
    if (lowerSql.includes('customer') || lowerSql.includes('join')) {
      return getLoanCustomerDetails();
    }
    return loans.map(l => ({ ...l }));
  }

  // ── Customer-related ────────────────────────────────────────────────────
  if (lowerSql.includes('customer') || lowerIntent.includes('customer')) {
    if (lowerSql.includes('risk') || lowerIntent.includes('risk')) {
      return getRiskLevelSummary();
    }
    if (lowerSql.includes('kyc') || lowerIntent.includes('kyc')) {
      return getKycStatusSummary();
    }
    return customers.map(c => ({ ...c }));
  }

  // ── Account-related ─────────────────────────────────────────────────────
  if (lowerSql.includes('account') || lowerSql.includes('balance') || lowerIntent.includes('account')) {
    if (lowerSql.includes('account_type') || lowerSql.includes('type')) {
      return getAccountTypeSummary();
    }
    return accounts.map(a => ({ ...a }));
  }

  // ── KPI Overview (default) ───────────────────────────────────────────────
  return getKpiOverview();
}

// ── AGGREGATION HELPERS ──────────────────────────────────────────────────────

function getBranchLoanSummary(): DbRow[] {
  return branches.map(branch => {
    const branchAccounts = accounts.filter(a => a.branch_id === branch.branch_id);
    const customerIds = branchAccounts.map(a => a.customer_id);
    const branchLoans = loans.filter(l => customerIds.includes(l.customer_id));
    return {
      branch_name: branch.branch_name,
      region: branch.region,
      total_loans: branchLoans.reduce((s, l) => s + l.amount, 0),
      loan_count: branchLoans.length,
      avg_interest_rate: branchLoans.length
        ? +(branchLoans.reduce((s, l) => s + l.interest_rate, 0) / branchLoans.length).toFixed(2)
        : 0,
    };
  }).sort((a, b) => (b.total_loans as number) - (a.total_loans as number));
}

function getBranchBalanceSummary(): DbRow[] {
  return branches.map(branch => {
    const branchAccounts = accounts.filter(a => a.branch_id === branch.branch_id);
    return {
      branch_name: branch.branch_name,
      region: branch.region,
      total_balance: branchAccounts.reduce((s, a) => s + a.balance, 0),
      account_count: branchAccounts.length,
    };
  }).sort((a, b) => (b.total_balance as number) - (a.total_balance as number));
}

function getBranchTransactionSummary(): DbRow[] {
  return branches.map(branch => {
    const branchAccounts = accounts.filter(a => a.branch_id === branch.branch_id);
    const accIds = branchAccounts.map(a => a.account_id);
    const branchTxns = transactions.filter(t => accIds.includes(t.account_id));
    return {
      branch_name: branch.branch_name,
      region: branch.region,
      total_amount: branchTxns.reduce((s, t) => s + t.amount, 0),
      txn_count: branchTxns.length,
    };
  }).sort((a, b) => (b.total_amount as number) - (a.total_amount as number));
}

function getTransactionTypeSummary(): DbRow[] {
  const types = [...new Set(transactions.map(t => t.txn_type))];
  return types.map(type => ({
    txn_type: type,
    total_amount: transactions.filter(t => t.txn_type === type).reduce((s, t) => s + t.amount, 0),
    count: transactions.filter(t => t.txn_type === type).length,
  }));
}

function getMonthlyTransactions(): DbRow[] {
  const months: Record<string, { total: number; count: number }> = {};
  for (const t of transactions) {
    const month = t.date.substring(0, 7); // YYYY-MM
    if (!months[month]) months[month] = { total: 0, count: 0 };
    months[month].total += t.amount;
    months[month].count += 1;
  }
  return Object.entries(months).map(([month, data]) => ({
    month,
    total_amount: data.total,
    txn_count: data.count,
  })).sort((a, b) => String(a.month).localeCompare(String(b.month)));
}

function getLoanStatusSummary(): DbRow[] {
  const statuses = [...new Set(loans.map(l => l.status))];
  return statuses.map(status => ({
    status,
    total_amount: loans.filter(l => l.status === status).reduce((s, l) => s + l.amount, 0),
    count: loans.filter(l => l.status === status).length,
    avg_interest_rate: +(loans.filter(l => l.status === status)
      .reduce((s, l) => s + l.interest_rate, 0) / loans.filter(l => l.status === status).length).toFixed(2),
  }));
}

function getLoanCustomerDetails(): DbRow[] {
  return loans.map(loan => {
    const customer = customers.find(c => c.customer_id === loan.customer_id);
    return {
      loan_id: loan.loan_id,
      customer_name: customer?.name ?? 'Unknown',
      risk_level: customer?.risk_level ?? 'Unknown',
      loan_amount: loan.amount,
      interest_rate: loan.interest_rate,
      status: loan.status,
    };
  });
}

function getRiskLevelSummary(): DbRow[] {
  const levels = ['Low', 'Medium', 'High'];
  return levels.map(level => ({
    risk_level: level,
    customer_count: customers.filter(c => c.risk_level === level).length,
    verified_count: customers.filter(c => c.risk_level === level && c.KYC_status === 'Verified').length,
  }));
}

function getKycStatusSummary(): DbRow[] {
  const statuses = ['Verified', 'Pending', 'Rejected'];
  return statuses.map(status => ({
    KYC_status: status,
    count: customers.filter(c => c.KYC_status === status).length,
  }));
}

function getAccountTypeSummary(): DbRow[] {
  const types = [...new Set(accounts.map(a => a.account_type))];
  return types.map(type => ({
    account_type: type,
    total_balance: accounts.filter(a => a.account_type === type).reduce((s, a) => s + a.balance, 0),
    account_count: accounts.filter(a => a.account_type === type).length,
  }));
}

function getKpiOverview(): DbRow[] {
  return [{
    total_customers: customers.length,
    verified_customers: customers.filter(c => c.KYC_status === 'Verified').length,
    total_accounts: accounts.length,
    total_balance: accounts.reduce((s, a) => s + a.balance, 0),
    total_transactions: transactions.length,
    total_txn_volume: transactions.reduce((s, t) => s + t.amount, 0),
    total_loans: loans.length,
    total_loan_amount: loans.reduce((s, l) => s + l.amount, 0),
    active_loans: loans.filter(l => l.status === 'Active').length,
    defaulted_loans: loans.filter(l => l.status === 'Defaulted').length,
  }];
}

/**
 * Security Middleware for Banking SQL Platform
 * Enforces read-only queries, SQL injection prevention, and data masking.
 */

const BLOCKED_KEYWORDS = [
  'DELETE', 'UPDATE', 'INSERT', 'DROP', 'ALTER', 'TRUNCATE',
  'CREATE', 'REPLACE', 'RENAME', 'GRANT', 'REVOKE', 'EXEC',
  'EXECUTE', 'CALL', 'LOAD', 'OUTFILE', 'DUMPFILE', 'INTO',
  'INFORMATION_SCHEMA', 'SLEEP', 'BENCHMARK', 'XP_',
];

const INJECTION_PATTERNS = [
  /;\s*(DROP|DELETE|UPDATE|INSERT|ALTER|CREATE)/gi,
  /--\s*$/gm,
  /\/\*[\s\S]*?\*\//g,
  /'\s*OR\s*'1'\s*=\s*'1/gi,
  /UNION\s+ALL\s+SELECT/gi,
  /UNION\s+SELECT/gi,
];

export interface SecurityCheckResult {
  safe: boolean;
  reason?: string;
}

export function validateQuery(sql: string): SecurityCheckResult {
  const upperSql = sql.toUpperCase().trim();

  // Must start with SELECT
  if (!upperSql.startsWith('SELECT')) {
    return { safe: false, reason: 'Only SELECT statements are permitted in this system.' };
  }

  // Check for blocked keywords
  for (const keyword of BLOCKED_KEYWORDS) {
    // Use word boundary matching
    const regex = new RegExp(`\\b${keyword}\\b`, 'i');
    if (regex.test(sql)) {
      return { safe: false, reason: `Blocked keyword detected: ${keyword}. Only read-only queries are allowed.` };
    }
  }

  // Check for SQL injection patterns
  for (const pattern of INJECTION_PATTERNS) {
    if (pattern.test(sql)) {
      return { safe: false, reason: 'Potential SQL injection pattern detected. Query rejected.' };
    }
  }

  // Check semicolons (multi-statement)
  const semicolonCount = (sql.match(/;/g) || []).length;
  if (semicolonCount > 1) {
    return { safe: false, reason: 'Multi-statement queries are not permitted.' };
  }

  return { safe: true };
}

/**
 * Ensures a LIMIT clause exists. Injects default if missing.
 */
export function enforceLimitClause(sql: string, defaultLimit = 100): string {
  const upperSql = sql.toUpperCase();
  if (!upperSql.includes('LIMIT')) {
    // Remove trailing semicolon if any, add LIMIT
    const cleaned = sql.trim().replace(/;$/, '');
    return `${cleaned}\nLIMIT ${defaultLimit}`;
  }
  return sql;
}

/**
 * Masks the last 4 digits display for account_id fields.
 * Applied at the result-set layer.
 */
export function maskSensitiveField(value: string | number, fieldName: string): string {
  const name = fieldName.toLowerCase();
  if (name === 'account_id') {
    const str = String(value);
    return `****${str.slice(-4)}`;
  }
  if (name === 'customer_id' && String(value).length > 3) {
    return `****${String(value).slice(-3)}`;
  }
  return String(value);
}

/**
 * Applies masking to the entire result set based on column names.
 */
export function applyDataMasking(
  rows: Record<string, unknown>[],
  sensitiveColumns: string[] = ['account_id']
): Record<string, unknown>[] {
  if (rows.length === 0) return rows;

  return rows.map((row) => {
    const maskedRow: Record<string, unknown> = { ...row };
    for (const col of sensitiveColumns) {
      if (col in maskedRow) {
        maskedRow[col] = maskSensitiveField(maskedRow[col] as string, col);
      }
    }
    return maskedRow;
  });
}

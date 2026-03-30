import type { NextRequest } from 'next/server';
import { generateSqlQuery } from '@/lib/sqlGenerator';
import { validateQuery, enforceLimitClause, applyDataMasking } from '@/lib/security';
import { executeMockQuery } from '@/lib/mockDb';

// Audit log (in-memory for demo; persist to DB in production)
const auditLog: Array<{
  timestamp: string;
  query: string;
  sql: string;
  rowCount: number;
  safe: boolean;
}> = [];

export async function POST(request: NextRequest) {
  const body = await request.json();
  const userQuery: string = body?.query ?? '';

  if (!userQuery || userQuery.trim().length < 3) {
    return Response.json({ error: 'Query not allowed or unclear' }, { status: 400 });
  }

  // 1. Generate SQL from natural language
  const analysis = generateSqlQuery(userQuery.trim());

  // 2. Security validation
  const securityCheck = validateQuery(analysis.sql_query);
  if (!securityCheck.safe) {
    auditLog.push({
      timestamp: new Date().toISOString(),
      query: userQuery,
      sql: analysis.sql_query,
      rowCount: 0,
      safe: false,
    });
    return Response.json({ error: securityCheck.reason ?? 'Query not allowed or unclear' }, { status: 403 });
  }

  // 3. Enforce LIMIT clause
  const safeSql = enforceLimitClause(analysis.sql_query);

  // 4. Execute against mock DB (swap for real MySQL in production)
  const rawRows = executeMockQuery(analysis.interpreted_intent, safeSql);

  // 5. Apply data masking on sensitive columns
  const rows = applyDataMasking(rawRows, ['account_id']);

  // 6. Audit log (compliance)
  auditLog.push({
    timestamp: new Date().toISOString(),
    query: userQuery,
    sql: safeSql,
    rowCount: rows.length,
    safe: true,
  });

  // 7. Return structured response
  return Response.json({
    ...analysis,
    sql_query: safeSql,
    results: rows,
    row_count: rows.length,
    columns: rows.length > 0 ? Object.keys(rows[0]) : [],
    executed_at: new Date().toISOString(),
  });
}

// Audit log endpoint
export async function GET() {
  return Response.json({
    audit_log: auditLog.slice(-50), // last 50 entries
    total_queries: auditLog.length,
  });
}

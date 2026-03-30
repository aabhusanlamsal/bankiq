/**
 * Export Utilities
 * Handles CSV and Excel (.xlsx) export for banking data results.
 */

type DbRow = Record<string, unknown>;

/**
 * Converts an array of rows to a CSV string.
 */
export function rowsToCsv(rows: DbRow[]): string {
  if (rows.length === 0) return '';

  const headers = Object.keys(rows[0]);
  const headerLine = headers.join(',');

  const dataLines = rows.map(row =>
    headers.map(h => {
      const val = row[h];
      if (val === null || val === undefined) return '';
      const str = String(val);
      // Escape commas and quotes
      if (str.includes(',') || str.includes('"') || str.includes('\n')) {
        return `"${str.replace(/"/g, '""')}"`;
      }
      return str;
    }).join(',')
  );

  return [headerLine, ...dataLines].join('\n');
}

/**
 * Downloads a CSV file client-side.
 */
export function downloadCsv(rows: DbRow[], filename = 'banking_data.csv'): void {
  const csv = rowsToCsv(rows);
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

/**
 * Downloads an Excel-compatible file (using simple XML-based XHTML format).
 * For production, use the xlsx library for full .xlsx support.
 */
export function downloadExcel(rows: DbRow[], filename = 'banking_data.xlsx'): void {
  if (rows.length === 0) return;

  const headers = Object.keys(rows[0]);

  // Build XML spreadsheet
  const headerRow = headers.map(h => `<Cell><Data ss:Type="String">${escapeXml(h)}</Data></Cell>`).join('');

  const dataRows = rows.map(row => {
    const cells = headers.map(h => {
      const val = row[h];
      const isNum = typeof val === 'number';
      const type = isNum ? 'Number' : 'String';
      const content = val === null || val === undefined ? '' : String(val);
      return `<Cell><Data ss:Type="${type}">${escapeXml(content)}</Data></Cell>`;
    });
    return `<Row>${cells.join('')}</Row>`;
  });

  const xml = `<?xml version="1.0"?>
<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet"
  xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">
  <Worksheet ss:Name="Banking Data">
    <Table>
      <Row>${headerRow}</Row>
      ${dataRows.join('\n')}
    </Table>
  </Worksheet>
</Workbook>`;

  const blob = new Blob([xml], { type: 'application/vnd.ms-excel;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

/**
 * Formats a number as a currency string (NPR or USD).
 */
export function formatCurrency(amount: number, currency = 'NPR'): string {
  if (currency === 'NPR') {
    return `NPR ${amount.toLocaleString('en-IN')}`;
  }
  return new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(amount);
}

/**
 * Returns key KPIs from a flat result row.
 */
export function extractKpis(rows: DbRow[]): Record<string, string> {
  if (rows.length === 0) return {};
  const row = rows[0];
  const kpis: Record<string, string> = {};
  for (const [key, val] of Object.entries(row)) {
    if (typeof val === 'number') {
      if (key.toLowerCase().includes('balance') || key.toLowerCase().includes('amount') || key.toLowerCase().includes('loan')) {
        kpis[key] = formatCurrency(val);
      } else {
        kpis[key] = val.toLocaleString();
      }
    } else {
      kpis[key] = String(val);
    }
  }
  return kpis;
}

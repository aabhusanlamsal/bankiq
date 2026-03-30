'use client';

import React from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell, Legend,
} from 'recharts';

type DbRow = Record<string, unknown>;

interface ChartViewerProps {
  rows: DbRow[];
  columns: string[];
  chartType: 'bar_chart' | 'line_chart' | 'pie_chart' | 'table';
  title?: string;
}

const COLORS = [
  '#4f7bff', '#00d4ff', '#00e5b0', '#f5c842', '#ff4f6a',
  '#a855f7', '#fb923c', '#34d399', '#60a5fa', '#f472b6',
];

const TOOLTIP_STYLE = {
  backgroundColor: '#121929',
  border: '1px solid rgba(99,130,255,0.2)',
  borderRadius: 8,
  color: '#e8eeff',
  fontSize: 12,
};

// Detect best label and value columns from data
function detectAxes(columns: string[], rows: DbRow[]): { labelKey: string; valueKeys: string[] } {
  const numericCols = columns.filter(col => {
    const sample = rows[0]?.[col];
    return typeof sample === 'number';
  });
  const labelCols = columns.filter(col => !numericCols.includes(col));

  const labelKey = labelCols[0] ?? columns[0];
  const valueKeys = numericCols.slice(0, 3); // Up to 3 value series

  return { labelKey, valueKeys: valueKeys.length > 0 ? valueKeys : [columns[1] ?? columns[0]] };
}

function formatLabel(val: unknown): string {
  if (typeof val === 'string' && val.length > 14) return val.slice(0, 14) + '…';
  return String(val ?? '');
}

function formatValue(val: number): string {
  if (val >= 1_000_000) return `${(val / 1_000_000).toFixed(1)}M`;
  if (val >= 1_000) return `${(val / 1_000).toFixed(0)}K`;
  return val.toLocaleString();
}

// Custom tooltip for bars/lines
const CustomTooltip = ({ active, payload, label }: {
  active?: boolean;
  payload?: Array<{ name: string; value: number; color: string }>;
  label?: string;
}) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={TOOLTIP_STYLE as React.CSSProperties}>
      <div style={{ fontWeight: 700, marginBottom: 6, color: '#8b9cc8', fontSize: 11 }}>{label}</div>
      {payload.map(p => (
        <div key={p.name} style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 2 }}>
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: p.color, display: 'inline-block' }} />
          <span style={{ color: '#e8eeff' }}>{p.name}:</span>
          <strong style={{ color: '#00d4ff' }}>{formatValue(p.value)}</strong>
        </div>
      ))}
    </div>
  );
};

export default function ChartViewer({ rows, columns, chartType, title }: ChartViewerProps) {
  if (!rows.length || chartType === 'table') return null;

  const { labelKey, valueKeys } = detectAxes(columns, rows);

  // Build chart-ready data
  const chartData = rows.map(row => {
    const point: Record<string, unknown> = { name: formatLabel(row[labelKey]) };
    for (const vk of valueKeys) {
      point[vk] = typeof row[vk] === 'number' ? row[vk] : 0;
    }
    return point;
  });

  const commonProps = {
    data: chartData,
    margin: { top: 8, right: 20, left: 10, bottom: 8 },
  };

  return (
    <div className="chart-panel fade-in">
      <div className="chart-title">
        {chartType === 'bar_chart' && '📊'} {chartType === 'line_chart' && '📈'} {chartType === 'pie_chart' && '🥧'}{' '}
        {title ?? 'Data Visualization'}
      </div>

      <ResponsiveContainer width="100%" height={300}>
        {chartType === 'bar_chart' ? (
          <BarChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,130,255,0.08)" />
            <XAxis
              dataKey="name"
              tick={{ fill: '#8b9cc8', fontSize: 11 }}
              axisLine={{ stroke: 'rgba(99,130,255,0.15)' }}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: '#8b9cc8', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              tickFormatter={formatValue}
            />
            <Tooltip content={<CustomTooltip />} />
            {valueKeys.length > 1 && <Legend wrapperStyle={{ fontSize: 11, color: '#8b9cc8' }} />}
            {valueKeys.map((vk, i) => (
              <Bar
                key={vk}
                dataKey={vk}
                fill={COLORS[i]}
                radius={[4, 4, 0, 0]}
                maxBarSize={60}
              />
            ))}
          </BarChart>
        ) : chartType === 'line_chart' ? (
          <LineChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,130,255,0.08)" />
            <XAxis
              dataKey="name"
              tick={{ fill: '#8b9cc8', fontSize: 11 }}
              axisLine={{ stroke: 'rgba(99,130,255,0.15)' }}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: '#8b9cc8', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              tickFormatter={formatValue}
            />
            <Tooltip content={<CustomTooltip />} />
            {valueKeys.length > 1 && <Legend wrapperStyle={{ fontSize: 11, color: '#8b9cc8' }} />}
            {valueKeys.map((vk, i) => (
              <Line
                key={vk}
                type="monotone"
                dataKey={vk}
                stroke={COLORS[i]}
                strokeWidth={2.5}
                dot={{ fill: COLORS[i], r: 4 }}
                activeDot={{ r: 6 }}
              />
            ))}
          </LineChart>
        ) : (
          /* PieChart */
          <PieChart>
            <Pie
              data={chartData}
              dataKey={valueKeys[0]}
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={110}
              innerRadius={55}
              paddingAngle={3}
              label={({ name, percent }) => `${name} ${((percent ?? 0) * 100).toFixed(0)}%`}
              labelLine={false}
            >
              {chartData.map((_, idx) => (
                <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip contentStyle={TOOLTIP_STYLE as React.CSSProperties} />
          </PieChart>
        )}
      </ResponsiveContainer>
    </div>
  );
}

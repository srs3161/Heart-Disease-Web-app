import React from 'react';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { ListChecks } from 'lucide-react';

export default function FeatureImportance({ featureImportance = [] }) {
  const data = featureImportance.map((item) => ({
    ...item,
    displayName: String(item.name || '').replace('chest pain type', 'Chest Pain').replace('exercise angina', 'Exercise').replace('oldpeak', 'Oldpeak').replace('ST slope', 'ST Slope').replace('gender', 'Gender'),
  }));

  const styles = {
    card: {
      height: '100%',
      background: '#ffffff',
      borderRadius: '24px',
      padding: '22px',
      border: '1px solid #e2e8f0',
      boxShadow: '0 18px 40px rgba(15, 23, 42, 0.08)',
      display: 'flex',
      flexDirection: 'column',
    },
    header: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      marginBottom: '14px',
    },
    iconBox: {
      width: '46px',
      height: '46px',
      borderRadius: '16px',
      background: '#fff7ed',
      color: '#ea580c',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
    },
    label: {
      margin: 0,
      color: '#64748b',
      fontSize: '13px',
      fontWeight: 800,
      textTransform: 'uppercase',
      letterSpacing: '0.08em',
    },
    title: {
      margin: '4px 0 0',
      color: '#0f172a',
      fontSize: '22px',
      letterSpacing: '-0.02em',
    },
    chart: {
      flex: 1,
      minHeight: '310px',
      background: 'linear-gradient(180deg, #f8fafc, #ffffff)',
      borderRadius: '20px',
      border: '1px solid #e2e8f0',
      padding: '14px',
    },
    note: {
      marginTop: '14px',
      borderRadius: '16px',
      padding: '13px',
      background: '#fff7ed',
      color: '#9a3412',
      border: '1px solid #fed7aa',
      fontSize: '13px',
      lineHeight: 1.5,
      fontWeight: 700,
    },
  };

  return (
    <section style={styles.card}>
      <div style={styles.header}>
        <div style={styles.iconBox}>
          <ListChecks size={23} />
        </div>
        <div>
          <p style={styles.label}>Model explanation</p>
          <h3 style={styles.title}>Most affecting factors</h3>
        </div>
      </div>

      <div style={styles.chart}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical" margin={{ top: 12, right: 22, left: 18, bottom: 8 }}>
            <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e2e8f0" />
            <XAxis type="number" tick={{ fill: '#64748b', fontSize: 12, fontWeight: 700 }} />
            <YAxis dataKey="displayName" type="category" width={94} tick={{ fill: '#334155', fontSize: 12, fontWeight: 800 }} />
            <Tooltip
              formatter={(value) => [`${Number(value).toFixed(2)}%`, 'Importance']}
              contentStyle={{ borderRadius: 14, border: '1px solid #e2e8f0', boxShadow: '0 14px 28px rgba(15,23,42,0.12)' }}
            />
            <defs>
              <linearGradient id="importanceGradient" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#f97316" />
                <stop offset="100%" stopColor="#facc15" />
              </linearGradient>
            </defs>
            <Bar dataKey="importance" fill="url(#importanceGradient)" radius={[0, 12, 12, 0]} barSize={26} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div style={styles.note}>Higher bars mean the feature had stronger influence on this specific prediction.</div>
    </section>
  );
}

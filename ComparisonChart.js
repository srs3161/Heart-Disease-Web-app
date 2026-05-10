import React from 'react';
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { GitCompare } from 'lucide-react';

export default function ComparisonChart({ formData, healthyBaseline }) {
  const comparisonData = [
    { name: 'Chest Pain', 'Your Data': parseFloat(formData.chestPainType) || 0, 'Healthy Baseline': healthyBaseline.chestPainType },
    { name: 'Exercise', 'Your Data': parseFloat(formData.exerciseAngina) || 0, 'Healthy Baseline': healthyBaseline.exerciseAngina },
    { name: 'Oldpeak', 'Your Data': parseFloat(formData.oldpeak) || 0, 'Healthy Baseline': healthyBaseline.oldpeak },
    { name: 'ST Slope', 'Your Data': parseFloat(formData.stSlope) || 0, 'Healthy Baseline': healthyBaseline.stSlope },
  ];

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
    header: { display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' },
    iconBox: {
      width: '46px', height: '46px', borderRadius: '16px', background: '#ecfeff', color: '#0891b2',
      display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
    },
    label: { margin: 0, color: '#64748b', fontSize: '13px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em' },
    title: { margin: '4px 0 0', color: '#0f172a', fontSize: '22px', letterSpacing: '-0.02em' },
    chart: {
      flex: 1,
      minHeight: '310px',
      background: 'linear-gradient(180deg, #f8fafc, #ffffff)',
      borderRadius: '20px',
      border: '1px solid #e2e8f0',
      padding: '14px',
    },
    note: {
      marginTop: '14px', borderRadius: '16px', padding: '13px', background: '#ecfeff', color: '#155e75',
      border: '1px solid #a5f3fc', fontSize: '13px', lineHeight: 1.5, fontWeight: 700,
    },
  };

  return (
    <section style={styles.card}>
      <div style={styles.header}>
        <div style={styles.iconBox}><GitCompare size={23} /></div>
        <div>
          <p style={styles.label}>Baseline comparison</p>
          <h3 style={styles.title}>Your data vs healthy average</h3>
        </div>
      </div>

      <div style={styles.chart}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={comparisonData} barGap={6} margin={{ top: 18, right: 18, left: 0, bottom: 16 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="name" tick={{ fill: '#334155', fontSize: 12, fontWeight: 800 }} />
            <YAxis tick={{ fill: '#64748b', fontSize: 12, fontWeight: 700 }} />
            <Tooltip contentStyle={{ borderRadius: 14, border: '1px solid #e2e8f0', boxShadow: '0 14px 28px rgba(15,23,42,0.12)' }} />
            <Legend />
            <Bar dataKey="Your Data" fill="#2563eb" radius={[10, 10, 0, 0]} />
            <Bar dataKey="Healthy Baseline" fill="#14b8a6" radius={[10, 10, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div style={styles.note}>This chart compares the selected values with the saved healthy baseline data.</div>
    </section>
  );
}

import React from 'react';
import { AlertCircle, BarChart3, FileText, HeartHandshake } from 'lucide-react';

export default function DashboardDescription({ prediction }) {
  const riskLevel = prediction?.riskLevel || 'Unknown';
  const riskScore = prediction?.riskScore || 0;

  const copy = {
    High: {
      color: '#dc2626',
      bg: '#fee2e2',
      title: 'Take this result seriously',
      text: 'Your model score is in a higher range. A healthcare professional should review your symptoms, history, and test results.',
    },
    Moderate: {
      color: '#d97706',
      bg: '#fef3c7',
      title: 'Monitor and follow up',
      text: 'Your score shows some risk factors. Discuss lifestyle changes, prevention, and follow-up testing with a provider.',
    },
    Low: {
      color: '#059669',
      bg: '#d1fae5',
      title: 'Keep healthy habits',
      text: 'Your score is lower, but regular checkups, exercise, diet, and awareness of symptoms are still important.',
    },
    Unknown: {
      color: '#2563eb',
      bg: '#dbeafe',
      title: 'Result not ready',
      text: 'Submit the form to generate your personalized dashboard.',
    },
  };

  const current = copy[riskLevel] || copy.Unknown;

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
      gap: '16px',
    },
    header: { display: 'flex', alignItems: 'center', gap: '12px' },
    iconBox: {
      width: '46px', height: '46px', borderRadius: '16px', background: '#eef2ff', color: '#4f46e5',
      display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
    },
    label: { margin: 0, color: '#64748b', fontSize: '13px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em' },
    title: { margin: '4px 0 0', color: '#0f172a', fontSize: '22px', letterSpacing: '-0.02em' },
    highlight: {
      background: current.bg,
      border: `1px solid ${current.color}33`,
      borderLeft: `5px solid ${current.color}`,
      borderRadius: '18px',
      padding: '16px',
      color: '#0f172a',
    },
    highlightTitle: { margin: '0 0 6px', color: current.color, fontSize: '16px', fontWeight: 900 },
    text: { margin: 0, color: '#475569', lineHeight: 1.65, fontSize: '14px' },
    item: {
      display: 'flex', gap: '12px', padding: '15px', borderRadius: '18px', background: '#f8fafc', border: '1px solid #e2e8f0',
    },
    itemIcon: {
      width: '36px', height: '36px', borderRadius: '12px', background: '#ffffff', border: '1px solid #e2e8f0',
      display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#2563eb', flexShrink: 0,
    },
    itemTitle: { margin: '0 0 4px', color: '#0f172a', fontWeight: 900, fontSize: '14px' },
  };

  return (
    <section style={styles.card}>
      <div style={styles.header}>
        <div style={styles.iconBox}><FileText size={23} /></div>
        <div>
          <p style={styles.label}>Explanation</p>
          <h3 style={styles.title}>Understanding your results</h3>
        </div>
      </div>

      <div style={styles.highlight}>
        <p style={styles.highlightTitle}>{current.title}</p>
        <p style={styles.text}>{current.text}</p>
      </div>

      <div style={styles.item}>
        <div style={styles.itemIcon}><AlertCircle size={18} /></div>
        <div>
          <p style={styles.itemTitle}>Risk assessment</p>
          <p style={styles.text}>Your current result is <strong>{riskLevel}</strong> with a score of <strong>{riskScore}%</strong>.</p>
        </div>
      </div>

      <div style={styles.item}>
        <div style={styles.itemIcon}><BarChart3 size={18} /></div>
        <div>
          <p style={styles.itemTitle}>Feature importance</p>
          <p style={styles.text}>The factor chart shows which inputs had the strongest impact on this prediction.</p>
        </div>
      </div>

      <div style={styles.item}>
        <div style={styles.itemIcon}><HeartHandshake size={18} /></div>
        <div>
          <p style={styles.itemTitle}>Next step</p>
          <p style={styles.text}>Use this dashboard for learning and screening support only. Do not use it as a diagnosis.</p>
        </div>
      </div>
    </section>
  );
}

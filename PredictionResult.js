import React from 'react';
import { AlertCircle, AlertTriangle, CheckCircle, HeartPulse } from 'lucide-react';
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';

export default function PredictionResult({ prediction }) {
  const riskLevel = prediction?.riskLevel || 'Unknown';
  const riskScore = Number(prediction?.riskScore || 0);

  const configs = {
    High: {
      icon: AlertTriangle,
      color: '#dc2626',
      light: '#fee2e2',
      text: '#7f1d1d',
      message: 'Higher risk detected. Please consult a healthcare professional.',
    },
    Moderate: {
      icon: AlertCircle,
      color: '#d97706',
      light: '#fef3c7',
      text: '#78350f',
      message: 'Moderate risk detected. Monitor your health and discuss prevention steps.',
    },
    Low: {
      icon: CheckCircle,
      color: '#059669',
      light: '#d1fae5',
      text: '#064e3b',
      message: 'Lower risk detected. Continue healthy habits and regular checkups.',
    },
    Unknown: {
      icon: HeartPulse,
      color: '#2563eb',
      light: '#dbeafe',
      text: '#1e3a8a',
      message: 'Assessment result is being prepared.',
    },
  };

  const config = configs[riskLevel] || configs.Unknown;
  const RiskIcon = config.icon;
  const pieData = [
    { name: 'Risk', value: riskScore },
    { name: 'Remaining', value: Math.max(0, 100 - riskScore) },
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
    top: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      gap: '16px',
      marginBottom: '18px',
    },
    iconBox: {
      width: '48px',
      height: '48px',
      borderRadius: '16px',
      background: config.light,
      color: config.color,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
    },
    label: {
      color: '#64748b',
      fontSize: '13px',
      fontWeight: 800,
      textTransform: 'uppercase',
      letterSpacing: '0.08em',
      margin: 0,
    },
    title: {
      color: '#0f172a',
      fontSize: '22px',
      margin: '4px 0 0',
      letterSpacing: '-0.02em',
    },
    chartWrap: {
      position: 'relative',
      flex: 1,
      minHeight: '260px',
      background: 'linear-gradient(180deg, #f8fafc, #ffffff)',
      borderRadius: '20px',
      border: '1px solid #e2e8f0',
      padding: '12px',
    },
    centerScore: {
      position: 'absolute',
      inset: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      pointerEvents: 'none',
      flexDirection: 'column',
      paddingTop: '16px',
    },
    score: {
      fontSize: '44px',
      lineHeight: 1,
      fontWeight: 950,
      color: '#0f172a',
      letterSpacing: '-0.05em',
    },
    riskText: {
      marginTop: '8px',
      padding: '7px 12px',
      borderRadius: '999px',
      background: config.light,
      color: config.text,
      fontWeight: 900,
      fontSize: '13px',
    },
    footer: {
      marginTop: '16px',
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '12px',
    },
    mini: {
      borderRadius: '16px',
      padding: '14px',
      background: '#f8fafc',
      border: '1px solid #e2e8f0',
    },
    miniLabel: {
      margin: '0 0 4px',
      fontSize: '12px',
      color: '#64748b',
      fontWeight: 800,
    },
    miniValue: {
      margin: 0,
      color: '#0f172a',
      fontSize: '18px',
      fontWeight: 900,
    },
    message: {
      gridColumn: '1 / -1',
      borderRadius: '16px',
      padding: '14px',
      background: config.light,
      color: config.text,
      border: `1px solid ${config.color}33`,
      fontSize: '13px',
      lineHeight: 1.5,
      fontWeight: 700,
    },
  };

  return (
    <section style={styles.card}>
      <div style={styles.top}>
        <div>
          <p style={styles.label}>Prediction result</p>
          <h3 style={styles.title}>Heart disease risk</h3>
        </div>
        <div style={styles.iconBox}>
          <RiskIcon size={24} />
        </div>
      </div>

      <div style={styles.chartWrap}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={pieData} dataKey="value" innerRadius="68%" outerRadius="90%" startAngle={90} endAngle={-270} paddingAngle={3}>
              <Cell fill={config.color} />
              <Cell fill="#e2e8f0" />
            </Pie>
            <Tooltip formatter={(value) => `${Number(value).toFixed(2)}%`} />
          </PieChart>
        </ResponsiveContainer>
        <div style={styles.centerScore}>
          <div style={styles.score}>{riskScore.toFixed(1)}%</div>
          <div style={styles.riskText}>{riskLevel} Risk</div>
        </div>
      </div>

      <div style={styles.footer}>
        <div style={styles.mini}>
          <p style={styles.miniLabel}>Risk score</p>
          <p style={styles.miniValue}>{riskScore.toFixed(2)}%</p>
        </div>
        <div style={styles.mini}>
          <p style={styles.miniLabel}>Risk level</p>
          <p style={styles.miniValue}>{riskLevel}</p>
        </div>
        <div style={styles.message}>{config.message}</div>
      </div>
    </section>
  );
}

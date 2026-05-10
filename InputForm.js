// components/InputForm.js
import React from "react";
import { Activity, ChevronDown, HeartPulse, Loader, TrendingUp, User, Zap } from "lucide-react";

export default function InputForm({ formData, handleInputChange, makePrediction, loading }) {
  const isComplete = [
    formData.age,
    formData.sex,
    formData.chestPainType,
    formData.exerciseAngina,
    formData.oldpeak,
    formData.stSlope,
  ].every((value) => value !== "" && value !== null && value !== undefined);

  const options = {
    sex: [
      { value: "0", label: "Female" },
      { value: "1", label: "Male" },
    ],
    chestPainType: [
      { value: "0", label: "Typical Angina" },
      { value: "1", label: "Atypical Angina" },
      { value: "2", label: "Non-anginal Pain" },
      { value: "3", label: "Asymptomatic" },
    ],
    exerciseAngina: [
      { value: "0", label: "No" },
      { value: "1", label: "Yes" },
    ],
    stSlope: [
      { value: "0", label: "Upsloping" },
      { value: "1", label: "Flat" },
      { value: "2", label: "Downsloping" },
    ],
  };

  const styles = {
    card: {
      background: "#ffffff",
      borderRadius: "24px",
      padding: "26px",
      border: "1px solid #e2e8f0",
    },
    header: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: "16px",
      marginBottom: "24px",
    },
    eyebrow: {
      display: "inline-flex",
      alignItems: "center",
      gap: "8px",
      color: "#2563eb",
      background: "#eff6ff",
      padding: "7px 11px",
      borderRadius: "999px",
      fontSize: "13px",
      fontWeight: 800,
      marginBottom: "10px",
    },
    title: {
      fontSize: "28px",
      lineHeight: 1.1,
      letterSpacing: "-0.03em",
      color: "#0f172a",
      margin: 0,
    },
    subtitle: {
      margin: "10px 0 0",
      color: "#64748b",
      lineHeight: 1.6,
      fontSize: "14px",
    },
    progress: {
      width: "74px",
      height: "74px",
      borderRadius: "24px",
      background: "linear-gradient(135deg, #dbeafe, #ccfbf1)",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      color: "#0f172a",
      fontWeight: 900,
      border: "1px solid #bfdbfe",
      flexShrink: 0,
    },
    grid: {
      display: "grid",
      gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
      gap: "16px",
    },
    field: {
      background: "#f8fafc",
      border: "1px solid #e2e8f0",
      borderRadius: "18px",
      padding: "16px",
      transition: "0.2s ease",
    },
    label: {
      display: "flex",
      alignItems: "center",
      gap: "8px",
      fontWeight: 800,
      color: "#334155",
      fontSize: "14px",
      marginBottom: "10px",
    },
    hint: {
      color: "#64748b",
      fontSize: "12px",
      lineHeight: 1.45,
      marginTop: "8px",
    },
    input: {
      width: "100%",
      boxSizing: "border-box",
      border: "1px solid #cbd5e1",
      background: "#ffffff",
      borderRadius: "14px",
      padding: "13px 14px",
      fontSize: "15px",
      color: "#0f172a",
      outline: "none",
    },
    selectWrap: {
      position: "relative",
    },
    select: {
      width: "100%",
      boxSizing: "border-box",
      border: "1px solid #cbd5e1",
      background: "#ffffff",
      borderRadius: "14px",
      padding: "13px 42px 13px 14px",
      fontSize: "15px",
      color: "#0f172a",
      outline: "none",
      appearance: "none",
    },
    chevron: {
      position: "absolute",
      right: "14px",
      top: "50%",
      transform: "translateY(-50%)",
      pointerEvents: "none",
      color: "#64748b",
    },
    fullWidth: {
      gridColumn: "1 / -1",
    },
    button: {
      width: "100%",
      marginTop: "20px",
      border: "none",
      borderRadius: "18px",
      padding: "16px 18px",
      fontSize: "16px",
      fontWeight: 900,
      color: "white",
      cursor: loading || !isComplete ? "not-allowed" : "pointer",
      background:
        loading || !isComplete
          ? "linear-gradient(135deg, #94a3b8, #64748b)"
          : "linear-gradient(135deg, #2563eb, #0f766e)",
      boxShadow: loading || !isComplete ? "none" : "0 14px 28px rgba(37, 99, 235, 0.26)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "10px",
    },
    note: {
      marginTop: "16px",
      borderRadius: "16px",
      padding: "14px",
      background: "#fefce8",
      border: "1px solid #fde68a",
      color: "#854d0e",
      fontSize: "13px",
      lineHeight: 1.5,
    },
  };

  const filledCount = [
    formData.age,
    formData.sex,
    formData.chestPainType,
    formData.exerciseAngina,
    formData.oldpeak,
    formData.stSlope,
  ].filter((value) => value !== "" && value !== null && value !== undefined).length;

  const FieldHeader = ({ icon: Icon, title }) => (
    <label style={styles.label}>
      <Icon size={17} />
      {title}
    </label>
  );

  const SelectField = ({ name, label, icon, value, choices, hint }) => (
    <div style={styles.field}>
      <FieldHeader icon={icon} title={label} />
      <div style={styles.selectWrap}>
        <select name={name} value={value} onChange={handleInputChange} style={styles.select}>
          <option value="">Select option</option>
          {choices.map((choice) => (
            <option key={choice.value} value={choice.value}>
              {choice.label}
            </option>
          ))}
        </select>
        <ChevronDown size={18} style={styles.chevron} />
      </div>
      <div style={styles.hint}>{hint}</div>
    </div>
  );

  return (
    <form
      style={styles.card}
      onSubmit={(event) => {
        event.preventDefault();
        if (isComplete && !loading) makePrediction();
      }}
    >
      <style>{`
        @media (max-width: 720px) {
          .health-form-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>

      <div style={styles.header}>
        <div>
          <div style={styles.eyebrow}>
            <HeartPulse size={16} /> Patient Input
          </div>
          <h2 style={styles.title}>Health assessment form</h2>
          <p style={styles.subtitle}>
            Complete all fields below, then generate your prediction dashboard.
          </p>
        </div>
        <div style={styles.progress}>
          <span style={{ fontSize: "22px" }}>{filledCount}/6</span>
          <span style={{ fontSize: "11px", color: "#475569" }}>filled</span>
        </div>
      </div>

      <div className="health-form-grid" style={styles.grid}>
        <div style={styles.field}>
          <FieldHeader icon={User} title="Age" />
          <input
            type="number"
            name="age"
            value={formData.age}
            onChange={handleInputChange}
            min="1"
            max="120"
            placeholder="Example: 52"
            style={styles.input}
          />
          <div style={styles.hint}>Age is displayed on the report and chatbot context.</div>
        </div>

        <SelectField
          name="sex"
          label="Sex"
          icon={User}
          value={formData.sex}
          choices={options.sex}
          hint="Choose the biological sex value used by the model."
        />

        <SelectField
          name="chestPainType"
          label="Chest Pain Type"
          icon={HeartPulse}
          value={formData.chestPainType}
          choices={options.chestPainType}
          hint="Select the closest chest pain category."
        />

        <SelectField
          name="exerciseAngina"
          label="Exercise Angina"
          icon={Activity}
          value={formData.exerciseAngina}
          choices={options.exerciseAngina}
          hint="Chest pain or discomfort during physical activity."
        />

        <div style={styles.field}>
          <FieldHeader icon={TrendingUp} title="Oldpeak" />
          <input
            type="number"
            step="0.1"
            name="oldpeak"
            value={formData.oldpeak}
            onChange={handleInputChange}
            placeholder="Example: 1.2"
            style={styles.input}
          />
          <div style={styles.hint}>ST depression value from exercise testing.</div>
        </div>

        <SelectField
          name="stSlope"
          label="ST Slope"
          icon={Zap}
          value={formData.stSlope}
          choices={options.stSlope}
          hint="Slope of the peak exercise ST segment."
        />
      </div>

      <button type="submit" disabled={loading || !isComplete} style={styles.button}>
        {loading ? <Loader size={20} className="spin-loader" /> : <HeartPulse size={20} />}
        {loading ? "Analyzing health data..." : "Generate Risk Dashboard"}
      </button>

      <div style={styles.note}>
        <strong>Note:</strong> The model predicts risk from sex, chest pain type, exercise angina, oldpeak, and ST slope. Age is kept for the report/chatbot display.
      </div>

      <style>{`
        .spin-loader { animation: spin 1s linear infinite; }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
    </form>
  );
}

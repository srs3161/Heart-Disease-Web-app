// pages/ResultsPage.js
import React, { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, Download, HeartPulse, Moon, Sun, UserRound } from "lucide-react";
import PredictionResult from "../components/PredictionResult";
import ComparisonChart from "../components/ComparisonChart";
import FeatureImportance from "../components/FeatureImportance";
import DashboardDescription from "../components/DashboardDescription";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

export default function ResultsPage({
  prediction: propPrediction,
  formData: propFormData,
  healthyBaseline: propHealthyBaseline,
  featureImportance: propFeatureImportance,
}) {
  const navigate = useNavigate();
  const location = useLocation();
  const dashboardRef = useRef(null);

  const [prediction, setPrediction] = useState(null);
  const [formData, setFormData] = useState(null);
  const [healthyBaseline, setHealthyBaseline] = useState(null);
  const [featureImportance, setFeatureImportance] = useState(null);
  const [isDarkMode, setIsDarkMode] = useState(() => localStorage.getItem("theme") === "dark");

  useEffect(() => {
    const source = location.state || {
      prediction: propPrediction,
      formData: propFormData,
      healthyBaseline: propHealthyBaseline,
      featureImportance: propFeatureImportance,
    };

    setPrediction(source?.prediction || null);
    setFormData(source?.formData || null);
    setHealthyBaseline(source?.healthyBaseline || null);
    setFeatureImportance(source?.featureImportance || null);
  }, [location.state, propPrediction, propFormData, propHealthyBaseline, propFeatureImportance]);

  useEffect(() => {
    localStorage.setItem("theme", isDarkMode ? "dark" : "light");
  }, [isDarkMode]);

  const getChestPainType = (value) => {
    const types = {
      "0": "Typical Angina",
      "1": "Atypical Angina",
      "2": "Non-anginal Pain",
      "3": "Asymptomatic",
    };
    return types[String(value)] || `Type ${value}`;
  };

  const getSTSlope = (value) => {
    const slopes = {
      "0": "Upsloping",
      "1": "Flat",
      "2": "Downsloping",
    };
    return slopes[String(value)] || `Type ${value}`;
  };

  const downloadReport = async () => {
    try {
      const element = dashboardRef.current;
      if (!element) return;

      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: isDarkMode ? "#0f172a" : "#eef7ff",
      });

      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      const ratio = Math.min(pdfWidth / canvas.width, pdfHeight / canvas.height);
      const imgX = (pdfWidth - canvas.width * ratio) / 2;

      pdf.addImage(imgData, "PNG", imgX, 0, canvas.width * ratio, canvas.height * ratio);
      pdf.save(`Heart_Risk_Report_${new Date().toISOString().split("T")[0]}.pdf`);
    } catch (error) {
      console.error("Error generating PDF:", error);
      alert("Failed to generate PDF. Please try again.");
    }
  };

  const theme = isDarkMode
    ? {
        page: "#0f172a",
        hero: "linear-gradient(135deg, #111827, #1e3a8a)",
        text: "#f8fafc",
        muted: "#cbd5e1",
        panel: "rgba(15, 23, 42, 0.82)",
        border: "rgba(148, 163, 184, 0.25)",
        soft: "rgba(255,255,255,0.08)",
      }
    : {
        page: "#eef7ff",
        hero: "linear-gradient(135deg, #2563eb, #0f766e)",
        text: "#0f172a",
        muted: "#64748b",
        panel: "rgba(255,255,255,0.78)",
        border: "#e2e8f0",
        soft: "#f8fafc",
      };

  const styles = {
    page: {
      minHeight: "100vh",
      background: isDarkMode
        ? "radial-gradient(circle at top left, rgba(37,99,235,0.26), transparent 34%), #0f172a"
        : "radial-gradient(circle at top left, rgba(59,130,246,0.2), transparent 32%), linear-gradient(135deg, #eef7ff, #f8fbff 52%, #ecfeff)",
      color: theme.text,
      fontFamily:
        "Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      paddingBottom: "32px",
    },
    nav: {
      position: "sticky",
      top: 0,
      zIndex: 20,
      backdropFilter: "blur(18px)",
      background: isDarkMode ? "rgba(15,23,42,0.82)" : "rgba(255,255,255,0.78)",
      borderBottom: `1px solid ${theme.border}`,
    },
    navInner: {
      maxWidth: "1240px",
      margin: "0 auto",
      padding: "16px 20px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: "14px",
    },
    brand: {
      display: "flex",
      alignItems: "center",
      gap: "12px",
      minWidth: 0,
    },
    brandIcon: {
      width: "44px",
      height: "44px",
      borderRadius: "15px",
      background: theme.hero,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "white",
      flexShrink: 0,
    },
    brandTitle: {
      margin: 0,
      fontSize: "20px",
      fontWeight: 950,
      letterSpacing: "-0.03em",
      whiteSpace: "nowrap",
      overflow: "hidden",
      textOverflow: "ellipsis",
    },
    brandSub: {
      margin: "2px 0 0",
      fontSize: "13px",
      color: theme.muted,
    },
    actions: {
      display: "flex",
      gap: "10px",
      flexWrap: "wrap",
      justifyContent: "flex-end",
    },
    navButton: {
      border: `1px solid ${theme.border}`,
      background: isDarkMode ? "rgba(255,255,255,0.08)" : "#ffffff",
      color: theme.text,
      borderRadius: "999px",
      padding: "11px 14px",
      display: "flex",
      gap: "8px",
      alignItems: "center",
      fontWeight: 850,
      cursor: "pointer",
      boxShadow: isDarkMode ? "none" : "0 10px 20px rgba(15,23,42,0.06)",
    },
    content: {
      maxWidth: "1240px",
      margin: "0 auto",
      padding: "26px 20px 0",
    },
    hero: {
      background: theme.hero,
      borderRadius: "30px",
      color: "white",
      padding: "28px",
      boxShadow: "0 24px 70px rgba(15, 23, 42, 0.22)",
      marginBottom: "22px",
      display: "grid",
      gridTemplateColumns: "1.2fr 0.8fr",
      gap: "18px",
      alignItems: "center",
    },
    heroTitle: {
      margin: 0,
      fontSize: "clamp(28px, 4vw, 44px)",
      lineHeight: 1.08,
      letterSpacing: "-0.045em",
    },
    heroText: {
      margin: "12px 0 0",
      color: "rgba(255,255,255,0.82)",
      lineHeight: 1.65,
      fontSize: "15px",
    },
    scorePill: {
      justifySelf: "end",
      background: "rgba(255,255,255,0.14)",
      border: "1px solid rgba(255,255,255,0.18)",
      borderRadius: "24px",
      padding: "20px",
      minWidth: "210px",
      textAlign: "center",
    },
    score: {
      fontSize: "44px",
      fontWeight: 950,
      letterSpacing: "-0.05em",
      margin: 0,
    },
    scoreLabel: {
      margin: "6px 0 0",
      color: "rgba(255,255,255,0.82)",
      fontWeight: 800,
    },
    patientCard: {
      background: theme.panel,
      border: `1px solid ${theme.border}`,
      borderRadius: "24px",
      padding: "20px",
      marginBottom: "22px",
      boxShadow: isDarkMode ? "none" : "0 18px 40px rgba(15, 23, 42, 0.08)",
    },
    sectionTitle: {
      display: "flex",
      alignItems: "center",
      gap: "10px",
      margin: "0 0 16px",
      fontSize: "20px",
      fontWeight: 950,
      letterSpacing: "-0.025em",
    },
    infoGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
      gap: "12px",
    },
    infoItem: {
      background: theme.soft,
      border: `1px solid ${theme.border}`,
      borderRadius: "18px",
      padding: "14px",
    },
    infoLabel: {
      margin: "0 0 5px",
      color: theme.muted,
      fontSize: "12px",
      textTransform: "uppercase",
      letterSpacing: "0.08em",
      fontWeight: 850,
    },
    infoValue: {
      margin: 0,
      color: theme.text,
      fontSize: "17px",
      fontWeight: 950,
    },
    grid: {
      display: "grid",
      gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
      gap: "20px",
      alignItems: "stretch",
    },
    panelWrap: {
      minHeight: "470px",
    },
    disclaimer: {
      marginTop: "22px",
      borderRadius: "20px",
      padding: "16px",
      background: isDarkMode ? "rgba(120, 53, 15, 0.45)" : "#fffbeb",
      border: "1px solid #f59e0b66",
      color: isDarkMode ? "#fde68a" : "#92400e",
      lineHeight: 1.55,
      fontSize: "14px",
      fontWeight: 650,
    },
    empty: {
      maxWidth: "760px",
      margin: "70px auto",
      background: theme.panel,
      border: `1px solid ${theme.border}`,
      borderRadius: "30px",
      padding: "34px",
      textAlign: "center",
      boxShadow: isDarkMode ? "none" : "0 18px 40px rgba(15, 23, 42, 0.08)",
    },
  };

  if (!prediction || !formData) {
    return (
      <main style={styles.page}>
        <div style={styles.content}>
          <div style={styles.empty}>
            <HeartPulse size={42} color="#2563eb" />
            <h2>No result data found</h2>
            <p style={{ color: theme.muted, lineHeight: 1.6 }}>
              Please go back to the input page, fill out the form, and generate the dashboard again.
            </p>
            <button style={styles.navButton} onClick={() => navigate("/")}>Back to Form</button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main style={styles.page}>
      <style>{`
        @media (max-width: 900px) {
          .results-hero { grid-template-columns: 1fr !important; }
          .score-pill { justify-self: stretch !important; }
          .results-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>

      <nav style={styles.nav}>
        <div style={styles.navInner}>
          <div style={styles.brand}>
            <div style={styles.brandIcon}><HeartPulse size={24} /></div>
            <div>
              <h1 style={styles.brandTitle}>Heart Risk Dashboard</h1>
              <p style={styles.brandSub}>Prediction summary and model explanation</p>
            </div>
          </div>
          <div style={styles.actions}>
            <button style={styles.navButton} onClick={() => navigate("/")}> <ArrowLeft size={18} /> Back</button>
            <button style={styles.navButton} onClick={() => setIsDarkMode((prev) => !prev)}>
              {isDarkMode ? <Sun size={18} /> : <Moon size={18} />} {isDarkMode ? "Light" : "Dark"}
            </button>
            <button style={styles.navButton} onClick={downloadReport}> <Download size={18} /> PDF</button>
          </div>
        </div>
      </nav>

      <div ref={dashboardRef} style={styles.content}>
        <section className="results-hero" style={styles.hero}>
          <div>
            <h2 style={styles.heroTitle}>Your personalized heart risk report is ready.</h2>
            <p style={styles.heroText}>
              Review the model prediction, compare patient values with the healthy baseline, and see which factors influenced the result most.
            </p>
          </div>
          <div className="score-pill" style={styles.scorePill}>
            <p style={styles.score}>{Number(prediction.riskScore || 0).toFixed(1)}%</p>
            <p style={styles.scoreLabel}>{prediction.riskLevel} Risk Level</p>
          </div>
        </section>

        <section style={styles.patientCard}>
          <h3 style={styles.sectionTitle}><UserRound size={21} /> Patient Summary</h3>
          <div style={styles.infoGrid}>
            <div style={styles.infoItem}>
              <p style={styles.infoLabel}>Age</p>
              <p style={styles.infoValue}>{formData.age || "N/A"}</p>
            </div>
            <div style={styles.infoItem}>
              <p style={styles.infoLabel}>Sex</p>
              <p style={styles.infoValue}>{String(formData.sex) === "1" ? "Male" : "Female"}</p>
            </div>
            <div style={styles.infoItem}>
              <p style={styles.infoLabel}>Chest Pain</p>
              <p style={styles.infoValue}>{getChestPainType(formData.chestPainType)}</p>
            </div>
            <div style={styles.infoItem}>
              <p style={styles.infoLabel}>Exercise Angina</p>
              <p style={styles.infoValue}>{String(formData.exerciseAngina) === "1" ? "Yes" : "No"}</p>
            </div>
            <div style={styles.infoItem}>
              <p style={styles.infoLabel}>Oldpeak</p>
              <p style={styles.infoValue}>{formData.oldpeak}</p>
            </div>
            <div style={styles.infoItem}>
              <p style={styles.infoLabel}>ST Slope</p>
              <p style={styles.infoValue}>{getSTSlope(formData.stSlope)}</p>
            </div>
          </div>
        </section>

        <section className="results-grid" style={styles.grid}>
          <div style={styles.panelWrap}><PredictionResult prediction={prediction} /></div>
          {featureImportance && <div style={styles.panelWrap}><FeatureImportance featureImportance={featureImportance} /></div>}
          {healthyBaseline && <div style={styles.panelWrap}><ComparisonChart formData={formData} healthyBaseline={healthyBaseline} /></div>}
          <div style={styles.panelWrap}><DashboardDescription prediction={prediction} formData={formData} /></div>
        </section>

        <div style={styles.disclaimer}>
          <strong>Medical Disclaimer:</strong> This risk analysis is for informational and educational purposes only. It is not a substitute for professional medical advice, diagnosis, or treatment.
        </div>
      </div>
    </main>
  );
}

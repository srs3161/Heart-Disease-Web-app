// pages/InputPage.js
import React from "react";
import InputForm from "../components/InputForm";
import { HeartPulse, ShieldCheck, Activity, Stethoscope } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function InputPage({ formData, handleInputChange, makePrediction, loading }) {
  const navigate = useNavigate();

  const handlePrediction = async () => {
    await makePrediction(navigate);
  };

  const styles = {
    page: {
      minHeight: "100vh",
      background:
        "radial-gradient(circle at top left, rgba(59,130,246,0.22), transparent 32%), linear-gradient(135deg, #eef7ff 0%, #f8fbff 50%, #ecfeff 100%)",
      padding: "32px 18px",
      fontFamily:
        "Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    },
    wrapper: {
      maxWidth: "1180px",
      margin: "0 auto",
      display: "grid",
      gridTemplateColumns: "minmax(0, 0.9fr) minmax(360px, 1.1fr)",
      gap: "28px",
      alignItems: "center",
    },
    heroCard: {
      background: "linear-gradient(145deg, #0f172a 0%, #1e3a8a 52%, #0f766e 100%)",
      color: "white",
      borderRadius: "30px",
      padding: "34px",
      minHeight: "620px",
      boxShadow: "0 24px 70px rgba(15, 23, 42, 0.24)",
      position: "relative",
      overflow: "hidden",
    },
    glow: {
      position: "absolute",
      right: "-90px",
      top: "-90px",
      width: "240px",
      height: "240px",
      borderRadius: "999px",
      background: "rgba(125, 211, 252, 0.22)",
      filter: "blur(2px)",
    },
    badge: {
      display: "inline-flex",
      alignItems: "center",
      gap: "8px",
      padding: "8px 12px",
      borderRadius: "999px",
      background: "rgba(255,255,255,0.14)",
      border: "1px solid rgba(255,255,255,0.18)",
      fontSize: "14px",
      fontWeight: 700,
      marginBottom: "28px",
    },
    title: {
      fontSize: "clamp(34px, 5vw, 58px)",
      lineHeight: 1.02,
      margin: "0 0 18px",
      letterSpacing: "-0.055em",
    },
    subtitle: {
      fontSize: "17px",
      lineHeight: 1.75,
      color: "rgba(255,255,255,0.82)",
      maxWidth: "560px",
      marginBottom: "30px",
    },
    statGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(3, 1fr)",
      gap: "12px",
      margin: "28px 0",
    },
    stat: {
      padding: "16px",
      borderRadius: "18px",
      background: "rgba(255,255,255,0.12)",
      border: "1px solid rgba(255,255,255,0.14)",
      backdropFilter: "blur(16px)",
    },
    statValue: {
      fontSize: "22px",
      fontWeight: 900,
      marginBottom: "4px",
    },
    statLabel: {
      fontSize: "12px",
      color: "rgba(255,255,255,0.72)",
      lineHeight: 1.35,
    },
    stepList: {
      display: "grid",
      gap: "12px",
      marginTop: "30px",
    },
    step: {
      display: "flex",
      gap: "12px",
      alignItems: "flex-start",
      padding: "14px",
      borderRadius: "18px",
      background: "rgba(255,255,255,0.1)",
      border: "1px solid rgba(255,255,255,0.12)",
    },
    stepIcon: {
      width: "36px",
      height: "36px",
      borderRadius: "12px",
      background: "rgba(255,255,255,0.14)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0,
    },
    formShell: {
      background: "rgba(255,255,255,0.76)",
      border: "1px solid rgba(226,232,240,0.9)",
      borderRadius: "30px",
      padding: "18px",
      boxShadow: "0 24px 70px rgba(59, 130, 246, 0.16)",
      backdropFilter: "blur(18px)",
    },
  };

  return (
    <main style={styles.page}>
      <style>{`
        @media (max-width: 980px) {
          .input-page-grid { grid-template-columns: 1fr !important; }
          .hero-panel { min-height: auto !important; }
        }
        @media (max-width: 640px) {
          .hero-stats { grid-template-columns: 1fr !important; }
        }
      `}</style>

      <section className="input-page-grid" style={styles.wrapper}>
        <div className="hero-panel" style={styles.heroCard}>
          <div style={styles.glow} />
          <div style={{ position: "relative", zIndex: 1 }}>
            <div style={styles.badge}>
              <HeartPulse size={18} />
              Heart Risk Intelligence
            </div>

            <h1 style={styles.title}>Check your heart risk in a cleaner dashboard.</h1>
            <p style={styles.subtitle}>
              Enter your health factors, run the model, and review your risk score, key contributing factors, and healthy baseline comparison in one place.
            </p>

            <div className="hero-stats" style={styles.statGrid}>
              <div style={styles.stat}>
                <div style={styles.statValue}>5</div>
                <div style={styles.statLabel}>model health inputs</div>
              </div>
              <div style={styles.stat}>
                <div style={styles.statValue}>SHAP</div>
                <div style={styles.statLabel}>factor importance</div>
              </div>
              <div style={styles.stat}>
                <div style={styles.statValue}>PDF</div>
                <div style={styles.statLabel}>downloadable report</div>
              </div>
            </div>

            <div style={styles.stepList}>
              <div style={styles.step}>
                <div style={styles.stepIcon}><Stethoscope size={18} /></div>
                <div>
                  <strong>Step 1:</strong> Fill out the form with patient values.
                </div>
              </div>
              <div style={styles.step}>
                <div style={styles.stepIcon}><Activity size={18} /></div>
                <div>
                  <strong>Step 2:</strong> Review the risk score and feature charts.
                </div>
              </div>
              <div style={styles.step}>
                <div style={styles.stepIcon}><ShieldCheck size={18} /></div>
                <div>
                  <strong>Reminder:</strong> This is an academic prediction tool, not a medical diagnosis.
                </div>
              </div>
            </div>
          </div>
        </div>

        <div style={styles.formShell}>
          <InputForm
            formData={formData}
            handleInputChange={handleInputChange}
            makePrediction={handlePrediction}
            loading={loading}
          />
        </div>
      </section>
    </main>
  );
}

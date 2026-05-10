// App.js - FIXED VERSION WITH PROPER DATA PASSING
import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, useNavigate } from "react-router-dom";
import InputPage from "./pages/InputPage";
import ResultsPage from "./pages/ResultsPage";
import MedicalChatbot from "./components/MedicalChatbot";

export default function App() {
  const API_BASE_URL = "http://localhost:5001";

  const [formData, setFormData] = useState({
    age: "",
    sex: "",
    chestPainType: "",
    exerciseAngina: "",
    oldpeak: "",
    stSlope: "",
  });

  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [healthyBaseline, setHealthyBaseline] = useState(null);
  const [featureImportance, setFeatureImportance] = useState(null);

  useEffect(() => {
    fetchHealthyBaseline();
  }, []);

  const fetchHealthyBaseline = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/healthy-baseline`);
      const data = await res.json();
      setHealthyBaseline(data);
    } catch (error) {
      console.error("Failed to fetch healthy baseline:", error);
    }
  };

  const makePrediction = async (navigate) => {
    setLoading(true);
    const startTime = Date.now();
    const minimumLoadingTime = 1500;
    
    try {
      const predictData = {
        sex: parseFloat(formData.sex),
        chestPainType: parseFloat(formData.chestPainType),
        exerciseAngina: parseFloat(formData.exerciseAngina),
        oldpeak: parseFloat(formData.oldpeak),
        stSlope: parseFloat(formData.stSlope),
      };
  
      console.log('📤 Sending prediction request:', predictData);

      const res = await fetch(`${API_BASE_URL}/api/predict`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(predictData),
      });
      
      const data = await res.json();
      console.log('✅ Prediction received:', data);
      
      const elapsedTime = Date.now() - startTime;
      const remainingTime = minimumLoadingTime - elapsedTime;
      
      if (remainingTime > 0) {
        await new Promise(resolve => setTimeout(resolve, remainingTime));
      }
      
      setPrediction(data);

      let importanceArray = [];
      if (data.personalizedFeatureImportance) {
        importanceArray = Object.entries(
          data.personalizedFeatureImportance
        ).map(([name, importance]) => ({
          name,
          importance,
        }));
        
        importanceArray.sort((a, b) => b.importance - a.importance);
        setFeatureImportance(importanceArray);
      }
  
      // ✅ PASS DATA VIA LOCATION STATE TO RESULTS PAGE
      setTimeout(() => {
        console.log('📍 Navigating to results with data:', {
          prediction: data,
          formData: formData,
          healthyBaseline: healthyBaseline,
          featureImportance: importanceArray
        });
        
        navigate("/results", {
          state: {
            prediction: data,
            formData: formData,
            healthyBaseline: healthyBaseline,
            featureImportance: importanceArray
          }
        });
      }, 500);
      
      return data;
    } 
    catch (error) {
      console.error("Prediction failed:", error);
      alert("Prediction failed. Please try again.");
      return null;
    } 
    finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={
            <InputPage
              formData={formData}
              handleInputChange={handleInputChange}
              makePrediction={makePrediction}
              loading={loading}
            />
          }
        />
        
        <Route
          path="/results"
          element={
            <ResultsPage />
          }
        />
      </Routes>
      
      {/* Medical Chatbot - appears on all pages but only shows data on /results */}
      <MedicalChatbot />
    </Router>
  );
}
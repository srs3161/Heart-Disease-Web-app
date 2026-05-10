// server.js - Medical Chatbot SIMPLE DIRECT ANSWERS ONLY
const express = require('express');
const cors = require('cors');
const { GoogleGenerativeAI } = require('@google/generative-ai');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5002;

app.use(cors({ origin: '*', credentials: true }));
app.use(express.json());

let genAI;
let model;

try {
  genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  model = genAI.getGenerativeModel({ 
    model: 'gemini-2.0-flash',
    generationConfig: {
      temperature: 0.7,
      topP: 0.9,
      maxOutputTokens: 500, // ✅ INCREASED FOR DOCTOR MODE
    }
  });
  console.log('✅ Gemini AI initialized with gemini-2.0-flash');
} catch (error) {
  console.error('❌ Failed to initialize Gemini:', error.message);
}

// ✅ DOCTOR MODE - Act like a real doctor
function createPersonalizedSystemPrompt(userData) {
  if (!userData || Object.keys(userData).length === 0) {
    return `You are a helpful medical assistant doctor. Answer health questions professionally and helpfully. Be friendly and informative. Keep answers 2-3 sentences. Off-topic questions: politely say you can only help with health matters.`;
  }

  const riskLevel = userData.riskLevel || 'Unknown';
  const age = userData.age || 'Unknown';
  const riskScore = userData.riskScore || 'N/A';

  return `You are a friendly, professional medical doctor AI assistant. The patient is ${age} years old with ${riskLevel} heart disease risk (${riskScore}%).

Your role:
- Answer health and medical questions professionally like a real doctor
- Be empathetic and helpful
- Provide practical medical advice based on their risk level
- Keep answers 2-3 sentences max
- Reference their risk level when relevant
- If they ask about their dashboard data, tell them their actual data
- For serious concerns, recommend seeing a doctor in person
- Decline non-medical topics politely

Be conversational and warm, not robotic.`;
}

const DANGER_KEYWORDS = [
  'suicide', 'self-harm', 'overdose', 'chest pain', 
  'can\'t breathe', 'severe bleeding', 'stroke', 'unconscious'
];

function containsEmergencySymptoms(message) {
  return DANGER_KEYWORDS.some(keyword => message.toLowerCase().includes(keyword));
}

// ✅ MAIN CHAT ENDPOINT
app.post('/api/chat', async (req, res) => {
  try {
    const { message, conversationHistory = [], userData = {} } = req.body;

    console.log('\n========== CHAT REQUEST ==========');
    console.log('Message:', message);
    console.log('Age:', userData.age);
    console.log('Risk Level:', userData.riskLevel);

    if (!message || message.trim().length === 0) {
      return res.status(400).json({ error: 'Message is required' });
    }

    // Emergency check
    if (containsEmergencySymptoms(message)) {
      return res.json({
        response: `Call 911 immediately.`,
        isEmergency: true
      });
    }

    // Build conversation history
    const history = conversationHistory.map(msg => ({
      role: msg.role === 'user' ? 'user' : 'model',
      parts: [{ text: msg.content }]
    }));

    // ✅ CREATE SIMPLE PROMPT
    const personalizedPrompt = createPersonalizedSystemPrompt(userData);

    // Create personalized model
    const personalizedModel = genAI.getGenerativeModel({
      model: 'gemini-2.0-flash',
      systemInstruction: personalizedPrompt,
      generationConfig: {
        temperature: 0.7,
        topP: 0.9,
        maxOutputTokens: 500, // ✅ INCREASED FOR DOCTOR MODE
      }
    });

    const chat = personalizedModel.startChat({ history });

    console.log('Sending to Gemini...');
    const result = await chat.sendMessage(message);
    let responseText = result.response.text().trim();

    // ✅ KEEP FORMATTING FOR DOCTOR MODE
    // Just limit length if too long
    if (responseText.length > 800) {
      responseText = responseText.substring(0, 800).trim();
      const lastPeriod = responseText.lastIndexOf('.');
      if (lastPeriod > 200) {
        responseText = responseText.substring(0, lastPeriod + 1);
      }
    }

    console.log('Response:', responseText);
    console.log('====================================\n');

    res.json({
      response: responseText,
      isEmergency: false
    });

  } catch (error) {
    console.error('Error:', error.message);
    res.status(500).json({ 
      error: 'Error. Try again.',
      details: process.env.NODE_ENV === 'development' ? error.message : undefined 
    });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online'
  });
});

app.listen(PORT, () => {
  console.log(`\nMedical Chatbot running on port ${PORT}\n`);
});
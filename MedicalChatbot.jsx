// components/MedicalChatbot.jsx - FINAL MODIFIED VERSION
import React, { useState, useRef, useEffect } from 'react';
import { Send, X, AlertCircle, MessageCircle, Trash2 } from 'lucide-react';
import { useLocation } from 'react-router-dom';

export default function MedicalChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  
  // ✅ Get data from location state (only available on /results page)
  const [prediction, setPrediction] = useState(null);
  const [formData, setFormData] = useState(null);
  
  // Load data when location changes
  useEffect(() => {
    if (location.state) {
      console.log('🔍 Chatbot received data:', {
        prediction: location.state.prediction,
        formData: location.state.formData
      });
      setPrediction(location.state.prediction);
      setFormData(location.state.formData);
    } else {
      setPrediction(null);
      setFormData(null);
    }
  }, [location]);
  
  // ✅ SIMPLE welcome message - NO styling, NO bullets
  const getWelcomeMessage = () => {
    if (!prediction || !formData) {
      return `Hi! I'm your Medical AI Assistant. Go to Results page after submitting health data to chat with me.`;
    }

    const riskLevel = prediction.riskLevel || 'Unknown';
    const age = formData.age || 'N/A';
    
    return `Hi! I'm your Medical AI Assistant. Your profile: Age ${age}, Risk Level ${riskLevel}, Risk Score ${prediction.riskScore}%. Ask me about your health.`;
  };
  
  const [messages, setMessages] = useState([
    {
      id: 1,
      role: 'assistant',
      content: getWelcomeMessage(),
      timestamp: new Date()
    }
  ]);
  
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5002';

  // Update welcome message when data changes
  useEffect(() => {
    setMessages([
      {
        id: 1,
        role: 'assistant',
        content: getWelcomeMessage(),
        timestamp: new Date()
      }
    ]);
  }, [prediction, formData]);

  // Auto-scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Focus input when opening
  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  // ✅ CLEAR ALL MESSAGES
  const clearMessages = () => {
    setMessages([
      {
        id: 1,
        role: 'assistant',
        content: getWelcomeMessage(),
        timestamp: new Date()
      }
    ]);
  };

  // ✅ SEND MESSAGE WITH USER DATA
  const sendMessage = async () => {
    if (!inputValue.trim() || isLoading) return;

    const userMessage = {
      id: Date.now(),
      role: 'user',
      content: inputValue.trim(),
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      // Build conversation history - exclude initial welcome
      const conversationHistory = messages
        .filter(msg => msg.id !== 1)
        .map(msg => ({
          role: msg.role === 'user' ? 'user' : 'assistant',
          content: msg.content
        }));

      // ✅ PREPARE USER DATA
      const userData = {
        age: formData?.age || null,
        sex: formData?.sex || null,
        chestPainType: formData?.chestPainType || null,
        exerciseAngina: formData?.exerciseAngina || null,
        oldpeak: formData?.oldpeak || null,
        stSlope: formData?.stSlope || null,
        riskLevel: prediction?.riskLevel || null,
        riskScore: prediction?.riskScore || null,
        prediction: prediction?.prediction || null
      };

      console.log('📤 Sending:', { message: userMessage.content, userData });

      const response = await fetch(`${API_URL}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMessage.content,
          conversationHistory,
          userData
        })
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();

      if (data.error) {
        throw new Error(data.error);
      }

      const assistantMessage = {
        id: Date.now() + 1,
        role: 'assistant',
        content: data.response || 'No response',
        isEmergency: data.isEmergency,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, assistantMessage]);

    } catch (error) {
      console.error('❌ Error:', error);

      let errorContent = 'Connection error. Make sure chatbot server is running on port 5002.';
      
      if (error.message.includes('HTTP')) {
        errorContent = `Server error: ${error.message}`;
      }

      const errorMessage = {
        id: Date.now() + 1,
        role: 'assistant',
        content: errorContent,
        isError: true,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const styles = {
    floatingButton: {
      position: 'fixed',
      bottom: '24px',
      right: '24px',
      width: '60px',
      height: '60px',
      borderRadius: '50%',
      background: 'linear-gradient(135deg, #0ea5e9 0%, #3b82f6 100%)',
      border: 'none',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: '0 8px 20px rgba(59, 130, 246, 0.4)',
      zIndex: 999,
      transition: 'all 0.3s ease',
    },
    chatContainer: {
      position: 'fixed',
      bottom: '100px',
      right: '24px',
      width: '420px',
      maxWidth: 'calc(100vw - 48px)',
      height: '600px',
      maxHeight: 'calc(100vh - 140px)',
      backgroundColor: '#fff',
      borderRadius: '16px',
      boxShadow: '0 20px 60px rgba(0, 0, 0, 0.15)',
      display: 'flex',
      flexDirection: 'column',
      zIndex: 1000,
      overflow: 'hidden',
    },
    header: {
      background: 'linear-gradient(135deg, #0ea5e9 0%, #3b82f6 100%)',
      color: 'white',
      padding: '20px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      borderRadius: '16px 16px 0 0',
    },
    headerTitle: {
      fontSize: '18px',
      fontWeight: 'bold',
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      margin: 0,
    },
    closeButton: {
      background: 'rgba(255, 255, 255, 0.2)',
      border: 'none',
      color: 'white',
      width: '32px',
      height: '32px',
      borderRadius: '50%',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      transition: 'background 0.2s',
    },
    messagesContainer: {
      flex: 1,
      overflowY: 'auto',
      padding: '20px',
      display: 'flex',
      flexDirection: 'column',
      gap: '16px',
      backgroundColor: '#f8fafc',
    },
    messageWrapper: {
      display: 'flex',
      flexDirection: 'column',
    },
    userMessageWrapper: {
      alignItems: 'flex-end',
    },
    assistantMessageWrapper: {
      alignItems: 'flex-start',
    },
    messageBubble: {
      maxWidth: '85%',
      padding: '12px 16px',
      borderRadius: '12px',
      fontSize: '14px',
      lineHeight: '1.5',
      whiteSpace: 'pre-wrap',
      wordWrap: 'break-word',
    },
    userBubble: {
      background: 'linear-gradient(135deg, #0ea5e9 0%, #3b82f6 100%)',
      color: 'white',
    },
    assistantBubble: {
      backgroundColor: '#e2e8f0',
      color: '#1e293b',
    },
    emergencyBubble: {
      backgroundColor: '#fee2e2',
      border: '2px solid #ef4444',
      color: '#991b1b',
    },
    errorBubble: {
      backgroundColor: '#fef3c7',
      border: '2px solid #f59e0b',
      color: '#92400e',
    },
    timestamp: {
      fontSize: '11px',
      color: '#94a3b8',
      marginTop: '4px',
    },
    inputContainer: {
      padding: '16px 20px',
      borderTop: '1px solid #e2e8f0',
      backgroundColor: '#fff',
      display: 'flex',
      gap: '12px',
    },
    input: {
      flex: 1,
      padding: '12px 16px',
      border: '2px solid #e2e8f0',
      borderRadius: '8px',
      fontSize: '14px',
      outline: 'none',
      backgroundColor: '#fff',
      color: '#1e293b',
      transition: 'border-color 0.2s',
    },
    sendButton: {
      background: 'linear-gradient(135deg, #0ea5e9 0%, #3b82f6 100%)',
      border: 'none',
      color: 'white',
      width: '48px',
      height: '48px',
      borderRadius: '8px',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      transition: 'all 0.2s',
    },
    loadingDots: {
      display: 'flex',
      gap: '6px',
      padding: '12px 16px',
      backgroundColor: '#e2e8f0',
      borderRadius: '12px',
      width: 'fit-content',
    },
    dot: {
      width: '8px',
      height: '8px',
      borderRadius: '50%',
      backgroundColor: '#64748b',
      animation: 'bounce 1.4s infinite',
    },
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: 'numeric', 
      minute: '2-digit' 
    });
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        style={styles.floatingButton}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'scale(1.1)';
          e.currentTarget.style.boxShadow = '0 10px 25px rgba(59, 130, 246, 0.5)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'scale(1)';
          e.currentTarget.style.boxShadow = '0 8px 20px rgba(59, 130, 246, 0.4)';
        }}
        title="Medical AI Assistant"
      >
        {isOpen ? (
          <X style={{ width: '28px', height: '28px' }} />
        ) : (
          <MessageCircle style={{ width: '28px', height: '28px' }} />
        )}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div style={styles.chatContainer}>
          {/* Header */}
          <div style={styles.header}>
            <h3 style={styles.headerTitle}>
              <MessageCircle style={{ width: '24px', height: '24px' }} />
              Medical AI Assistant
            </h3>
            <button
              onClick={() => setIsOpen(false)}
              style={styles.closeButton}
              onMouseEnter={(e) => 
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.3)'
              }
              onMouseLeave={(e) => 
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.2)'
              }
            >
              <X style={{ width: '20px', height: '20px' }} />
            </button>
          </div>

          {/* Messages */}
          <div style={styles.messagesContainer}>
            {messages.map((message) => (
              <div
                key={message.id}
                style={{
                  ...styles.messageWrapper,
                  ...(message.role === 'user' 
                    ? styles.userMessageWrapper 
                    : styles.assistantMessageWrapper
                  )
                }}
              >
                <div
                  style={{
                    ...styles.messageBubble,
                    ...(message.role === 'user' 
                      ? styles.userBubble 
                      : message.isError
                        ? styles.errorBubble
                        : message.isEmergency 
                        ? styles.emergencyBubble 
                        : styles.assistantBubble
                    )
                  }}
                >
                  {(message.isEmergency || message.isError) && (
                    <AlertCircle 
                      style={{ 
                        width: '18px', 
                        height: '18px', 
                        display: 'inline', 
                        marginRight: '6px',
                        verticalAlign: 'middle'
                      }} 
                    />
                  )}
                  {message.content}
                </div>
                <span style={styles.timestamp}>
                  {formatTime(message.timestamp)}
                </span>
              </div>
            ))}

            {isLoading && (
              <div style={styles.messageWrapper}>
                <div style={styles.loadingDots}>
                  <div style={{ ...styles.dot, animationDelay: '0s' }} />
                  <div style={{ ...styles.dot, animationDelay: '0.2s' }} />
                  <div style={{ ...styles.dot, animationDelay: '0.4s' }} />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div style={styles.inputContainer}>
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask me..."
              style={styles.input}
              onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
              onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
              disabled={isLoading}
            />
            <button
              onClick={sendMessage}
              disabled={isLoading || !inputValue.trim()}
              style={{
                ...styles.sendButton,
                opacity: (isLoading || !inputValue.trim()) ? 0.5 : 1,
                cursor: (isLoading || !inputValue.trim()) ? 'not-allowed' : 'pointer'
              }}
              onMouseEnter={(e) => {
                if (!isLoading && inputValue.trim()) {
                  e.currentTarget.style.transform = 'scale(1.05)';
                }
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
              }}
            >
              <Send style={{ width: '20px', height: '20px' }} />
            </button>
          </div>
        </div>
      )}

      <style>{`
        @keyframes bounce {
          0%, 80%, 100% {
            transform: scale(0);
            opacity: 0.5;
          }
          40% {
            transform: scale(1);
            opacity: 1;
          }
        }
      `}</style>
    </>
  );
}
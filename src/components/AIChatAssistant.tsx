import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { 
  MessageSquare, 
  X, 
  Send, 
  Sparkles, 
  Trash2
} from 'lucide-react';

export const AIChatAssistant: React.FC = () => {
  const { chatHistory, sendChatMessage, clearChat } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [chatHistory, isOpen]);

  const handleSend = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputText.trim()) return;

    sendChatMessage(inputText);
    setInputText('');
    setIsTyping(true);
    
    // Typing simulator duration
    setTimeout(() => {
      setIsTyping(false);
    }, 1100);
  };

  const handlePromptShortcut = (prompt: string) => {
    sendChatMessage(prompt);
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
    }, 1100);
  };

  const promptShortcuts = [
    "How can I improve my resume?",
    "Should I apply for this role?",
    "What should I learn next?",
    "Rewrite my resume."
  ];

  return (
    <div style={{ position: 'fixed', bottom: '24px', right: '24px', zIndex: 1000, fontFamily: 'var(--font-body)' }}>
      {/* Floating Toggle Button */}
      {!isOpen && (
        <button 
          onClick={() => setIsOpen(true)}
          style={{
            width: '56px',
            height: '56px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, var(--primary-color) 0%, var(--primary-dark) 100%)',
            border: 'none',
            color: '#ffffff',
            cursor: 'pointer',
            boxShadow: '0 8px 32px 0 rgba(99, 102, 241, 0.4)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'transform 0.2s ease',
            position: 'relative'
          }}
          onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.08)'}
          onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
        >
          <MessageSquare size={24} />
          {/* Active notification indicator */}
          <span style={{
            position: 'absolute',
            top: '0',
            right: '2px',
            width: '12px',
            height: '12px',
            background: 'var(--secondary-color)',
            borderRadius: '50%',
            border: '2px solid var(--bg-primary)'
          }}></span>
        </button>
      )}

      {/* Expanded Chat Box */}
      {isOpen && (
        <div className="glass-panel" style={{
          width: '380px',
          height: '520px',
          background: 'var(--bg-card)',
          borderRadius: 'var(--radius-lg)',
          boxShadow: 'var(--shadow-lg), var(--shadow-glass)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          animation: 'fadeIn 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
        }}>
          {/* Chat Header */}
          <div style={{
            background: 'var(--bg-secondary)',
            padding: '16px 20px',
            borderBottom: '1px solid var(--border-color)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{
                background: 'var(--primary-glow)',
                color: 'var(--primary-color)',
                width: '28px',
                height: '28px',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Sparkles size={16} />
              </div>
              <div>
                <strong style={{ fontSize: '0.9rem', display: 'block' }}>Gemini AI Assistant</strong>
                <span style={{ fontSize: '0.7rem', color: 'var(--success)' }}>Connected & Listening</span>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <button 
                onClick={clearChat}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: 'var(--text-muted)',
                  cursor: 'pointer',
                  padding: '4px'
                }}
                title="Clear chat"
                onMouseEnter={(e) => e.currentTarget.style.color = 'var(--text-primary)'}
                onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-muted)'}
              >
                <Trash2 size={14} />
              </button>
              <button 
                onClick={() => setIsOpen(false)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: 'var(--text-muted)',
                  cursor: 'pointer',
                  padding: '4px'
                }}
                onMouseEnter={(e) => e.currentTarget.style.color = 'var(--text-primary)'}
                onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-muted)'}
              >
                <X size={16} />
              </button>
            </div>
          </div>

          {/* Messages Body */}
          <div style={{
            flex: 1,
            padding: '20px',
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px'
          }}>
            {chatHistory.map((msg, idx) => {
              const isGemini = msg.sender === 'gemini';
              return (
                <div 
                  key={idx} 
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: isGemini ? 'flex-start' : 'flex-end',
                    maxWidth: '85%',
                    alignSelf: isGemini ? 'flex-start' : 'flex-end'
                  }}
                >
                  <div style={{
                    background: isGemini ? 'var(--bg-secondary)' : 'var(--primary-color)',
                    color: isGemini ? 'var(--text-primary)' : '#ffffff',
                    padding: '10px 14px',
                    borderRadius: 'var(--radius-md)',
                    borderTopLeftRadius: isGemini ? '0' : 'var(--radius-md)',
                    borderTopRightRadius: isGemini ? 'var(--radius-md)' : '0',
                    fontSize: '0.85rem',
                    lineHeight: 1.45,
                    border: isGemini ? '1px solid var(--border-color)' : 'none'
                  }}>
                    {msg.text}
                  </div>
                  <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', marginTop: '4px', padding: '0 4px' }}>
                    {msg.timestamp}
                  </span>
                </div>
              );
            })}

            {isTyping && (
              <div style={{ display: 'flex', gap: '4px', padding: '8px', alignSelf: 'flex-start' }}>
                <div className="dot" style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--text-muted)', animation: 'pulse 1s infinite alternate' }}></div>
                <div className="dot" style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--text-muted)', animation: 'pulse 1s infinite alternate 0.2s' }}></div>
                <div className="dot" style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--text-muted)', animation: 'pulse 1s infinite alternate 0.4s' }}></div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompts Shortcuts (only if text is empty) */}
          {!inputText && !isTyping && (
            <div style={{
              padding: '10px 20px',
              display: 'flex',
              gap: '6px',
              overflowX: 'auto',
              borderTop: '1px solid var(--border-color)',
              background: 'rgba(9, 10, 15, 0.2)',
              scrollbarWidth: 'none'
            }}>
              {promptShortcuts.map((sh, idx) => (
                <button
                  key={idx}
                  onClick={() => handlePromptShortcut(sh)}
                  style={{
                    background: 'var(--bg-secondary)',
                    border: '1px solid var(--border-color)',
                    color: 'var(--text-secondary)',
                    borderRadius: '12px',
                    padding: '4px 10px',
                    fontSize: '0.7rem',
                    cursor: 'pointer',
                    whiteSpace: 'nowrap'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'var(--primary-color)';
                    e.currentTarget.style.color = 'var(--primary-color)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'var(--border-color)';
                    e.currentTarget.style.color = 'var(--text-secondary)';
                  }}
                >
                  {sh}
                </button>
              ))}
            </div>
          )}

          {/* Chat Footer Input Form */}
          <form onSubmit={handleSend} style={{
            padding: '12px 20px',
            borderTop: '1px solid var(--border-color)',
            background: 'var(--bg-secondary)',
            display: 'flex',
            gap: '8px',
            alignItems: 'center'
          }}>
            <input 
              type="text" 
              placeholder="Ask anything about your career target..." 
              className="form-input"
              style={{ padding: '8px 12px', borderRadius: '18px' }}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
            />
            <button 
              type="submit" 
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                background: 'var(--primary-color)',
                border: 'none',
                color: '#ffffff',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}
              disabled={!inputText.trim()}
            >
              <Send size={14} />
            </button>
          </form>
        </div>
      )}
      
      {/* Mini keyframe definitions for typing dots */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes pulse {
          0% { transform: translateY(0); opacity: 0.3; }
          100% { transform: translateY(-4px); opacity: 1; }
        }
      `}} />
    </div>
  );
};

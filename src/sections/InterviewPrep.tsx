import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  MessageSquare, 
  ChevronRight, 
  Award, 
  AlertCircle, 
  RotateCw, 
  Send
} from 'lucide-react';

export const InterviewPrep: React.FC = () => {
  const { analysisResult, setView } = useApp();
  const [activeCategory, setActiveCategory] = useState<string>('Technical');
  const [selectedQuestionId, setSelectedQuestionId] = useState<string | null>(null);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  
  // User practice response state
  const [userResponse, setUserResponse] = useState<string>('');
  const [evaluationResult, setEvaluationResult] = useState<{
    score: number;
    feedback: string;
    missingKeywords: string[];
  } | null>(null);
  const [isEvaluating, setIsEvaluating] = useState<boolean>(false);

  if (!analysisResult) {
    return (
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        height: '60vh',
        gap: '16px'
      }}>
        <AlertCircle size={48} className="text-warning" />
        <h3>No Coach Active</h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Please upload a resume on the dashboard to generate interview preparation coaches.</p>
        <button className="btn btn-primary" onClick={() => setView('dashboard')}>Go to Dashboard</button>
      </div>
    );
  }

  const { interview, job } = analysisResult;

  // Filter questions based on active category
  const filteredQuestions = interview.filter(q => q.category === activeCategory);
  
  // Categories mapping
  const categories = [
    { key: 'Technical', label: 'Technical Core' },
    { key: 'Coding', label: 'Coding / Algorithmic' },
    { key: 'Behavioral', label: 'Behavioral (STAR)' },
    { key: 'Resume-Based', label: 'Resume Deep Dive' }
  ];

  const handleSelectQuestion = (id: string) => {
    setSelectedQuestionId(id);
    setIsFlipped(false);
    setUserResponse('');
    setEvaluationResult(null);
  };

  const activeQuestion = interview.find(q => q.id === selectedQuestionId) || filteredQuestions[0];

  const handleEvaluateResponse = () => {
    if (!userResponse.trim()) return;

    setIsEvaluating(true);
    setTimeout(() => {
      const lowerResp = userResponse.toLowerCase();
      
      // Look for overlaps with suggested talking points
      const points = activeQuestion?.suggestedPoints || [];
      const matchedPoints = points.filter(pt => {
        const words = pt.toLowerCase().split(/\s+/).slice(0, 4); // check first few keywords
        return words.some(w => w.length > 3 && lowerResp.includes(w));
      });

      const keywordCoverage = points.length ? matchedPoints.length / points.length : 0.5;
      const score = Math.round(50 + (keywordCoverage * 40) + (userResponse.length > 100 ? 10 : 0));
      
      let feedback = "Good effort! Your response has structure, but it lacks some critical technical keywords. Try to explicitly discuss: " + 
        points.filter(p => !matchedPoints.includes(p)).join(", ") + ".";
      
      if (score >= 80) {
        feedback = "Excellent response! You hit all core key talking points and demonstrated strong context and structural flow. Keep practicing this active delivery.";
      } else if (score >= 65) {
        feedback = "Solid answer. You successfully communicated the fundamentals. Try adding a specific metric or active outcome using the STAR format (Situation, Task, Action, Result).";
      }

      setEvaluationResult({
        score: Math.min(score, 100),
        feedback,
        missingKeywords: points.filter(p => !matchedPoints.includes(p))
      });
      setIsEvaluating(false);
    }, 1200);
  };

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      {/* Title Header */}
      <div>
        <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '4px' }}>AI Interview Coach</h2>
        <p style={{ color: 'var(--text-secondary)' }}>Practice customized interview questions prepared by Gemini for your {job.title} applications.</p>
      </div>

      {/* Main Two Column layout */}
      <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: '24px', alignItems: 'flex-start' }}>
        {/* Left Column: Sidebar Category + Question Selection list */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Categories Tab Selector */}
          <div className="glass-panel" style={{ padding: '16px', background: 'var(--bg-card)', display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '4px', textTransform: 'uppercase', paddingLeft: '8px' }}>Categories</span>
            {categories.map((cat) => (
              <button 
                key={cat.key} 
                className="btn"
                onClick={() => {
                  setActiveCategory(cat.key);
                  // Auto-select first question in new category
                  const firstQ = interview.find(q => q.category === cat.key);
                  if (firstQ) handleSelectQuestion(firstQ.id);
                }}
                style={{
                  justifyContent: 'flex-start',
                  background: activeCategory === cat.key ? 'var(--primary-glow)' : 'transparent',
                  color: activeCategory === cat.key ? 'var(--primary-color)' : 'var(--text-secondary)',
                  border: 'none',
                  fontWeight: activeCategory === cat.key ? 700 : 500
                }}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Question List in Category */}
          <div className="glass-panel" style={{ padding: '16px', background: 'var(--bg-card)', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '4px', textTransform: 'uppercase', paddingLeft: '8px' }}>Practice Questions</span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', maxHeight: '300px', overflowY: 'auto' }}>
              {filteredQuestions.map((q, idx) => (
                <button 
                  key={q.id}
                  onClick={() => handleSelectQuestion(q.id)}
                  style={{
                    padding: '10px 12px',
                    textAlign: 'left',
                    borderRadius: 'var(--radius-sm)',
                    background: activeQuestion?.id === q.id ? 'var(--bg-secondary)' : 'transparent',
                    border: activeQuestion?.id === q.id ? '1px solid var(--border-color-hover)' : '1px solid transparent',
                    color: 'var(--text-primary)',
                    fontSize: '0.8rem',
                    cursor: 'pointer',
                    outline: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '8px'
                  }}
                >
                  <span style={{ 
                    whiteSpace: 'nowrap', 
                    overflow: 'hidden', 
                    textOverflow: 'ellipsis',
                    fontWeight: activeQuestion?.id === q.id ? 600 : 400
                  }}>
                    {idx + 1}. {q.question}
                  </span>
                  <ChevronRight size={14} style={{ flexShrink: 0, color: 'var(--text-muted)' }} />
                </button>
              ))}
              {filteredQuestions.length === 0 && (
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', paddingLeft: '8px' }}>No questions generated.</span>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Practice Workspace */}
        {activeQuestion ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {/* Flashcard Component */}
            <div className="glass-panel" style={{ 
              padding: '32px', 
              background: 'var(--bg-card)',
              position: 'relative',
              overflow: 'hidden',
              minHeight: '200px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              borderLeft: '4px solid var(--primary-color)'
            }}>
              {!isFlipped ? (
                // Front Side
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', animation: 'fadeIn 0.3s ease' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span className="badge badge-primary">{activeQuestion.category} Coach</span>
                    <button className="btn btn-secondary" style={{ padding: '6px 12px', fontSize: '0.75rem' }} onClick={() => setIsFlipped(true)}>
                      Reveal Strategy <RotateCw size={12} />
                    </button>
                  </div>
                  <h3 style={{ fontSize: '1.3rem', fontWeight: 600, lineHeight: 1.4 }}>
                    "{activeQuestion.question}"
                  </h3>
                </div>
              ) : (
                // Back Side (Strategy)
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', animation: 'fadeIn 0.3s ease' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span className="badge badge-success">Recommended Talking Points</span>
                    <button className="btn btn-secondary" style={{ padding: '6px 12px', fontSize: '0.75rem' }} onClick={() => setIsFlipped(false)}>
                      View Question <RotateCw size={12} />
                    </button>
                  </div>
                  <div>
                    <strong style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Strategy Tip:</strong>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-primary)', marginTop: '4px', lineHeight: 1.5 }}>
                      {activeQuestion.strategy}
                    </p>
                  </div>
                  <div>
                    <strong style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Keywords to cover:</strong>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '6px' }}>
                      {activeQuestion.suggestedPoints.map((pt, i) => (
                        <span key={i} className="badge badge-secondary" style={{ fontSize: '0.7rem' }}>{pt}</span>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Answer practice workspace */}
            <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px', background: 'var(--bg-card)' }}>
              <h4 style={{ fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <MessageSquare size={18} className="text-indigo-400" /> Practice Your Response
              </h4>
              
              <textarea 
                placeholder="Type your response here... (Try to cover the suggested points above to increase your compatibility score)"
                className="form-input"
                style={{ height: '120px', resize: 'none' }}
                value={userResponse}
                onChange={(e) => setUserResponse(e.target.value)}
              />

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
                <button 
                  className="btn btn-primary"
                  onClick={handleEvaluateResponse}
                  disabled={isEvaluating || !userResponse.trim()}
                >
                  {isEvaluating ? 'Evaluating...' : 'Submit Response'} <Send size={14} />
                </button>
              </div>

              {/* Evaluation Report */}
              {evaluationResult && (
                <div style={{
                  marginTop: '16px',
                  background: 'var(--bg-secondary)',
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--radius-md)',
                  padding: '20px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px',
                  animation: 'fadeIn 0.3s ease'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h5 style={{ fontSize: '0.95rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <Award size={16} className="text-indigo-400" /> Response Audit
                    </h5>
                    <span style={{ 
                      fontSize: '1.15rem', 
                      fontWeight: 800, 
                      color: evaluationResult.score >= 80 ? 'var(--success)' : evaluationResult.score >= 60 ? 'var(--warning)' : 'var(--danger)'
                    }}>
                      Score: {evaluationResult.score}%
                    </span>
                  </div>

                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    {evaluationResult.feedback}
                  </p>

                  {evaluationResult.missingKeywords.length > 0 && (
                    <div>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>Untouched suggestions:</span>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                        {evaluationResult.missingKeywords.map((kw, i) => (
                          <span key={i} className="badge badge-danger" style={{ fontSize: '0.65rem' }}>{kw}</span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="glass-panel" style={{ padding: '32px', textAlign: 'center', color: 'var(--text-muted)' }}>
            Select a question from the list to start your coaching practice.
          </div>
        )}
      </div>
    </div>
  );
};

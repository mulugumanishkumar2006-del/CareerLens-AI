import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  BookOpen, 
  CheckCircle, 
  Clock, 
  ExternalLink, 
  AlertCircle
} from 'lucide-react';

export const Roadmap: React.FC = () => {
  const { analysisResult, learningProgress, toggleLearningWeek, setView } = useApp();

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
        <h3>No Learning Roadmap Active</h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Please upload a resume on the dashboard to build a personalized roadmap.</p>
        <button className="btn btn-primary" onClick={() => setView('dashboard')}>Go to Dashboard</button>
      </div>
    );
  }

  const { roadmap, job } = analysisResult;

  // Calculate percentage of completion
  const completedWeeks = Object.values(learningProgress).filter(Boolean).length;
  const progressPercent = Math.round((completedWeeks / roadmap.length) * 100);

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '32px', maxWidth: '850px', width: '100%', margin: '0 auto' }}>
      {/* Header Banner */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        background: 'var(--bg-secondary)',
        border: '1px solid var(--border-color)',
        borderRadius: 'var(--radius-lg)',
        padding: '24px 32px',
        flexWrap: 'wrap',
        gap: '20px'
      }}>
        <div>
          <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '4px' }}>AI Learning Roadmap</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Tailored curriculum to bridge your skill gaps for the {job.title} role.</p>
        </div>
        
        {/* Visual progress wheel or status bar */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ textAlign: 'right' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Roadmap Progress</span>
            <div style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--success)' }}>{progressPercent}% Complete</div>
          </div>
          <div style={{
            position: 'relative',
            width: '50px',
            height: '50px',
            borderRadius: '50%',
            background: `conic-gradient(var(--success) ${progressPercent}%, var(--bg-tertiary) ${progressPercent}%)`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: 'var(--shadow-sm)'
          }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              background: 'var(--bg-secondary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '0.8rem',
              fontWeight: 'bold'
            }}>
              {completedWeeks}/6
            </div>
          </div>
        </div>
      </div>

      {/* Week by Week Vertical Timeline */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', position: 'relative' }}>
        {/* Draw vertical connector line */}
        <div style={{
          position: 'absolute',
          left: '27px',
          top: '20px',
          bottom: '20px',
          width: '2px',
          background: 'var(--border-color)',
          zIndex: 0
        }}></div>

        {roadmap.map((step, idx) => {
          const isCompleted = !!learningProgress[step.week];
          
          return (
            <div key={idx} className="glass-panel" style={{
              display: 'grid',
              gridTemplateColumns: '56px 1fr',
              gap: '20px',
              padding: '24px',
              zIndex: 10,
              background: isCompleted ? 'rgba(16, 185, 129, 0.03)' : 'var(--bg-card)',
              borderColor: isCompleted ? 'rgba(16, 185, 129, 0.2)' : 'var(--border-color)',
              boxShadow: isCompleted ? '0 8px 32px 0 rgba(16, 185, 129, 0.02)' : 'var(--shadow-glass)',
              transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
            }}>
              {/* Checkbox Trigger Circle */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div 
                  onClick={() => toggleLearningWeek(step.week)}
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    background: isCompleted ? 'var(--success)' : 'var(--bg-secondary)',
                    border: isCompleted ? '2px solid var(--success)' : '2px solid var(--border-color)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    color: isCompleted ? '#ffffff' : 'var(--text-muted)',
                    transition: 'all 0.2s ease',
                    boxShadow: isCompleted ? '0 0 10px rgba(16, 185, 129, 0.4)' : 'none'
                  }}
                  title={isCompleted ? "Mark Incomplete" : "Mark Week Completed"}
                >
                  {isCompleted ? <CheckCircle size={18} /> : <BookOpen size={16} />}
                </div>
                <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', marginTop: '8px', fontWeight: 700 }}>
                  W{step.week}
                </span>
              </div>

              {/* Course Detail Area */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '10px' }}>
                  <div>
                    <h3 style={{ 
                      fontSize: '1.2rem', 
                      fontWeight: 700, 
                      textDecoration: isCompleted ? 'line-through' : 'none',
                      color: isCompleted ? 'var(--text-muted)' : 'var(--text-primary)'
                    }}>
                      Week {step.week}: {step.topic}
                    </h3>
                  </div>

                  <div style={{ display: 'flex', gap: '8px' }}>
                    <span className={`badge ${step.learningPriority === 'High' ? 'badge-danger' : step.learningPriority === 'Medium' ? 'badge-warning' : 'badge-primary'}`}>
                      {step.learningPriority} Priority
                    </span>
                    <span className="badge badge-secondary" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                      <Clock size={12} /> {step.estimatedHours}h
                    </span>
                    <span className="badge badge-primary">
                      {step.difficulty}
                    </span>
                  </div>
                </div>

                <p style={{ 
                  fontSize: '0.85rem', 
                  color: isCompleted ? 'var(--text-muted)' : 'var(--text-secondary)',
                  lineHeight: 1.5 
                }}>
                  <strong>Why it matters:</strong> {step.whyItMatters}
                </p>

                <div style={{
                  background: 'var(--bg-secondary)',
                  borderRadius: 'var(--radius-md)',
                  padding: '12px 16px',
                  fontSize: '0.8rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                  border: '1px solid var(--border-color)'
                }}>
                  <div>
                    <strong style={{ color: 'var(--text-primary)' }}>Career Impact:</strong> {step.careerImpact}
                  </div>
                  
                  {/* Curated mock resources */}
                  <div style={{ 
                    borderTop: '1px solid var(--border-color)', 
                    paddingTop: '8px', 
                    marginTop: '4px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '10px'
                  }}>
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>Curated learning link:</span>
                    <a 
                      href="#" 
                      onClick={(e) => e.preventDefault()} 
                      style={{ 
                        color: 'var(--primary-color)', 
                        textDecoration: 'none', 
                        display: 'inline-flex', 
                        alignItems: 'center', 
                        gap: '4px',
                        fontWeight: 600
                      }}
                    >
                      Official Documentation Guide <ExternalLink size={12} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  User, 
  Award, 
  Target, 
  FileText, 
  MapPin, 
  Briefcase, 
  TrendingUp,
  Shield
} from 'lucide-react';

export const Profile: React.FC = () => {
  const { 
    user, 
    resumeFile, 
    profileCompletion, 
    analysisResult,
    learningProgress
  } = useApp();

  const [targetRole, setTargetRole] = useState(analysisResult?.job.title || 'Frontend Software Engineer');
  const [targetSalary, setTargetSalary] = useState('$110,000');
  const [prefLocation, setPrefLocation] = useState('Remote / SF');

  // Badge list definitions
  const completedWeeks = Object.values(learningProgress).filter(Boolean).length;
  
  const badges = [
    { id: 'b1', name: 'Profile Init', desc: 'Signed up on CareerLens platform.', unlocked: !!user, icon: <User size={20} /> },
    { id: 'b2', name: 'Resume Loaded', desc: 'Uploaded your first credentials file.', unlocked: !!resumeFile, icon: <FileText size={20} /> },
    { id: 'b3', name: 'Target Aligned', desc: 'Mapped target job requirements.', unlocked: !!analysisResult, icon: <Target size={20} /> },
    { id: 'b4', name: 'Roadmap Scholar', desc: 'Completed at least 1 learning week.', unlocked: completedWeeks > 0, icon: <TrendingUp size={20} /> },
    { id: 'b5', name: 'Match Expert', desc: 'Achieved matching score over 75%.', unlocked: (analysisResult?.match.overallMatch || 0) >= 75, icon: <Award size={20} /> },
    { id: 'b6', name: 'Elite Candidate', desc: 'Unlock all prior milestones.', unlocked: !!user && !!resumeFile && !!analysisResult && completedWeeks > 0, icon: <Shield size={20} /> }
  ];

  // Circle radial stroke values
  const radius = 55;
  const circ = 2 * Math.PI * radius;
  const strokeOffset = circ - (profileCompletion / 100) * circ;

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '32px', maxWidth: '850px', width: '100%', margin: '0 auto' }}>
      {/* Upper profile banner */}
      <div className="glass-panel" style={{
        padding: '32px',
        background: 'var(--bg-card)',
        display: 'grid',
        gridTemplateColumns: '1.2fr 1fr',
        gap: '32px',
        alignItems: 'center'
      }}>
        {/* Left Info */}
        <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
          <div style={{
            width: '64px',
            height: '64px',
            borderRadius: '50%',
            background: 'var(--primary-glow)',
            border: '2px solid var(--primary-color)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--primary-color)'
          }}>
            <User size={32} />
          </div>
          <div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 700 }}>{user?.name || "Career Explorer"}</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>{user?.email || "candidate@careerlens.ai"}</p>
            <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
              <span className="badge badge-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                <MapPin size={10} /> {prefLocation}
              </span>
              <span className="badge badge-secondary" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                <Briefcase size={10} /> {targetRole}
              </span>
            </div>
          </div>
        </div>

        {/* Radial completion progress */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px', justifyContent: 'flex-end', borderLeft: '1px solid var(--border-color)', paddingLeft: '32px' }}>
          <div style={{ textAlign: 'right' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Profile Completion</span>
            <h4 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--primary-color)' }}>{profileCompletion}% Complete</h4>
          </div>
          
          <div style={{ position: 'relative', width: '130px', height: '130px', display: 'flex', alignItems: 'center', justifySelf: 'center' }}>
            <svg width="130" height="130" style={{ transform: 'rotate(-90deg)' }}>
              <circle cx="65" cy="65" r={radius} fill="none" stroke="var(--bg-secondary)" strokeWidth="8" />
              <circle 
                cx="65" 
                cy="65" 
                r={radius} 
                fill="none" 
                stroke="var(--primary-color)" 
                strokeWidth="8" 
                strokeDasharray={circ}
                strokeDashoffset={strokeOffset}
                strokeLinecap="round"
                style={{ transition: 'stroke-dashoffset 0.8s ease' }}
              />
            </svg>
            <div style={{
              position: 'absolute',
              top: 0, left: 0, right: 0, bottom: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1rem',
              fontWeight: 800
            }}>
              {profileCompletion}%
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid: Goals Settings + Achievements Badges */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: '24px' }}>
        {/* Goals form */}
        <div className="glass-panel" style={{ padding: '24px', background: 'var(--bg-card)', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Target size={18} className="text-indigo-400" /> Professional Settings
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Target Career Role</label>
              <input 
                type="text" 
                className="form-input" 
                value={targetRole} 
                onChange={(e) => setTargetRole(e.target.value)} 
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Preferred Annual Salary</label>
              <input 
                type="text" 
                className="form-input" 
                value={targetSalary} 
                onChange={(e) => setTargetSalary(e.target.value)} 
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Target Location Preference</label>
              <input 
                type="text" 
                className="form-input" 
                value={prefLocation} 
                onChange={(e) => setPrefLocation(e.target.value)} 
              />
            </div>
            
            <button className="btn btn-primary" style={{ marginTop: '8px' }}>
              Save Goal Settings
            </button>
          </div>
        </div>

        {/* Gamified achievements list */}
        <div className="glass-panel" style={{ padding: '24px', background: 'var(--bg-card)' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Award size={18} className="text-indigo-400" /> Career Badges ({badges.filter(b => b.unlocked).length}/6)
          </h3>

          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '12px'
          }}>
            {badges.map((badge) => (
              <div 
                key={badge.id}
                style={{
                  background: 'var(--bg-secondary)',
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--radius-md)',
                  padding: '12px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px',
                  opacity: badge.unlocked ? 1 : 0.45,
                  transition: 'opacity 0.2s ease',
                  position: 'relative'
                }}
                title={badge.unlocked ? "Badge Unlocked!" : "Milestone Locked"}
              >
                <div style={{
                  background: badge.unlocked ? 'var(--primary-glow)' : 'var(--bg-primary)',
                  color: badge.unlocked ? 'var(--primary-color)' : 'var(--text-muted)',
                  width: '32px',
                  height: '32px',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '4px'
                }}>
                  {badge.icon}
                </div>
                <strong style={{ fontSize: '0.8rem', color: 'var(--text-primary)' }}>{badge.name}</strong>
                <span style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', lineHeight: 1.3 }}>{badge.desc}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Uploaded Resumes History Table */}
      <div className="glass-panel" style={{ padding: '24px', background: 'var(--bg-card)' }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <FileText size={18} className="text-indigo-400" /> Credentials History
        </h3>

        {resumeFile ? (
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-color)', color: 'var(--text-muted)' }}>
                <th style={{ padding: '12px 8px' }}>File Name</th>
                <th style={{ padding: '12px 8px' }}>Target Application</th>
                <th style={{ padding: '12px 8px' }}>Score</th>
                <th style={{ padding: '12px 8px' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                <td style={{ padding: '12px 8px', fontWeight: 600 }}>{resumeFile}</td>
                <td style={{ padding: '12px 8px' }}>{targetRole}</td>
                <td style={{ padding: '12px 8px', color: 'var(--success)' }}>{analysisResult?.match.overallMatch}% Match</td>
                <td style={{ padding: '12px 8px' }}>
                  <span className="badge badge-success">Active</span>
                </td>
              </tr>
            </tbody>
          </table>
        ) : (
          <div style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.8rem', padding: '24px' }}>
            No uploads history parsed yet.
          </div>
        )}
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Sparkles, 
  CheckCircle, 
  XCircle, 
  Grid,
  TrendingUp,
  AlertCircle
} from 'lucide-react';

export const MatchEngine: React.FC = () => {
  const { analysisResult, setView } = useApp();
  const [hoveredAxis, setHoveredAxis] = useState<string | null>(null);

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
        <h3>No Target Match Loaded</h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Please upload a resume or run the demo on the main dashboard.</p>
        <button className="btn btn-primary" onClick={() => setView('dashboard')}>Go to Dashboard</button>
      </div>
    );
  }

  const { job, match } = analysisResult;

  // Radar Chart dimensions and calculations
  const size = 320;
  const center = size / 2;
  const maxVal = 100;
  const radius = 110;

  const axes = [
    { name: "Technical", val: match.technicalMatch, label: "Technical Match" },
    { name: "Soft Skills", val: match.softSkillMatch, label: "Soft Skill Match" },
    { name: "Experience", val: match.experienceMatch, label: "Experience Match" },
    { name: "Education", val: match.educationMatch, label: "Education Match" },
    { name: "Keywords", val: match.keywordMatch, label: "Keyword Match" }
  ];

  // Helper to convert polar coordinates to Cartesian
  const getCoordinates = (index: number, value: number) => {
    const angle = (Math.PI * 2 / axes.length) * index - Math.PI / 2;
    const x = center + radius * (value / maxVal) * Math.cos(angle);
    const y = center + radius * (value / maxVal) * Math.sin(angle);
    return { x, y };
  };

  // Generate target ring points (100%)
  const targetPoints = axes.map((_, i) => getCoordinates(i, 100));
  const targetPath = targetPoints.map(p => `${p.x},${p.y}`).join(' ');

  // Generate candidate score points
  const candidatePoints = axes.map((axis, i) => getCoordinates(i, axis.val));
  const candidatePath = candidatePoints.map(p => `${p.x},${p.y}`).join(' ');

  // Heatmap keyword scale calculations
  const heatmapKeywords = [
    { word: job.title, weight: 100 },
    { word: "TypeScript", weight: 90 },
    { word: "React Layouts", weight: 85 },
    { word: "Optimization", weight: 75 },
    { word: "Git Pipelines", weight: 70 },
    { word: "Docker Containers", weight: 65 },
    { word: "Collaboration", weight: 60 },
    { word: "Web Vitals", weight: 55 },
    { word: "REST APIs", weight: 50 },
    { word: "Unit Testing", weight: 45 }
  ];

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      {/* Title Header */}
      <div>
        <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '4px' }}>AI Match Engine</h2>
        <p style={{ color: 'var(--text-secondary)' }}>Comparing resume profile metrics with target criteria for {job.title} at {job.company}.</p>
      </div>

      {/* Main Grid: Radar Chart + Match Progress Bars */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '24px', alignItems: 'stretch' }}>
        {/* Radar Chart Visualizer */}
        <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', alignItems: 'center', background: 'var(--bg-card)' }}>
          <h3 style={{ fontSize: '1.05rem', fontWeight: 600, width: '100%', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <TrendingUp size={16} className="text-indigo-400" /> Skill Alignment Radar
          </h3>
          
          <div style={{ position: 'relative', width: `${size}px`, height: `${size}px` }}>
            <svg width={size} height={size}>
              {/* Background rings */}
              {[20, 40, 60, 80, 100].map((ring, idx) => {
                const ringPoints = axes.map((_, i) => getCoordinates(i, ring));
                const ringPath = ringPoints.map(p => `${p.x},${p.y}`).join(' ');
                return (
                  <polygon
                    key={idx}
                    points={ringPath}
                    fill="none"
                    stroke="var(--border-color)"
                    strokeWidth="1"
                    strokeDasharray={idx < 4 ? "4 4" : "none"}
                  />
                );
              })}

              {/* Axis grid lines */}
              {axes.map((_, i) => {
                const lineEnd = getCoordinates(i, 100);
                return (
                  <line
                    key={i}
                    x1={center}
                    y1={center}
                    x2={lineEnd.x}
                    y2={lineEnd.y}
                    stroke="var(--border-color)"
                    strokeWidth="1"
                  />
                );
              })}

              {/* Target Outline (100%) */}
              <polygon
                points={targetPath}
                fill="none"
                stroke="var(--border-color-hover)"
                strokeWidth="1.5"
                opacity="0.5"
              />

              {/* Candidate Polygon */}
              <polygon
                points={candidatePath}
                fill="var(--primary-glow)"
                stroke="var(--primary-color)"
                strokeWidth="2.5"
                style={{ transition: 'all 0.5s ease-in-out' }}
              />

              {/* Data points & labels */}
              {axes.map((axis, i) => {
                const point = getCoordinates(i, axis.val);
                const labelPos = getCoordinates(i, 118);
                const isHovered = hoveredAxis === axis.name;

                return (
                  <g key={i} 
                     onMouseEnter={() => setHoveredAxis(axis.name)}
                     onMouseLeave={() => setHoveredAxis(null)}
                     style={{ cursor: 'pointer' }}
                  >
                    <circle
                      cx={point.x}
                      cy={point.y}
                      r={isHovered ? 6 : 4.5}
                      fill="var(--primary-light)"
                      stroke="var(--bg-primary)"
                      strokeWidth="2"
                      style={{ transition: 'r 0.15s ease' }}
                    />
                    <text
                      x={labelPos.x}
                      y={labelPos.y}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      style={{
                        fontSize: isHovered ? '0.75rem' : '0.65rem',
                        fontWeight: isHovered ? 700 : 500,
                        fill: isHovered ? 'var(--primary-color)' : 'var(--text-secondary)',
                        fontFamily: 'var(--font-body)',
                        transition: 'all 0.15s ease'
                      }}
                    >
                      {axis.name} ({axis.val}%)
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
          <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textAlign: 'center', marginTop: '12px' }}>
            Hover vertices to inspect score distribution categories.
          </div>
        </div>

        {/* Progress Category details */}
        <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px', background: 'var(--bg-card)' }}>
          <h3 style={{ fontSize: '1.05rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Sparkles size={16} className="text-indigo-400" /> Match Categories Breakdown
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {axes.map((axis, idx) => (
              <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                  <span style={{ fontWeight: 500, color: 'var(--text-primary)' }}>{axis.label}</span>
                  <span style={{ fontWeight: 700, color: 'var(--primary-color)' }}>{axis.val}%</span>
                </div>
                <div style={{ background: 'var(--bg-secondary)', height: '8px', borderRadius: '4px', overflow: 'hidden' }}>
                  <div style={{ 
                    background: 'linear-gradient(90deg, var(--primary-color) 0%, var(--secondary-color) 100%)', 
                    width: `${axis.val}%`, 
                    height: '100%', 
                    borderRadius: '4px',
                    transition: 'width 0.8s cubic-bezier(0.16, 1, 0.3, 1)'
                  }}></div>
                </div>
              </div>
            ))}
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '12px',
            background: 'var(--bg-secondary)',
            borderRadius: 'var(--radius-md)',
            padding: '16px',
            border: '1px solid var(--border-color)',
            marginTop: 'auto'
          }}>
            <div>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Overall Match Code</span>
              <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--success)' }}>{match.overallMatch}%</div>
            </div>
            <div>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>ATS Parser Match</span>
              <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--secondary-color)' }}>{match.atsCompatibility}/100</div>
            </div>
          </div>
        </div>
      </div>

      {/* Skill Matrix Tabular Section */}
      <div className="glass-panel" style={{ padding: '28px', background: 'var(--bg-card)' }}>
        <h3 style={{ fontSize: '1.2rem', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Grid size={18} className="text-indigo-400" /> Target Competency Matrix
        </h3>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
          {/* Matched Skills */}
          <div>
            <h4 style={{ fontSize: '0.9rem', color: 'var(--success)', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
              <CheckCircle size={16} /> Matching Competencies ({match.matchingSkills.length})
            </h4>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {match.matchingSkills.map((skill, i) => (
                <span key={i} className="badge badge-success" style={{ padding: '6px 12px', borderRadius: '6px' }}>
                  {skill}
                </span>
              ))}
              {match.matchingSkills.length === 0 && (
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>No matching skills detected.</span>
              )}
            </div>
          </div>

          {/* Missing Skills */}
          <div>
            <h4 style={{ fontSize: '0.9rem', color: 'var(--danger)', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
              <XCircle size={16} /> Missing Competencies ({match.missingSkills.length})
            </h4>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {match.missingSkills.map((skill, i) => (
                <span key={i} className="badge badge-danger" style={{ padding: '6px 12px', borderRadius: '6px' }}>
                  {skill}
                </span>
              ))}
              {match.missingSkills.length === 0 && (
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Excellent! No missing skills.</span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Heat Map Section representing Keyword importance */}
      <div className="glass-panel" style={{ padding: '28px', background: 'var(--bg-card)' }}>
        <h3 style={{ fontSize: '1.2rem', marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Sparkles size={18} className="text-indigo-400" /> AI Keyword Relevance Heat Map
        </h3>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '20px' }}>
          Visualizing relevance weighting of terms in the employer's screening pipeline. Darker cells dictate mandatory criteria.
        </p>

        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '12px'
        }}>
          {heatmapKeywords.map((kw, idx) => {
            // Determine background opacity based on weight
            const opacity = kw.weight / 100;
            const isMatch = match.matchingSkills.some(s => s.toLowerCase().includes(kw.word.toLowerCase())) || kw.word === job.title;
            
            return (
              <div 
                key={idx} 
                style={{
                  background: `rgba(99, 102, 241, ${opacity * 0.95})`,
                  color: kw.weight > 60 ? '#ffffff' : 'var(--text-primary)',
                  padding: '12px 18px',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  border: isMatch ? '2px solid var(--success)' : '1px solid transparent',
                  boxShadow: 'var(--shadow-sm)',
                  transition: 'transform 0.15s ease'
                }}
                title={`Relevance: ${kw.weight}% | Status: ${isMatch ? 'Matched' : 'Missing'}`}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.04)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
              >
                <span>{kw.word}</span>
                <span style={{ 
                  fontSize: '0.65rem', 
                  background: 'rgba(0,0,0,0.2)', 
                  padding: '2px 4px', 
                  borderRadius: '3px',
                  color: '#ffffff'
                }}>{kw.weight}%</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

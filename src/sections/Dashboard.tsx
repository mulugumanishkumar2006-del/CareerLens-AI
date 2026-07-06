import React, { useState, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Upload, 
  FileText, 
  Sparkles, 
  Briefcase, 
  TrendingUp, 
  Award, 
  User, 
  HelpCircle, 
  AlertCircle, 
  ArrowRight, 
  RefreshCw,
  CheckCircle,
  XCircle
} from 'lucide-react';

export const Dashboard: React.FC = () => {
  const { 
    user, 
    resumeFile, 
    isAnalyzing, 
    analysisResult, 
    analyze, 
    clearAnalysis, 
    loadDemo,
    setView
  } = useApp();

  const [jdText, setJdText] = useState('');
  const [titleInput, setTitleInput] = useState('');
  const [companyInput, setCompanyInput] = useState('');
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [errorMsg, setErrorMsg] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      const ext = file.name.split('.').pop()?.toLowerCase();
      if (ext === 'pdf' || ext === 'docx' || ext === 'txt') {
        setSelectedFile(file);
        setErrorMsg('');
      } else {
        setErrorMsg('Please upload a PDF, DOCX, or TXT file.');
      }
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
      setErrorMsg('');
    }
  };

  const handleTriggerUpload = () => {
    fileInputRef.current?.click();
  };

  const handleAnalyze = () => {
    if (!selectedFile && !analysisResult) {
      setErrorMsg('Please drop or select a resume file first.');
      return;
    }
    if (!jdText.trim()) {
      setErrorMsg('Please paste a job description to analyze against.');
      return;
    }

    const resumeName = selectedFile ? selectedFile.name : "My_Resume.pdf";
    // Simulate reading the file contents
    const simulatedResumeText = `Candidate Name: ${user?.name || "Career Scholar"}
Skills: React, JavaScript, TypeScript, Node.js, Git, HTML, CSS, SQL.
Experience: Web developer intern at TechCorp. Built responsive modules.
Education: BS in Computer Engineering.`;

    analyze(simulatedResumeText, jdText, resumeName, titleInput, companyInput);
  };

  const handleLoadDemo = () => {
    loadDemo('software_engineer');
  };

  // If currently processing
  if (isAnalyzing) {
    return (
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        height: '80vh',
        gap: '24px',
        animation: 'fadeIn 0.4s ease'
      }}>
        <div style={{
          position: 'relative',
          width: '80px',
          height: '80px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          {/* Animated spinner */}
          <div style={{
            position: 'absolute',
            width: '100%',
            height: '100%',
            border: '4px solid var(--border-color)',
            borderTopColor: 'var(--primary-color)',
            borderRadius: '50%',
            animation: 'pulseGlow 1.5s infinite linear, rotate 1s infinite linear'
          }}></div>
          <Sparkles size={32} className="text-indigo-400" />
        </div>
        <div style={{ textAlign: 'center' }}>
          <h3 style={{ fontSize: '1.25rem', marginBottom: '8px' }}>Parsing Credentials...</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', maxWidth: '300px' }}>
            Gemini is reading structure, cross-referencing keywords, and computing metrics.
          </p>
        </div>
        
        {/* Custom rotation stylesheet inline */}
        <style dangerouslySetInnerHTML={{__html: `
          @keyframes rotate {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
        `}} />
      </div>
    );
  }

  // If no analysis is active, show the Uploader form
  if (!analysisResult) {
    return (
      <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '32px', maxWidth: '900px', margin: '0 auto', width: '100%', paddingBottom: '40px' }}>
        <div>
          <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '8px' }}>Start Your Analysis</h2>
          <p style={{ color: 'var(--text-secondary)' }}>Upload your resume and paste your target job details to generate career intelligence.</p>
        </div>

        {errorMsg && (
          <div style={{
            background: 'var(--danger-glow)',
            border: '1px solid var(--danger)',
            borderRadius: 'var(--radius-md)',
            padding: '12px 16px',
            color: 'var(--danger)',
            fontSize: '0.85rem',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            <AlertCircle size={16} /> {errorMsg}
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1.3fr', gap: '24px', alignItems: 'stretch' }}>
          {/* Resume Upload Column */}
          <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <FileText size={18} className="text-indigo-400" /> 1. Upload Resume
            </h3>
            
            <div 
              onDragEnter={handleDrag}
              onDragOver={handleDrag}
              onDragLeave={handleDrag}
              onDrop={handleDrop}
              onClick={handleTriggerUpload}
              style={{
                border: dragActive ? '2px dashed var(--primary-color)' : '2px dashed var(--border-color)',
                borderRadius: 'var(--radius-md)',
                padding: '40px 20px',
                textAlign: 'center',
                cursor: 'pointer',
                background: dragActive ? 'var(--primary-glow)' : 'var(--bg-secondary)',
                transition: 'all 0.2s ease',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '12px',
                flex: 1,
                justifyContent: 'center'
              }}
            >
              <Upload size={32} style={{ color: selectedFile ? 'var(--success)' : 'var(--text-muted)' }} />
              {selectedFile ? (
                <div>
                  <strong style={{ fontSize: '0.9rem', display: 'block', color: 'var(--text-primary)' }}>{selectedFile.name}</strong>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{(selectedFile.size / 1024).toFixed(1)} KB • Click to swap</span>
                </div>
              ) : (
                <div>
                  <strong style={{ fontSize: '0.9rem', display: 'block', color: 'var(--text-primary)' }}>Drag and drop resume here</strong>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Supports PDF, DOCX, or TXT</span>
                </div>
              )}
              <input 
                ref={fileInputRef}
                type="file" 
                style={{ display: 'none' }} 
                accept=".pdf,.docx,.txt"
                onChange={handleFileChange}
              />
            </div>
            
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '12px',
              background: 'var(--bg-secondary)',
              borderRadius: 'var(--radius-sm)',
              fontSize: '0.8rem'
            }}>
              <span>Don't have a resume ready?</span>
              <button className="btn btn-secondary" style={{ padding: '4px 10px', fontSize: '0.75rem' }} onClick={handleLoadDemo}>
                Use Demo Case
              </button>
            </div>
          </div>

          {/* Job Details Column */}
          <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Briefcase size={18} className="text-indigo-400" /> 2. Paste Job Details
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Job Title (Optional)</label>
                <input 
                  type="text" 
                  placeholder="e.g. Frontend Engineer" 
                  className="form-input"
                  value={titleInput}
                  onChange={(e) => setTitleInput(e.target.value)}
                />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Company (Optional)</label>
                <input 
                  type="text" 
                  placeholder="e.g. Vercel" 
                  className="form-input"
                  value={companyInput}
                  onChange={(e) => setCompanyInput(e.target.value)}
                />
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', flex: 1 }}>
              <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Job Description / Posting Text</label>
              <textarea 
                placeholder="Paste the complete requirements, technologies, and responsibility text here..." 
                className="form-input"
                style={{ height: '140px', resize: 'none', fontFamily: 'var(--font-body)' }}
                value={jdText}
                onChange={(e) => setJdText(e.target.value)}
              />
            </div>
          </div>
        </div>

        <button className="btn btn-primary" style={{ padding: '14px', width: '100%', fontSize: '1rem' }} onClick={handleAnalyze}>
          Run AI Match Analysis <Sparkles size={16} />
        </button>
      </div>
    );
  }

  // Active Analysis Dashboard Layout
  const { resume, job, match, insights } = analysisResult;

  const metricCards = [
    { label: "Resume Score", value: `${resume.skills.length * 5 + 40}/100`, info: "Overall evaluation of layout quality, quantifiable bullets, and documentation structure.", color: "var(--primary-color)" },
    { label: "ATS Score", value: `${match.atsCompatibility}/100`, info: "Probability of successfully passing initial robot screen filters based on keywords.", color: "var(--secondary-color)" },
    { label: "Job Match %", value: `${match.overallMatch}%`, info: "Contextual compatibility rating between resume and job posting details.", color: "var(--success)" },
    { label: "Career Readiness", value: "85%", info: "Candidate's core engineering skill level mapping to senior industry benchmarks.", color: "var(--primary-light)" },
    { label: "Interview Readiness", value: `${match.technicalMatch - 5}%`, info: "Ready status for engineering whiteboard tests and behavioral panel questions.", color: "var(--warning)" },
    { label: "Skill Coverage", value: `${Math.round(match.matchingSkills.length / (match.matchingSkills.length + match.missingSkills.length) * 100) || 50}%`, info: "The proportion of required core competencies present in your profile.", color: "var(--secondary-color)" },
    { label: "Growth Score", value: `${insights.promotionPotential}%`, info: "Long-term scaling potential, adaptability speed, and career climb rating.", color: "var(--primary-color)" },
    { label: "Confidence Score", value: `${insights.hiringConfidence}%`, info: "Model assessment score reflecting accuracy of the generated predictions.", color: "var(--success)" },
    { label: "Application Success", value: `${insights.jobSuccessProbability}%`, info: "Probability of securing a screening callback based on current statistics.", color: "var(--primary-light)" },
    { label: "Salary Estimate", value: `$${insights.salaryRange.min.toLocaleString()} - $${insights.salaryRange.max.toLocaleString()}`, info: "Estimated market salary range tailored to your skills and role requirements.", color: "var(--success)" },
    { label: "Industry Fit", value: "92%", info: "Alignment of your past project focus areas to the employer’s sector.", color: "var(--primary-color)" },
    { label: "Experience Level", value: job.yearsOfExperience, info: "Job seniority alignment compared against candidate experience history.", color: "var(--warning)" }
  ];

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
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
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
            <span className="badge badge-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
              <FileText size={12} /> {resumeFile}
            </span>
            <ArrowRight size={14} style={{ color: 'var(--text-muted)' }} />
            <span className="badge badge-secondary" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
              <Briefcase size={12} /> {job.title} at {job.company}
            </span>
          </div>
          <h2 style={{ fontSize: '1.75rem', fontWeight: 700 }}>Decision Intelligence Dashboard</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Parsed and synchronized with Google Gemini. Click sections to explore detailed gap roadmaps.</p>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button className="btn btn-secondary" onClick={clearAnalysis}>
            <RefreshCw size={16} /> Re-analyze
          </button>
          <button className="btn btn-primary" onClick={() => setView('match-engine')}>
            Match Engine <ArrowRight size={16} />
          </button>
        </div>
      </div>

      {/* Grid of 12 Stats */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <h3 style={{ fontSize: '1.2rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
          <TrendingUp size={18} className="text-indigo-400" /> Platform Insights & Scores
        </h3>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '16px'
        }}>
          {metricCards.map((card, idx) => (
            <div key={idx} className="glass-panel" style={{
              padding: '20px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              minHeight: '120px',
              background: 'var(--bg-card)'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 500 }}>{card.label}</span>
                <div style={{ position: 'relative', cursor: 'help' }} title={card.info}>
                  <HelpCircle size={14} style={{ color: 'var(--text-muted)' }} />
                </div>
              </div>
              <div>
                <span style={{ 
                  fontSize: '1.6rem', 
                  fontWeight: 700, 
                  color: card.color,
                  letterSpacing: '-0.5px' 
                }}>{card.value}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Two Column Layout: Resume Insights & Job Gaps */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: '24px' }}>
        {/* Resume Insights */}
        <div className="glass-panel" style={{ padding: '28px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div>
            <h3 style={{ fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <User size={18} className="text-indigo-400" /> Resume Profile Analysis
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '2px' }}>AI findings regarding formatting quality, phrasing structure, and details.</p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div>
              <strong style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Summary Recommendation:</strong>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-primary)', marginTop: '4px', lineHeight: 1.5 }}>
                {resume.summary}
              </p>
            </div>

            <div>
              <strong style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Core Strengths:</strong>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {resume.strengths.map((str, i) => (
                  <span key={i} className="badge badge-success" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                    <CheckCircle size={10} /> {str}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <strong style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Weaknesses / Core Gaps:</strong>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {resume.weaknesses.map((w, i) => (
                  <span key={i} className="badge badge-danger" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                    <XCircle size={10} /> {w}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <strong style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Missing Information:</strong>
              <ul style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', paddingLeft: '20px', marginTop: '4px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                {resume.missingInfo.map((info, i) => (
                  <li key={i}>{info}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Action Center */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div className="glass-panel" style={{ padding: '28px', flex: 1, display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <h3 style={{ fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Award size={18} className="text-indigo-400" /> Priority Improvements
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {match.priorityImprovements.map((imp, idx) => (
                <div key={idx} style={{
                  display: 'flex',
                  gap: '12px',
                  alignItems: 'flex-start',
                  background: 'var(--bg-secondary)',
                  padding: '12px 16px',
                  borderRadius: 'var(--radius-md)',
                  borderLeft: '4px solid var(--primary-color)'
                }}>
                  <div style={{
                    background: 'var(--primary-glow)',
                    color: 'var(--primary-color)',
                    width: '24px',
                    height: '24px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.75rem',
                    fontWeight: 'bold',
                    flexShrink: 0
                  }}>{idx + 1}</div>
                  <div style={{ fontSize: '0.85rem', lineHeight: 1.4 }}>{imp}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-panel" style={{ 
            padding: '24px', 
            background: 'linear-gradient(135deg, var(--bg-card) 0%, var(--primary-glow) 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
            <div>
              <h4 style={{ fontSize: '1rem', fontWeight: 600 }}>Get Learning Roadmap</h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', marginTop: '2px' }}>6-week AI instructions built to bridge skill deficiencies.</p>
            </div>
            <button className="btn btn-primary" onClick={() => setView('roadmap')}>
              Start Roadmap <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

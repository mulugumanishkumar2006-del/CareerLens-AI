import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Sparkles, 
  FileText, 
  Mail, 
  Briefcase, 
  User, 
  Copy, 
  Check, 
  Download,
  AlertCircle
} from 'lucide-react';

export const DocumentGen: React.FC = () => {
  const { analysisResult, setView } = useApp();
  const [activeTab, setActiveTab] = useState<'coverLetter' | 'coldEmail' | 'linkedinSummary' | 'professionalBio'>('coverLetter');
  const [selectedTone, setSelectedTone] = useState<'professional' | 'bold' | 'humble' | 'enthusiastic'>('professional');
  const [copied, setCopied] = useState(false);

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
        <h3>No Documents Loaded</h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Please upload a resume on the dashboard to activate the document generator.</p>
        <button className="btn btn-primary" onClick={() => setView('dashboard')}>Go to Dashboard</button>
      </div>
    );
  }

  const { documents, resume, job } = analysisResult;

  // Simple modifier logic based on selected tone
  const getDocumentContent = () => {
    const rawDoc = documents[activeTab];
    if (selectedTone === 'professional') return rawDoc;

    if (selectedTone === 'bold') {
      return rawDoc
        .replace(/I am writing to express my enthusiastic interest/g, "I am reaching out to claim the position. I guarantee immediate engineering output")
        .replace(/Dear Hiring Team/g, "Hello Leadership Team")
        .replace(/I hope to/g, "I will")
        .replace(/Sincerely/g, "Ready for impact");
    }

    if (selectedTone === 'humble') {
      return rawDoc
        .replace(/I am writing to express/g, "I would be deeply honored to be considered for")
        .replace(/specialized in/g, "had the privilege of assisting with")
        .replace(/Sincerely/g, "With gratitude");
    }

    if (selectedTone === 'enthusiastic') {
      return rawDoc
        .replace(/Dear Hiring Team/g, "Dear Team! I am incredibly excited!")
        .replace(/\./g, "!")
        .replace(/Sincerely/g, "Warmly and excitedly");
    }

    return rawDoc;
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(getDocumentContent());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const element = document.createElement("a");
    const file = new Blob([getDocumentContent()], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `${resume.name.replace(/\s+/g, '_')}_${activeTab}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const docTabs = [
    { key: 'coverLetter', label: 'Cover Letter', icon: <FileText size={16} /> },
    { key: 'coldEmail', label: 'Cold Networking Email', icon: <Mail size={16} /> },
    { key: 'linkedinSummary', label: 'LinkedIn Summary', icon: <Briefcase size={16} /> },
    { key: 'professionalBio', label: 'Professional Bio', icon: <User size={16} /> }
  ];

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      {/* Title Header */}
      <div>
        <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '4px' }}>AI Document Generator</h2>
        <p style={{ color: 'var(--text-secondary)' }}>Draft customized professional summaries and outreach templates optimized for {job.title} at {job.company}.</p>
      </div>

      {/* Main Two-Column workspace */}
      <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: '24px', alignItems: 'flex-start' }}>
        {/* Left Side Controls */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Document Types Selector */}
          <div className="glass-panel" style={{ padding: '16px', background: 'var(--bg-card)', display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '4px', textTransform: 'uppercase', paddingLeft: '8px' }}>Documents</span>
            {docTabs.map((tab) => (
              <button 
                key={tab.key} 
                className="btn"
                onClick={() => {
                  setActiveTab(tab.key as any);
                  setCopied(false);
                }}
                style={{
                  justifyContent: 'flex-start',
                  background: activeTab === tab.key ? 'var(--primary-glow)' : 'transparent',
                  color: activeTab === tab.key ? 'var(--primary-color)' : 'var(--text-secondary)',
                  border: 'none',
                  fontWeight: activeTab === tab.key ? 700 : 500,
                  gap: '10px'
                }}
              >
                {tab.icon} {tab.label}
              </button>
            ))}
          </div>

          {/* Tone Modifier Selector */}
          <div className="glass-panel" style={{ padding: '16px', background: 'var(--bg-card)', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '4px', textTransform: 'uppercase', paddingLeft: '8px' }}>Adjust Tone</span>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px' }}>
              {(['professional', 'bold', 'humble', 'enthusiastic'] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setSelectedTone(t)}
                  style={{
                    padding: '8px 4px',
                    fontSize: '0.75rem',
                    borderRadius: 'var(--radius-sm)',
                    background: selectedTone === t ? 'var(--bg-secondary)' : 'transparent',
                    border: selectedTone === t ? '1px solid var(--border-color-hover)' : '1px solid transparent',
                    color: selectedTone === t ? 'var(--primary-color)' : 'var(--text-secondary)',
                    textTransform: 'capitalize',
                    cursor: 'pointer',
                    fontWeight: selectedTone === t ? 700 : 400
                  }}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side Editor Preview */}
        <div className="glass-panel" style={{ 
          padding: '32px', 
          background: 'var(--bg-card)',
          display: 'flex',
          flexDirection: 'column',
          gap: '20px',
          minHeight: '450px'
        }}>
          {/* Top Panel Actions */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span className="badge badge-primary" style={{ textTransform: 'capitalize' }}>{selectedTone} Style</span>
            </div>

            <div style={{ display: 'flex', gap: '12px' }}>
              <button className="btn btn-secondary" style={{ padding: '8px 14px' }} onClick={handleCopy}>
                {copied ? <Check size={14} className="text-success" /> : <Copy size={14} />}
                {copied ? 'Copied' : 'Copy'}
              </button>
              <button className="btn btn-secondary" style={{ padding: '8px 14px' }} onClick={handleDownload}>
                <Download size={14} /> Download
              </button>
            </div>
          </div>

          {/* Textarea preview */}
          <div style={{ flex: 1 }}>
            <textarea
              readOnly
              value={getDocumentContent()}
              style={{
                width: '100%',
                height: '350px',
                border: 'none',
                background: 'transparent',
                color: 'var(--text-primary)',
                fontFamily: activeTab === 'coverLetter' || activeTab === 'coldEmail' ? 'monospace' : 'var(--font-body)',
                fontSize: '0.9rem',
                lineHeight: 1.6,
                outline: 'none',
                resize: 'none'
              }}
            />
          </div>
          
          <div style={{ 
            fontSize: '0.75rem', 
            color: 'var(--text-muted)', 
            display: 'flex', 
            alignItems: 'center', 
            gap: '6px',
            borderTop: '1px solid var(--border-color)',
            paddingTop: '12px'
          }}>
            <Sparkles size={12} className="text-indigo-400" />
            <span>AI documents are generated using details from your parsed resume to optimize recruitment outcomes.</span>
          </div>
        </div>
      </div>
    </div>
  );
};

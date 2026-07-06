import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Sun, 
  Moon, 
  Download,
  CheckCircle
} from 'lucide-react';

export const Settings: React.FC = () => {
  const { theme, toggleTheme, applications, notifications, learningProgress, user } = useApp();
  const [allowPush, setAllowPush] = useState(true);
  const [allowPrivacy, setAllowPrivacy] = useState(true);
  const [lang, setLang] = useState('English');
  const [showStatus, setShowStatus] = useState(false);

  const handleExportData = () => {
    const dataObj = {
      user,
      theme,
      applications,
      learningProgress,
      notifications,
      exportedAt: new Date().toISOString()
    };

    const element = document.createElement("a");
    const file = new Blob([JSON.stringify(dataObj, null, 2)], { type: 'application/json' });
    element.href = URL.createObjectURL(file);
    element.download = `careerlens_profile_${Date.now()}.json`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);

    setShowStatus(true);
    setTimeout(() => setShowStatus(false), 3000);
  };

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '32px', maxWidth: '650px', width: '100%', margin: '0 auto' }}>
      {/* Title Header */}
      <div>
        <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '4px' }}>System Settings</h2>
        <p style={{ color: 'var(--text-secondary)' }}>Manage theme layouts, privacy parameters, notifications schedules, and backing up data.</p>
      </div>

      {showStatus && (
        <div style={{
          background: 'var(--success-glow)',
          border: '1px solid var(--success)',
          borderRadius: 'var(--radius-md)',
          padding: '12px 16px',
          color: 'var(--success)',
          fontSize: '0.85rem',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          animation: 'fadeIn 0.3s ease'
        }}>
          <CheckCircle size={16} /> JSON profile data compiled and exported successfully.
        </div>
      )}

      {/* Main Form container */}
      <div className="glass-panel" style={{ padding: '32px', background: 'var(--bg-card)', display: 'flex', flexDirection: 'column', gap: '24px' }}>
        
        {/* Theme Settings */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: '20px' }}>
          <div>
            <strong style={{ fontSize: '1rem', display: 'block' }}>Interface Theme</strong>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Toggle between light and dark modes.</span>
          </div>
          <button className="btn btn-secondary" onClick={toggleTheme} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {theme === 'dark' ? <Sun size={14} className="text-warning" /> : <Moon size={14} />}
            {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
          </button>
        </div>

        {/* Notifications preferences */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: '20px' }}>
          <div>
            <strong style={{ fontSize: '1rem', display: 'block' }}>Push Notifications</strong>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Receive learning reminders and interview alerts.</span>
          </div>
          <label style={{ position: 'relative', display: 'inline-block', width: '44px', height: '24px', cursor: 'pointer' }}>
            <input 
              type="checkbox" 
              checked={allowPush} 
              onChange={() => setAllowPush(!allowPush)} 
              style={{ opacity: 0, width: 0, height: 0 }} 
            />
            <span style={{
              position: 'absolute',
              top: 0, left: 0, right: 0, bottom: 0,
              backgroundColor: allowPush ? 'var(--success)' : 'var(--bg-tertiary)',
              borderRadius: '24px',
              transition: '0.2s'
            }}>
              <span style={{
                position: 'absolute',
                content: '""',
                height: '18px', width: '18px',
                left: allowPush ? '22px' : '3px',
                bottom: '3px',
                backgroundColor: 'white',
                borderRadius: '50%',
                transition: '0.2s'
              }}></span>
            </span>
          </label>
        </div>

        {/* Privacy preferences */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: '20px' }}>
          <div>
            <strong style={{ fontSize: '1rem', display: 'block' }}>Search Index Privacy</strong>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Allow recruiters to search your anonymous match scores.</span>
          </div>
          <label style={{ position: 'relative', display: 'inline-block', width: '44px', height: '24px', cursor: 'pointer' }}>
            <input 
              type="checkbox" 
              checked={allowPrivacy} 
              onChange={() => setAllowPrivacy(!allowPrivacy)} 
              style={{ opacity: 0, width: 0, height: 0 }} 
            />
            <span style={{
              position: 'absolute',
              top: 0, left: 0, right: 0, bottom: 0,
              backgroundColor: allowPrivacy ? 'var(--success)' : 'var(--bg-tertiary)',
              borderRadius: '24px',
              transition: '0.2s'
            }}>
              <span style={{
                position: 'absolute',
                content: '""',
                height: '18px', width: '18px',
                left: allowPrivacy ? '22px' : '3px',
                bottom: '3px',
                backgroundColor: 'white',
                borderRadius: '50%',
                transition: '0.2s'
              }}></span>
            </span>
          </label>
        </div>

        {/* Language option */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: '20px' }}>
          <div>
            <strong style={{ fontSize: '1rem', display: 'block' }}>Platform Language</strong>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Choose your default dashboard language setting.</span>
          </div>
          <select 
            className="form-input" 
            style={{ width: '140px', padding: '6px 12px' }}
            value={lang}
            onChange={(e) => setLang(e.target.value)}
          >
            <option value="English">English</option>
            <option value="Spanish">Spanish</option>
            <option value="German">German</option>
            <option value="Japanese">Japanese</option>
          </select>
        </div>

        {/* Backup / Export profile data */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <strong style={{ fontSize: '1rem', display: 'block' }}>Backup & Export Data</strong>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Export all applications, logs, and roadmaps as JSON.</span>
          </div>
          <button className="btn btn-secondary" onClick={handleExportData}>
            <Download size={14} /> Export Backup
          </button>
        </div>

      </div>
    </div>
  );
};

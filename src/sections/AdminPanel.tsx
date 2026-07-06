import React, { useState, useEffect } from 'react';
import { 
  Users, 
  Database, 
  Cpu, 
  Activity, 
  ShieldAlert, 
  Terminal,
  FileText,
  Clock
} from 'lucide-react';

export const AdminPanel: React.FC = () => {
  // System load simulators
  const [cpuUsage, setCpuUsage] = useState(24);
  const [memoryUsage, setMemoryUsage] = useState(48);
  const [latency, setLatency] = useState(120);

  useEffect(() => {
    const timer = setInterval(() => {
      setCpuUsage(Math.round(20 + Math.random() * 15));
      setMemoryUsage(Math.round(45 + Math.random() * 5));
      setLatency(Math.round(110 + Math.random() * 20));
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const adminStats = [
    { label: "Total Platform Users", value: "1,248", icon: <Users size={16} />, color: "var(--primary-color)" },
    { label: "Uploaded Resumes", value: "3,892", icon: <FileText size={16} />, color: "var(--secondary-color)" },
    { label: "Jobs Evaluated", value: "2,410", icon: <Database size={16} />, color: "var(--success)" },
    { label: "API Service Latency", value: `${latency}ms`, icon: <Activity size={16} />, color: "var(--warning)" }
  ];

  const userList = [
    { id: "u-109", name: "Sarah Jenkins", email: "sarah.j@outlook.com", role: "Product Manager", status: "Active", lastLogin: "10 mins ago" },
    { id: "u-110", name: "Marcus Chen", email: "mchen@gmail.com", role: "Software Engineer", status: "Active", lastLogin: "1 hour ago" },
    { id: "u-111", name: "Clara Oswald", email: "clara.o@tardis.org", role: "Data Scientist", status: "Inactive", lastLogin: "3 days ago" },
    { id: "u-112", name: "David Miller", email: "david.m@cybermail.io", role: "Cybersecurity Analyst", status: "Active", lastLogin: "Just now" }
  ];

  const systemLogs = [
    "[16:04:12] SYSTEM: Initialized Gemini model connection (1.5 Flash).",
    "[16:04:22] PARSER: Uploaded document structure parsed successfully (Size: 420KB).",
    "[16:05:01] DB: Synced user state preferences to BigQuery analytics tables.",
    "[16:05:44] COACH: Evaluated candidate practice interview transcription with 84% confidence."
  ];

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      {/* Title Header */}
      <div>
        <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '4px' }}>System Administrator Panel</h2>
        <p style={{ color: 'var(--text-secondary)' }}>Monitor server metrics, parse rates, API connectivity, and active user analytics.</p>
      </div>

      {/* Grid of Key Admin Stats */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '16px'
      }}>
        {adminStats.map((stat, idx) => (
          <div key={idx} className="glass-panel" style={{
            padding: '20px',
            background: 'var(--bg-card)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
            <div>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{stat.label}</span>
              <div style={{ fontSize: '1.5rem', fontWeight: 800, marginTop: '4px' }}>{stat.value}</div>
            </div>
            <div style={{
              background: 'var(--bg-secondary)',
              color: stat.color,
              width: '36px',
              height: '36px',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '1px solid var(--border-color)'
            }}>
              {stat.icon}
            </div>
          </div>
        ))}
      </div>

      {/* System Hardware Gauges + Logs */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '24px' }}>
        {/* Hardware gauges */}
        <div className="glass-panel" style={{ padding: '24px', background: 'var(--bg-card)', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Cpu size={18} className="text-indigo-400" /> Infrastructure Node Load
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {/* CPU Gauge */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                <span>CPU Load (Nodes Pool)</span>
                <strong>{cpuUsage}%</strong>
              </div>
              <div style={{ background: 'var(--bg-secondary)', height: '6px', borderRadius: '3px' }}>
                <div style={{ 
                  background: 'var(--primary-color)', 
                  width: `${cpuUsage}%`, 
                  height: '100%', 
                  borderRadius: '3px',
                  transition: 'width 0.5s ease'
                }}></div>
              </div>
            </div>

            {/* RAM Gauge */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                <span>Memory Allocation (BigQuery Caching)</span>
                <strong>{memoryUsage}%</strong>
              </div>
              <div style={{ background: 'var(--bg-secondary)', height: '6px', borderRadius: '3px' }}>
                <div style={{ 
                  background: 'var(--secondary-color)', 
                  width: `${memoryUsage}%`, 
                  height: '100%', 
                  borderRadius: '3px',
                  transition: 'width 0.5s ease'
                }}></div>
              </div>
            </div>
          </div>

          <div style={{
            marginTop: 'auto',
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--radius-md)',
            padding: '12px 16px',
            fontSize: '0.75rem',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            <ShieldAlert size={16} className="text-warning" />
            <span>All systems running normal. SSL configurations secure.</span>
          </div>
        </div>

        {/* Real-time system log tracker */}
        <div className="glass-panel" style={{ padding: '24px', background: 'var(--bg-card)', display: 'flex', flexDirection: 'column' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Terminal size={18} className="text-indigo-400" /> API System Engine Output
          </h3>

          <div style={{
            background: 'rgba(9, 10, 15, 0.9)',
            borderRadius: 'var(--radius-md)',
            padding: '16px',
            fontFamily: 'monospace',
            fontSize: '0.75rem',
            color: '#27c93f',
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            maxHeight: '180px',
            overflowY: 'auto'
          }}>
            {systemLogs.map((log, idx) => (
              <div key={idx}>{log}</div>
            ))}
          </div>
        </div>
      </div>

      {/* Users Admin Table */}
      <div className="glass-panel" style={{ padding: '24px', background: 'var(--bg-card)' }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Users size={18} className="text-indigo-400" /> Active Platform Users
        </h3>

        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border-color)', color: 'var(--text-muted)' }}>
              <th style={{ padding: '12px 8px' }}>User ID</th>
              <th style={{ padding: '12px 8px' }}>Name</th>
              <th style={{ padding: '12px 8px' }}>Email</th>
              <th style={{ padding: '12px 8px' }}>Target Target</th>
              <th style={{ padding: '12px 8px' }}>Status</th>
              <th style={{ padding: '12px 8px' }}>Last Activity</th>
            </tr>
          </thead>
          <tbody>
            {userList.map((usr) => (
              <tr key={usr.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                <td style={{ padding: '12px 8px', color: 'var(--text-muted)' }}>{usr.id}</td>
                <td style={{ padding: '12px 8px', fontWeight: 600 }}>{usr.name}</td>
                <td style={{ padding: '12px 8px' }}>{usr.email}</td>
                <td style={{ padding: '12px 8px' }}>{usr.role}</td>
                <td style={{ padding: '12px 8px' }}>
                  <span className={`badge ${usr.status === 'Active' ? 'badge-success' : 'badge-secondary'}`}>
                    {usr.status}
                  </span>
                </td>
                <td style={{ padding: '12px 8px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Clock size={12} className="text-muted" /> {usr.lastLogin}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

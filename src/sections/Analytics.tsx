import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  TrendingUp, 
  PieChart, 
  Layers, 
  Filter,
  AlertCircle
} from 'lucide-react';

export const Analytics: React.FC = () => {
  const { analysisResult, applications, setView } = useApp();
  const [filterPeriod, setFilterPeriod] = useState<'30days' | '90days' | 'all'>('30days');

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
        <h3>No Analytics Loaded</h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Please run a resume analysis to unlock the full platform analytics suite.</p>
        <button className="btn btn-primary" onClick={() => setView('dashboard')}>Go to Dashboard</button>
      </div>
    );
  }

  // Funnel calculations based on current applications
  const funnelStages = [
    { label: "Wishlist / Saved", count: applications.length },
    { label: "Applied Roles", count: applications.filter(a => a.status !== 'wishlist').length },
    { label: "Interviews Secured", count: applications.filter(a => a.status === 'interviewing' || a.status === 'offer').length },
    { label: "Offers Received", count: applications.filter(a => a.status === 'offer').length }
  ];

  // SVG Chart: Skill Growth Trend over 6 weeks
  // Coordinate calculations: width 500, height 200
  // Values: Week 1: 45, Week 2: 50, Week 3: 65, Week 4: 70, Week 5: 85, Week 6: 95
  const growthData = [45, 52, 65, 72, 85, 95];
  const chartW = 500;
  const chartH = 180;
  const padding = 30;

  const points = growthData.map((val, idx) => {
    const x = padding + (idx * (chartW - padding * 2) / (growthData.length - 1));
    const y = chartH - padding - (val * (chartH - padding * 2) / 100);
    return { x, y, val };
  });

  const linePath = points.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
  const areaPath = `${linePath} L ${points[points.length - 1].x} ${chartH - padding} L ${points[0].x} ${chartH - padding} Z`;

  // SVG Chart: Donut Chart for Industry distribution
  // Center (100, 100), Radius 70, StrokeWidth 18
  // Segments: SaaS Dev (40%), Cloud Eng (35%), FinTech (25%)
  const donutData = [
    { label: "SaaS Dev", pct: 40, color: "var(--primary-color)" },
    { label: "Cloud Platforms", pct: 35, color: "var(--secondary-color)" },
    { label: "Web Tooling", pct: 25, color: "var(--success)" }
  ];

  let cumulativePercent = 0;
  const donutSegments = donutData.map((item) => {
    const startPct = cumulativePercent;
    cumulativePercent += item.pct;
    
    // Conic gradient mapping represented as stroke dasharrays
    // Circumference = 2 * Math.PI * radius = 2 * Math.PI * 60 = 377
    const radius = 60;
    const circ = 2 * Math.PI * radius;
    const strokeDash = `${(item.pct / 100) * circ} ${circ}`;
    const strokeOffset = -((startPct / 100) * circ);

    return {
      ...item,
      circ,
      strokeDash,
      strokeOffset,
      radius
    };
  });

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      {/* Title Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '4px' }}>Analytics & Statistics</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Real-time summaries of application conversion rates and professional skill growth indexes.</p>
        </div>

        {/* Filter Toolbar */}
        <div style={{ display: 'flex', gap: '8px' }}>
          <button 
            className="btn btn-secondary" 
            style={{ 
              padding: '6px 12px', 
              fontSize: '0.8rem',
              background: filterPeriod === '30days' ? 'var(--bg-secondary)' : 'transparent',
              borderColor: filterPeriod === '30days' ? 'var(--border-color-hover)' : 'transparent'
            }}
            onClick={() => setFilterPeriod('30days')}
          >
            <Filter size={12} /> Last 30 Days
          </button>
          <button 
            className="btn btn-secondary" 
            style={{ 
              padding: '6px 12px', 
              fontSize: '0.8rem',
              background: filterPeriod === 'all' ? 'var(--bg-secondary)' : 'transparent',
              borderColor: filterPeriod === 'all' ? 'var(--border-color-hover)' : 'transparent'
            }}
            onClick={() => setFilterPeriod('all')}
          >
            All Time
          </button>
        </div>
      </div>

      {/* Main Grid: Line chart + Funnel chart */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '24px' }}>
        {/* Skill Growth Line Chart */}
        <div className="glass-panel" style={{ padding: '24px', background: 'var(--bg-card)', display: 'flex', flexDirection: 'column' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <TrendingUp size={18} className="text-indigo-400" /> Career Skill Growth Index
          </h3>

          <div style={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
            <svg width="100%" height={chartH} viewBox={`0 0 ${chartW} ${chartH}`} style={{ overflow: 'visible' }}>
              <defs>
                <linearGradient id="growthGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--primary-color)" stopOpacity="0.25"/>
                  <stop offset="100%" stopColor="var(--primary-color)" stopOpacity="0.00"/>
                </linearGradient>
              </defs>

              {/* Grid Y Lines */}
              {[0, 25, 50, 75, 100].map((gridVal, i) => {
                const y = chartH - padding - (gridVal * (chartH - padding * 2) / 100);
                return (
                  <g key={i}>
                    <line x1={padding} y1={y} x2={chartW - padding} y2={y} stroke="var(--border-color)" strokeWidth="0.5" />
                    <text x={padding - 8} y={y + 4} textAnchor="end" style={{ fontSize: '0.65rem', fill: 'var(--text-muted)', fontFamily: 'var(--font-body)' }}>{gridVal}%</text>
                  </g>
                );
              })}

              {/* Area path */}
              <path d={areaPath} fill="url(#growthGrad)" style={{ transition: 'all 0.5s ease' }} />

              {/* Line path */}
              <path d={linePath} fill="none" stroke="var(--primary-color)" strokeWidth="2.5" style={{ transition: 'all 0.5s ease' }} />

              {/* Data points */}
              {points.map((p, idx) => (
                <g key={idx}>
                  <circle cx={p.x} cy={p.y} r="4" fill="var(--bg-primary)" stroke="var(--primary-color)" strokeWidth="2" />
                  <text x={p.x} y={p.y - 8} textAnchor="middle" style={{ fontSize: '0.65rem', fontWeight: 700, fill: 'var(--text-primary)', fontFamily: 'var(--font-body)' }}>W{idx+1}</text>
                </g>
              ))}
            </svg>
          </div>
          <div style={{ textAlign: 'center', fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '8px' }}>
            Tracks simulated skill indexing as curriculum modules are completed.
          </div>
        </div>

        {/* Funnel chart */}
        <div className="glass-panel" style={{ padding: '24px', background: 'var(--bg-card)', display: 'flex', flexDirection: 'column' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Layers size={18} className="text-indigo-400" /> Application Conversion Funnel
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', justifyContent: 'center', flex: 1 }}>
            {funnelStages.map((stage, idx) => {
              // Calculate width percentage relative to stage 0
              const maxCount = funnelStages[0].count || 1;
              const pctWidth = Math.max((stage.count / maxCount) * 100, 8); // minimum width for visuals
              
              return (
                <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem' }}>
                    <span style={{ fontWeight: 500, color: 'var(--text-secondary)' }}>{stage.label}</span>
                    <strong style={{ color: 'var(--text-primary)' }}>{stage.count} roles</strong>
                  </div>
                  <div style={{ background: 'var(--bg-secondary)', height: '24px', borderRadius: '4px', overflow: 'hidden', position: 'relative' }}>
                    <div style={{
                      background: 'var(--primary-glow)',
                      borderRight: '3px solid var(--primary-color)',
                      width: `${pctWidth}%`,
                      height: '100%',
                      borderRadius: '4px',
                      transition: 'width 0.6s cubic-bezier(0.16, 1, 0.3, 1)'
                    }}></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Donut Chart Industry distribution + statistics cards */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '24px', alignItems: 'center' }}>
        {/* Industry Distribution Donut */}
        <div className="glass-panel" style={{ padding: '24px', background: 'var(--bg-card)', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 600, width: '100%', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <PieChart size={18} className="text-indigo-400" /> Industry Targeting
          </h3>

          <div style={{ display: 'flex', alignItems: 'center', gap: '32px', flexWrap: 'wrap', justifyContent: 'center' }}>
            <svg width="150" height="150" viewBox="0 0 150 150">
              <circle cx="75" cy="75" r="60" fill="none" stroke="var(--bg-secondary)" strokeWidth="16" />
              {donutSegments.map((seg, idx) => (
                <circle
                  key={idx}
                  cx="75"
                  cy="75"
                  r={seg.radius}
                  fill="none"
                  stroke={seg.color}
                  strokeWidth="16"
                  strokeDasharray={seg.strokeDash}
                  strokeDashoffset={seg.strokeOffset}
                  transform="rotate(-90 75 75)"
                  style={{ transition: 'stroke-dashoffset 0.8s ease' }}
                />
              ))}
            </svg>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {donutData.map((item, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem' }}>
                  <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: item.color }}></div>
                  <span style={{ color: 'var(--text-secondary)' }}>{item.label}</span>
                  <strong style={{ color: 'var(--text-primary)' }}>{item.pct}%</strong>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Summary performance cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '16px'
        }}>
          <div className="glass-panel" style={{ padding: '20px', background: 'var(--bg-card)' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Interview Call Rate</span>
            <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--warning)', marginTop: '4px' }}>
              {applications.length ? Math.round((applications.filter(a => a.status === 'interviewing' || a.status === 'offer').length / applications.length) * 100) : 0}%
            </div>
            <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '4px' }}>Percentage of tracked jobs yielding interview callback requests.</p>
          </div>

          <div className="glass-panel" style={{ padding: '20px', background: 'var(--bg-card)' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Offers Secured</span>
            <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--success)', marginTop: '4px' }}>
              {applications.filter(a => a.status === 'offer').length} Offers
            </div>
            <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '4px' }}>Formal employer contracts logged within tracker pipelines.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

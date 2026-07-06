import React, { useState } from 'react';
import { 
  Sparkles, 
  GitBranch, 
  Terminal, 
  Award, 
  Play
} from 'lucide-react';

export const FutureVision: React.FC = () => {
  const [selectedSim, setSelectedSim] = useState<'cloud' | 'ai' | 'management'>('cloud');
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulationResult, setSimulationResult] = useState<{
    salaryChange: string;
    hiringSpeed: string;
    newRoles: string[];
    riskFactor: string;
  } | null>(null);

  const [showXai, setShowXai] = useState(false);

  const runSimulation = () => {
    setIsSimulating(true);
    setSimulationResult(null);

    setTimeout(() => {
      setIsSimulating(false);
      if (selectedSim === 'cloud') {
        setSimulationResult({
          salaryChange: "+$18,000 (Market Avg Increase)",
          hiringSpeed: "1.4x faster callback rates",
          newRoles: ["Cloud Frontend Dev", "Solutions Web Engineer", "DevOps Integrator"],
          riskFactor: "Low (High industry demand)"
        });
      } else if (selectedSim === 'ai') {
        setSimulationResult({
          salaryChange: "+$32,000 (Emerging Tech premium)",
          hiringSpeed: "2.1x faster callback rates",
          newRoles: ["AI Application Developer", "Prompt Engineer", "Cognitive UI Engineer"],
          riskFactor: "Medium (Requires solid math foundations)"
        });
      } else {
        setSimulationResult({
          salaryChange: "+$22,000 (Leadership premium)",
          hiringSpeed: "1.2x faster callback rates",
          newRoles: ["Engineering Tech Lead", "Product Developer Manager", "Scrum Scrummaster"],
          riskFactor: "Low (Stable corporate demand)"
        });
      }
    }, 1500);
  };

  const agentLogs = [
    { name: "Resume Agent", msg: "Scanning GitHub commits... Extracted 3 new Go crawlers. Auto-matching profile weights.", time: "1 sec ago" },
    { name: "Salary Negotiation Agent", msg: "Cross-referencing Stripe SF remote base bands. Recommendation: Counter base by 8.5%.", time: "12 secs ago" },
    { name: "Learning Agent", msg: "Detected new Next.js 16 updates. Enqueuing Server Actions modules into Week 2 roadmap.", time: "30 secs ago" },
    { name: "Recruiter Agent", msg: "Predicting Vercel hiring review profile score: 92% confidence level in first stage.", time: "1 min ago" }
  ];

  const xaiNodes = [
    { title: "Node 1: Raw Vector Parser", desc: "Reads document string tokens, maps certifications and projects weights.", weight: "Weight: 30%" },
    { title: "Node 2: BigQuery Market Trends", desc: "Integrates standard salary values and hiring ratios in regional areas.", weight: "Weight: 45%" },
    { title: "Node 3: Gemini Cognitive Matching", desc: "Translates unstructured descriptions to core job tasks context.", weight: "Weight: 25%" }
  ];

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      {/* Title Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '4px' }}>5–10 Year Companion Vision</h2>
          <p style={{ color: 'var(--text-secondary)' }}>A preview of the next-generation autonomous career companion architecture.</p>
        </div>
        <span className="badge badge-secondary" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
          <Sparkles size={12} /> Lifelong Agentic Twin
        </span>
      </div>

      {/* Simulator Workspace */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '24px', alignItems: 'stretch' }}>
        {/* Left: Twin Simulator */}
        <div className="glass-panel" style={{ padding: '28px', background: 'var(--bg-card)', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div>
            <h3 style={{ fontSize: '1.15rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <GitBranch size={18} className="text-indigo-400" /> AI Career Twin Simulator
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '2px' }}>
              Select a simulated career decision. Our autonomous twin model maps outcomes based on regional data trends.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <label style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Simulate Decision Option:</label>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                padding: '12px',
                background: 'var(--bg-secondary)',
                borderRadius: '8px',
                border: selectedSim === 'cloud' ? '1px solid var(--primary-color)' : '1px solid var(--border-color)',
                cursor: 'pointer',
                fontSize: '0.85rem'
              }}>
                <input 
                  type="radio" 
                  name="simOption" 
                  checked={selectedSim === 'cloud'} 
                  onChange={() => setSelectedSim('cloud')} 
                />
                <div>
                  <strong>"Spend 6 months learning Cloud Architectures (AWS, Terraform)"</strong>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>Adds infrastructure skills to the web engineer baseline.</div>
                </div>
              </label>

              <label style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                padding: '12px',
                background: 'var(--bg-secondary)',
                borderRadius: '8px',
                border: selectedSim === 'ai' ? '1px solid var(--primary-color)' : '1px solid var(--border-color)',
                cursor: 'pointer',
                fontSize: '0.85rem'
              }}>
                <input 
                  type="radio" 
                  name="simOption" 
                  checked={selectedSim === 'ai'} 
                  onChange={() => setSelectedSim('ai')} 
                />
                <div>
                  <strong>"Transition from Frontend to AI Application Engineering"</strong>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>Incorporates prompt design and vector cache systems.</div>
                </div>
              </label>

              <label style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                padding: '12px',
                background: 'var(--bg-secondary)',
                borderRadius: '8px',
                border: selectedSim === 'management' ? '1px solid var(--primary-color)' : '1px solid var(--border-color)',
                cursor: 'pointer',
                fontSize: '0.85rem'
              }}>
                <input 
                  type="radio" 
                  name="simOption" 
                  checked={selectedSim === 'management'} 
                  onChange={() => setSelectedSim('management')} 
                />
                <div>
                  <strong>"Add Product Management & Agile certifications"</strong>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>Moves engineering credentials closer to management ladders.</div>
                </div>
              </label>
            </div>

            <button 
              className="btn btn-primary" 
              style={{ marginTop: '8px', justifyContent: 'center' }} 
              onClick={runSimulation}
              disabled={isSimulating}
            >
              {isSimulating ? 'Running Twin Simulator...' : 'Run Simulation'} <Play size={14} fill="#ffffff" />
            </button>
          </div>

          {/* Simulation Output */}
          {isSimulating && (
            <div className="shimmer-loading" style={{ height: '80px', borderRadius: '8px' }}></div>
          )}

          {simulationResult && (
            <div style={{
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border-color)',
              borderRadius: 'var(--radius-md)',
              padding: '16px',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
              animation: 'fadeIn 0.3s ease'
            }}>
              <h4 style={{ fontSize: '0.9rem', color: 'var(--primary-color)' }}>Simulated Outcomes Predictions:</h4>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', fontSize: '0.8rem' }}>
                <div>
                  <span style={{ color: 'var(--text-muted)' }}>Salary Projection:</span>
                  <div style={{ fontWeight: 700, color: 'var(--success)' }}>{simulationResult.salaryChange}</div>
                </div>
                <div>
                  <span style={{ color: 'var(--text-muted)' }}>Hiring Speed:</span>
                  <div style={{ fontWeight: 700, color: 'var(--secondary-color)' }}>{simulationResult.hiringSpeed}</div>
                </div>
                <div style={{ gridColumn: 'span 2' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Target Matching Roles:</span>
                  <div style={{ display: 'flex', gap: '6px', marginTop: '4px' }}>
                    {simulationResult.newRoles.map((role, i) => (
                      <span key={i} className="badge badge-primary">{role}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right: Multi Agent Console */}
        <div className="glass-panel" style={{ padding: '28px', background: 'var(--bg-card)', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div>
            <h3 style={{ fontSize: '1.15rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Terminal size={18} className="text-indigo-400" /> Multi-Agent Console Logs
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '2px' }}>
              Diagnostic traces of specialized agents collaborating in the background to supply advice.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', flex: 1, justifyContent: 'center' }}>
            {agentLogs.map((log, i) => (
              <div key={i} style={{
                background: 'var(--bg-secondary)',
                border: '1px solid var(--border-color)',
                borderRadius: '8px',
                padding: '12px',
                display: 'flex',
                flexDirection: 'column',
                gap: '4px'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem' }}>
                  <strong style={{ color: 'var(--primary-color)' }}>{log.name}</strong>
                  <span style={{ color: 'var(--text-muted)' }}>{log.time}</span>
                </div>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-primary)', fontFamily: 'monospace' }}>{log.msg}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Explainable AI Inspector */}
      <div className="glass-panel" style={{ padding: '28px', background: 'var(--bg-card)', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h3 style={{ fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Award size={18} className="text-indigo-400" /> Explainable AI Inspector
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '2px' }}>Click to trace decisions and variables weight parameters behind recommendations.</p>
          </div>
          <button className="btn btn-secondary" onClick={() => setShowXai(!showXai)}>
            {showXai ? 'Hide Trace Map' : 'Launch Trace Map'}
          </button>
        </div>

        {showXai && (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '16px',
            background: 'var(--bg-secondary)',
            padding: '20px',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--border-color)',
            animation: 'fadeIn 0.4s ease'
          }}>
            {xaiNodes.map((node, i) => (
              <div key={i} style={{
                background: 'var(--bg-primary)',
                border: '1px solid var(--border-color)',
                borderRadius: '8px',
                padding: '14px',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <strong style={{ fontSize: '0.8rem', color: 'var(--primary-color)' }}>{node.title}</strong>
                  <span className="badge badge-secondary" style={{ fontSize: '0.65rem' }}>{node.weight}</span>
                </div>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>{node.desc}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

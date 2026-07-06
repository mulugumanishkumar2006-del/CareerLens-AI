import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Sparkles, 
  ArrowRight, 
  FileText, 
  Activity, 
  BookOpen, 
  ChevronDown, 
  Layers, 
  UserCheck, 
  BarChart2, 
  GitBranch, 
  Star 
} from 'lucide-react';

export const LandingPage: React.FC = () => {
  const { setView, login, loadDemo } = useApp();
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const features = [
    {
      icon: <FileText className="text-indigo-400" size={24} />,
      title: "Deep Resume Analysis",
      desc: "Goes beyond simple keyword matching. Extract certifications, achievements, projects, and leadership skills using semantic reasoning."
    },
    {
      icon: <GitBranch className="text-cyan-400" size={24} />,
      title: "Interactive Skill Gap Matrix",
      desc: "Compare your resume alongside target job postings. Understand precisely what technical or soft skills are missing, and bridge the gaps."
    },
    {
      icon: <BookOpen className="text-violet-400" size={24} />,
      title: "AI-Powered Learning Roadmaps",
      desc: "Receive structured, week-by-week roadmaps. Complete recommended modules, code labs, and capstone projects to elevate score levels."
    },
    {
      icon: <UserCheck className="text-emerald-400" size={24} />,
      title: "Interview Readiness Simulator",
      desc: "Generate technical, coding, and behavioral questions derived directly from your resume context and target company roles."
    },
    {
      icon: <BarChart2 className="text-amber-400" size={24} />,
      title: "Salary & Career Insight Engines",
      desc: "Predict job success probability, salary bands, promotion timelines, and explore alternative growing career routes."
    },
    {
      icon: <Activity className="text-pink-400" size={24} />,
      title: "Dynamic Application Kanban",
      desc: "Organize applications from saved to interviewing and offers in a visual grid, integrated with calendar notifications."
    }
  ];

  const steps = [
    { number: "01", title: "Create Profile", desc: "Sign up and set your long-term career goals and industry preferences." },
    { number: "02", title: "Upload Resume", desc: "Drop your PDF or Word document to trigger our Gemini parsing engine." },
    { number: "03", title: "Paste Job Link/Description", desc: "Provide details of the role you are targeting to activate matching algorithms." },
    { number: "04", title: "Explore Insights & Roadmaps", desc: "Unlock interview preparations, tailored training steps, and draft key career files." }
  ];

  const faqs = [
    {
      q: "How does the matching engine calculate the scores?",
      a: "CareerLens AI uses a combination of structural parsing and semantic vector similarities. It doesn't just look for exact word matches; it understands context. For example, it maps 'built cloud data pipeline' to 'AWS data engineering' capacity, evaluating experience level, tools, and technical relevance."
    },
    {
      q: "Can I use the platform for multiple different job targets?",
      a: "Absolutely! You can upload a resume and match it against any number of distinct job descriptions. The analysis dashboard will dynamically update scores, skill gap matrices, and generate custom-tailored learning pathways for each role."
    },
    {
      q: "Is CareerLens AI suitable for career changers?",
      a: "Yes! In fact, it is exceptionally valuable for career switchers. The match engine points out transferable skills, while the AI Roadmap Generator creates custom week-by-week instructions specifically to bridge the technical competencies you lack for your new target field."
    },
    {
      q: "How does the Gemini Chat Assistant help me?",
      a: "The floating Gemini assistant has access to your active resume analysis. It can rewrite specific resume bullet points using results-focused metrics, generate customized cold emails, draft cover letters, or suggest specific projects to showcase your skills."
    }
  ];

  const techStack = [
    { name: "Gemini 1.5 Pro / Flash", role: "Resume Parsing, Skills Analysis, Document Writing, & Chat Assistant" },
    { name: "BigQuery", role: "Aggregating labor market trends, skill demands, and salary predictions" },
    { name: "Cloud Storage", role: "Secured PDF/Docx storage with end-to-end user privacy controls" },
    { name: "Looker Engine", role: "Interactive analytics dashboards tracking growth metrics and pipelines" }
  ];

  const handleDemoClick = () => {
    login("Demo User", "demo@careerlens.ai");
    loadDemo("software_engineer");
  };

  return (
    <div style={{ position: 'relative', width: '100%', overflowX: 'hidden' }}>
      {/* Background decorations */}
      <div className="glowing-grid"></div>
      <div className="glow-orb orb-primary"></div>
      <div className="glow-orb orb-secondary"></div>

      {/* Landing Nav */}
      <nav style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '16px 40px',
        background: 'rgba(9, 10, 15, 0.7)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--border-color)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{
            background: 'linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color) 100%)',
            width: '32px',
            height: '32px',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontWeight: 'bold'
          }}>
            CL
          </div>
          <span style={{ fontSize: '1.25rem', fontWeight: 700, letterSpacing: '-0.5px', fontFamily: 'var(--font-heading)' }}>
            CareerLens <span style={{ color: 'var(--primary-color)' }}>AI</span>
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <button className="btn btn-ghost" onClick={() => setView('auth')}>Sign In</button>
          <button className="btn btn-primary" onClick={() => setView('auth')}>
            Get Started <ArrowRight size={16} />
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <header style={{
        padding: '100px 20px 80px',
        textAlign: 'center',
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '24px',
        position: 'relative',
        zIndex: 10
      }}>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          padding: '6px 12px',
          borderRadius: '20px',
          background: 'var(--primary-glow)',
          border: '1px solid rgba(99, 102, 241, 0.2)',
          color: 'var(--primary-color)',
          fontSize: '0.85rem',
          fontWeight: 600
        }}>
          <Sparkles size={14} /> Next-Gen AI Career Advisor
        </div>
        
        <h1 style={{
          fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
          lineHeight: 1.1,
          fontWeight: 800,
          background: 'linear-gradient(135deg, var(--text-primary) 30%, var(--primary-color) 70%, var(--secondary-color) 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          maxWidth: '900px',
          margin: '0 auto'
        }}>
          Your Personal Career Decision Intelligence Platform.
        </h1>

        <p style={{
          fontSize: 'clamp(1rem, 2vw, 1.25rem)',
          color: 'var(--text-secondary)',
          maxWidth: '650px',
          margin: '0 auto',
          lineHeight: 1.6
        }}>
          Upload your resume and paste a job description. Analyze key skill gaps, predict hiring alignment, and build personalized roadmaps immediately.
        </p>

        <div style={{ display: 'flex', gap: '16px', marginTop: '12px', flexWrap: 'wrap', justifyContent: 'center' }}>
          <button className="btn btn-primary" style={{ padding: '14px 28px', fontSize: '1rem' }} onClick={() => setView('auth')}>
            Analyze Resume <ArrowRight size={18} />
          </button>
          <button className="btn btn-secondary" style={{ padding: '14px 28px', fontSize: '1rem' }} onClick={handleDemoClick}>
            Try Demo Case
          </button>
        </div>

        {/* Hero Interactive Card Mockup */}
        <div className="glass-panel" style={{
          marginTop: '60px',
          width: '100%',
          maxWidth: '950px',
          padding: '24px',
          textAlign: 'left',
          display: 'grid',
          gridTemplateColumns: '1.2fr 1fr',
          gap: '24px'
        }}>
          <div>
            <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ff5f56' }}></div>
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ffbd2e' }}></div>
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#27c93f' }}></div>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginLeft: '8px' }}>careerlens-analyzer.ai</span>
            </div>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '8px' }}>Alex Rivera</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '16px' }}>Target: Software Engineer @ Vercel Innovations</p>
            
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '20px' }}>
              <span className="badge badge-success">78% Match</span>
              <span className="badge badge-primary">82% Tech Score</span>
              <span className="badge badge-secondary">80 ATS Score</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                <span>Skill Alignment</span>
                <span>80%</span>
              </div>
              <div style={{ background: 'var(--bg-secondary)', height: '6px', borderRadius: '3px' }}>
                <div style={{ background: 'var(--primary-color)', width: '80%', height: '100%', borderRadius: '3px' }}></div>
              </div>
            </div>
          </div>

          <div style={{
            background: 'var(--bg-secondary)',
            borderRadius: 'var(--radius-md)',
            padding: '20px',
            border: '1px solid var(--border-color)',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px'
          }}>
            <h4 style={{ fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Sparkles size={16} className="text-indigo-400" /> AI Priority Roadmap
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.8rem' }}>
              <div style={{ padding: '8px 12px', background: 'var(--bg-primary)', borderRadius: '6px', borderLeft: '3px solid var(--primary-color)' }}>
                <strong>Week 1: Next.js App Router</strong>
                <div style={{ color: 'var(--text-muted)' }}>Focus on RSCs and Client components hydration</div>
              </div>
              <div style={{ padding: '8px 12px', background: 'var(--bg-primary)', borderRadius: '6px', borderLeft: '3px solid var(--secondary-color)' }}>
                <strong>Week 2: Tailwind Utility Classes</strong>
                <div style={{ color: 'var(--text-muted)' }}>Implement fluid design tokens and grids</div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Features Grid */}
      <section style={{ padding: '80px 20px', background: 'var(--bg-secondary)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontSize: '2rem', marginBottom: '16px' }}>Intelligent Decision Capabilities</h2>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
              A suite of advanced features built to convert simple resume uploads into holistic career action engines.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '24px'
          }}>
            {features.map((f, i) => (
              <div key={i} className="glass-panel" style={{ padding: '32px', background: 'var(--bg-card)' }}>
                <div style={{
                  background: 'var(--bg-secondary)',
                  width: '48px',
                  height: '48px',
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '20px',
                  border: '1px solid var(--border-color)'
                }}>
                  {f.icon}
                </div>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '10px' }}>{f.title}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section style={{ padding: '80px 20px', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 style={{ fontSize: '2rem', marginBottom: '16px' }}>How it Works</h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
            Transform your career search in four simple stages.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '24px',
          position: 'relative'
        }}>
          {steps.map((s, i) => (
            <div key={i} className="glass-panel" style={{ padding: '24px', position: 'relative' }}>
              <div style={{
                fontSize: '2.5rem',
                fontWeight: 800,
                color: 'var(--primary-glow)',
                lineHeight: 1,
                marginBottom: '16px'
              }}>{s.number}</div>
              <h3 style={{ fontSize: '1.1rem', marginBottom: '8px' }}>{s.title}</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: 1.5 }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Technology Integration */}
      <section style={{ padding: '80px 20px', background: 'var(--bg-secondary)' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 12px', borderRadius: '20px', background: 'var(--bg-tertiary)', fontSize: '0.85rem', fontWeight: 600, marginBottom: '16px' }}>
            <Layers size={14} /> Production Architecture
          </div>
          <h2 style={{ fontSize: '2rem', marginBottom: '16px' }}>Powered by Google Cloud</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '40px', maxWidth: '650px', margin: '0 auto' }}>
            CareerLens AI scales on Google Cloud infrastructure to parse documents, cache vector databases, and render real-time visualizations securely.
          </p>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '20px',
            textAlign: 'left'
          }}>
            {techStack.map((tech, idx) => (
              <div key={idx} style={{
                background: 'var(--bg-primary)',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius-md)',
                padding: '20px'
              }}>
                <h4 style={{ color: 'var(--primary-color)', fontSize: '1rem', marginBottom: '8px' }}>{tech.name}</h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', lineHeight: 1.5 }}>{tech.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mock Testimonials */}
      <section style={{ padding: '80px 20px', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h2 style={{ fontSize: '2rem', marginBottom: '16px' }}>What Candidates Say</h2>
          <p style={{ color: 'var(--text-secondary)' }}>Loved by students, developers, and career switchers.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
          <div className="glass-panel" style={{ padding: '24px' }}>
            <div style={{ display: 'flex', gap: '2px', color: '#fbbf24', marginBottom: '12px' }}>
              <Star size={16} fill="#fbbf24" /><Star size={16} fill="#fbbf24" /><Star size={16} fill="#fbbf24" /><Star size={16} fill="#fbbf24" /><Star size={16} fill="#fbbf24" />
            </div>
            <p style={{ fontSize: '0.9rem', fontStyle: 'italic', marginBottom: '16px', color: 'var(--text-secondary)' }}>
              "The roadmap took the guesswork out of my interview preparation. I focused exactly on the Docker and Next.js topics I was weak in, and got the offer at Vercel Innovations!"
            </p>
            <strong>Marcus Chen</strong>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Software Engineer I</div>
          </div>
          <div className="glass-panel" style={{ padding: '24px' }}>
            <div style={{ display: 'flex', gap: '2px', color: '#fbbf24', marginBottom: '12px' }}>
              <Star size={16} fill="#fbbf24" /><Star size={16} fill="#fbbf24" /><Star size={16} fill="#fbbf24" /><Star size={16} fill="#fbbf24" /><Star size={16} fill="#fbbf24" />
            </div>
            <p style={{ fontSize: '0.9rem', fontStyle: 'italic', marginBottom: '16px', color: 'var(--text-secondary)' }}>
              "As a PM transitioning from marketing, my resume match scores were very low. CareerLens AI showed me transferable skills and wrote a cover letter emphasizing my analytics metrics."
            </p>
            <strong>Sarah Jenkins</strong>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Associate Product Manager</div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section style={{ padding: '80px 20px', background: 'var(--bg-secondary)' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontSize: '2rem', marginBottom: '16px' }}>Frequently Asked Questions</h2>
            <p style={{ color: 'var(--text-secondary)' }}>Everything you need to know about the platform.</p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {faqs.map((f, i) => (
              <div key={i} className="glass-panel" style={{ padding: '20px', cursor: 'pointer', background: 'var(--bg-card)' }} onClick={() => setActiveFaq(activeFaq === i ? null : i)}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h3 style={{ fontSize: '1.05rem', fontWeight: 600 }}>{f.q}</h3>
                  <ChevronDown size={18} style={{
                    transform: activeFaq === i ? 'rotate(180deg)' : 'rotate(0deg)',
                    transition: 'transform 0.2s ease',
                    color: 'var(--text-muted)'
                  }} />
                </div>
                {activeFaq === i && (
                  <p style={{ marginTop: '12px', color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6, animation: 'fadeIn 0.3s ease' }}>
                    {f.a}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        padding: '60px 40px 40px',
        borderTop: '1px solid var(--border-color)',
        display: 'flex',
        flexDirection: 'column',
        gap: '40px',
        maxWidth: '1200px',
        margin: '0 auto',
        position: 'relative',
        zIndex: 10
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '40px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
              <div style={{
                background: 'linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color) 100%)',
                width: '24px',
                height: '24px',
                borderRadius: '6px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: '0.75rem',
                fontWeight: 'bold'
              }}>CL</div>
              <strong style={{ fontSize: '1.1rem' }}>CareerLens AI</strong>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', maxWidth: '280px', lineHeight: 1.5 }}>
              Your Personal Career Decision Intelligence Platform. Making career navigation quantitative and AI-optimized.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '60px', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.85rem' }}>
              <strong style={{ color: 'var(--text-primary)' }}>Platform</strong>
              <span style={{ color: 'var(--text-muted)', cursor: 'pointer' }} onClick={() => setView('auth')}>Resume Analysis</span>
              <span style={{ color: 'var(--text-muted)', cursor: 'pointer' }} onClick={() => setView('auth')}>Interview Prep</span>
              <span style={{ color: 'var(--text-muted)', cursor: 'pointer' }} onClick={() => setView('auth')}>Roadmap Builder</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.85rem' }}>
              <strong style={{ color: 'var(--text-primary)' }}>Architecture</strong>
              <span style={{ color: 'var(--text-muted)' }}>Google Gemini API</span>
              <span style={{ color: 'var(--text-muted)' }}>BigQuery Analytics</span>
              <span style={{ color: 'var(--text-muted)' }}>Looker Dashboarding</span>
            </div>
          </div>
        </div>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          borderTop: '1px solid var(--border-color)',
          paddingTop: '20px',
          fontSize: '0.75rem',
          color: 'var(--text-muted)'
        }}>
          <span>&copy; {new Date().getFullYear()} CareerLens AI. All rights reserved.</span>
          <div style={{ display: 'flex', gap: '16px' }}>
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

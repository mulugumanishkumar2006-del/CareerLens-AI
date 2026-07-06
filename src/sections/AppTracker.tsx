import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import type { Application } from '../context/AppContext';
import { 
  Plus, 
  MapPin, 
  DollarSign, 
  Calendar as CalendarIcon, 
  Trash2, 
  Grid
} from 'lucide-react';

export const AppTracker: React.FC = () => {
  const { applications, addApplication, updateApplicationStatus, deleteApplication } = useApp();
  const [activeTab, setActiveTab] = useState<'kanban' | 'calendar'>('kanban');
  const [showAddForm, setShowAddForm] = useState(false);

  // Form states
  const [company, setCompany] = useState('');
  const [role, setRole] = useState('');
  const [status, setStatus] = useState<Application['status']>('wishlist');
  const [date, setDate] = useState('');
  const [salary, setSalary] = useState('');
  const [location, setLocation] = useState('');
  const [notes, setNotes] = useState('');

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!company || !role) return;

    addApplication({
      company,
      role,
      status,
      date: date || new Date().toISOString().split('T')[0],
      salary,
      location,
      notes
    });

    // Reset Form
    setCompany('');
    setRole('');
    setStatus('wishlist');
    setDate('');
    setSalary('');
    setLocation('');
    setNotes('');
    setShowAddForm(false);
  };

  const columns: Array<{ key: Application['status']; label: string; color: string }> = [
    { key: 'wishlist', label: 'Wishlist', color: 'var(--text-muted)' },
    { key: 'applied', label: 'Applied', color: 'var(--primary-light)' },
    { key: 'interviewing', label: 'Interviewing', color: 'var(--warning)' },
    { key: 'offer', label: 'Offer Received', color: 'var(--success)' },
    { key: 'rejected', label: 'Rejected', color: 'var(--danger)' }
  ];

  // Calendar calculations (July 2026)
  const daysInMonth = 31;
  const startDayOffset = 3; // July 1st, 2026 is Wednesday (offset 3 for Sun-start calendar)
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  // Check if a day has interviews
  const getInterviewsForDay = (dayNum: number) => {
    const formattedDay = `2026-07-${dayNum.toString().padStart(2, '0')}`;
    return applications.filter(app => app.date === formattedDay && app.status === 'interviewing');
  };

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
          <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '4px' }}>Application Tracker</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Monitor and organize your job applications, interviews, and offers in one visual workspace.</p>
        </div>

        <div style={{ display: 'flex', gap: '12px' }}>
          <div style={{
            background: 'var(--bg-primary)',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border-color)',
            padding: '4px',
            display: 'flex',
            gap: '2px'
          }}>
            <button 
              className="btn btn-ghost" 
              onClick={() => setActiveTab('kanban')}
              style={{
                padding: '6px 12px',
                fontSize: '0.8rem',
                background: activeTab === 'kanban' ? 'var(--bg-secondary)' : 'transparent',
                fontWeight: activeTab === 'kanban' ? 700 : 500
              }}
            >
              <Grid size={14} /> Board
            </button>
            <button 
              className="btn btn-ghost" 
              onClick={() => setActiveTab('calendar')}
              style={{
                padding: '6px 12px',
                fontSize: '0.8rem',
                background: activeTab === 'calendar' ? 'var(--bg-secondary)' : 'transparent',
                fontWeight: activeTab === 'calendar' ? 700 : 500
              }}
            >
              <CalendarIcon size={14} /> Calendar
            </button>
          </div>

          <button className="btn btn-primary" onClick={() => setShowAddForm(!showAddForm)}>
            <Plus size={16} /> Add Application
          </button>
        </div>
      </div>

      {/* Add Application Form Dropdown */}
      {showAddForm && (
        <div className="glass-panel" style={{ padding: '24px', background: 'var(--bg-card)', animation: 'fadeIn 0.3s ease' }}>
          <h3 style={{ fontSize: '1.1rem', marginBottom: '16px' }}>New Job Application</h3>
          <form onSubmit={handleAddSubmit} style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Company Name</label>
              <input 
                type="text" 
                placeholder="e.g. Stripe" 
                className="form-input"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                required
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Role / Title</label>
              <input 
                type="text" 
                placeholder="e.g. Frontend Engineer" 
                className="form-input"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                required
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Status</label>
              <select 
                className="form-input"
                value={status}
                onChange={(e) => setStatus(e.target.value as Application['status'])}
              >
                <option value="wishlist">Wishlist</option>
                <option value="applied">Applied</option>
                <option value="interviewing">Interviewing</option>
                <option value="offer">Offer Received</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Log Date</label>
              <input 
                type="date" 
                className="form-input"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Salary Range (Optional)</label>
              <input 
                type="text" 
                placeholder="e.g. $120,000" 
                className="form-input"
                value={salary}
                onChange={(e) => setSalary(e.target.value)}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Location (Optional)</label>
              <input 
                type="text" 
                placeholder="e.g. Remote / New York" 
                className="form-input"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', gridColumn: 'span 3' }}>
              <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Application Notes / Reminders</label>
              <textarea 
                placeholder="Key research, interview schedules, referral contacts, or requirements highlights..." 
                className="form-input"
                style={{ height: '70px', resize: 'none' }}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>
            <div style={{ gridColumn: 'span 3', display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '4px' }}>
              <button type="button" className="btn btn-secondary" onClick={() => setShowAddForm(false)}>Cancel</button>
              <button type="submit" className="btn btn-primary">Save to Tracker</button>
            </div>
          </form>
        </div>
      )}

      {/* Kanban Board View */}
      {activeTab === 'kanban' ? (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(5, 1fr)',
          gap: '16px',
          alignItems: 'flex-start',
          overflowX: 'auto',
          paddingBottom: '20px'
        }}>
          {columns.map(col => {
            const colApps = applications.filter(app => app.status === col.key);
            
            return (
              <div key={col.key} style={{
                background: 'var(--bg-secondary)',
                borderRadius: 'var(--radius-lg)',
                padding: '16px',
                border: '1px solid var(--border-color)',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                minHeight: '400px'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: '10px' }}>
                  <span style={{ fontSize: '0.85rem', fontWeight: 700, color: col.color, display: 'flex', alignItems: 'center', gap: '6px' }}>
                    {col.label}
                  </span>
                  <span className="badge badge-secondary" style={{ padding: '2px 6px', fontSize: '0.65rem' }}>{colApps.length}</span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {colApps.map(app => (
                    <div key={app.id} className="glass-panel" style={{
                      padding: '16px',
                      background: 'var(--bg-card)',
                      borderRadius: 'var(--radius-md)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '8px',
                      cursor: 'pointer'
                    }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <div>
                          <strong style={{ fontSize: '0.9rem', display: 'block', color: 'var(--text-primary)' }}>{app.role}</strong>
                          <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{app.company}</span>
                        </div>
                        <button 
                          onClick={() => deleteApplication(app.id)}
                          style={{
                            background: 'transparent',
                            border: 'none',
                            color: 'var(--text-muted)',
                            cursor: 'pointer',
                            padding: '2px'
                          }}
                          onMouseEnter={(e) => e.currentTarget.style.color = 'var(--danger)'}
                          onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-muted)'}
                          title="Delete application"
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>

                      {app.location && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                          <MapPin size={10} /> {app.location}
                        </div>
                      )}

                      {app.salary && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                          <DollarSign size={10} /> {app.salary}
                        </div>
                      )}

                      {/* Quick shifting selector */}
                      <div style={{ 
                        borderTop: '1px solid var(--border-color)', 
                        paddingTop: '8px', 
                        marginTop: '4px',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                      }}>
                        <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>Move Status:</span>
                        <select 
                          value={app.status}
                          onChange={(e) => updateApplicationStatus(app.id, e.target.value as Application['status'])}
                          style={{
                            fontSize: '0.65rem',
                            background: 'var(--bg-secondary)',
                            border: 'none',
                            color: 'var(--text-primary)',
                            padding: '2px 4px',
                            borderRadius: '3px',
                            cursor: 'pointer'
                          }}
                        >
                          <option value="wishlist">Wishlist</option>
                          <option value="applied">Applied</option>
                          <option value="interviewing">Interviewing</option>
                          <option value="offer">Offer</option>
                          <option value="rejected">Rejected</option>
                        </select>
                      </div>
                    </div>
                  ))}
                  {colApps.length === 0 && (
                    <div style={{
                      textAlign: 'center',
                      color: 'var(--text-muted)',
                      fontSize: '0.75rem',
                      padding: '24px 0',
                      border: '1px dashed var(--border-color)',
                      borderRadius: 'var(--radius-md)'
                    }}>
                      No jobs listed
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Calendar View (July 2026) */
        <div className="glass-panel" style={{ padding: '24px', background: 'var(--bg-card)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 600 }}>July 2026</h3>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Click highlighted dates to view scheduled interviews</span>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(7, 1fr)',
            gap: '8px',
            textAlign: 'center'
          }}>
            {/* Week Headers */}
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
              <div key={day} style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)', paddingBottom: '8px' }}>
                {day}
              </div>
            ))}

            {/* Empty Offset cells */}
            {Array.from({ length: startDayOffset }).map((_, idx) => (
              <div key={idx} style={{ aspectRatio: '1', opacity: 0.1 }}></div>
            ))}

            {/* Actual Month Days */}
            {days.map(dayNum => {
              const dayInterviews = getInterviewsForDay(dayNum);
              const hasInterview = dayInterviews.length > 0;
              
              return (
                <div 
                  key={dayNum} 
                  style={{
                    aspectRatio: '1',
                    borderRadius: 'var(--radius-sm)',
                    background: hasInterview ? 'var(--warning-glow)' : 'var(--bg-secondary)',
                    border: hasInterview ? '1px solid var(--warning)' : '1px solid var(--border-color)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    padding: '8px',
                    textAlign: 'left',
                    position: 'relative'
                  }}
                  title={hasInterview ? `${dayInterviews[0].company} - ${dayInterviews[0].role} Interview` : undefined}
                >
                  <span style={{ 
                    fontSize: '0.8rem', 
                    fontWeight: 700,
                    color: hasInterview ? 'var(--warning)' : 'var(--text-primary)'
                  }}>{dayNum}</span>
                  
                  {hasInterview && (
                    <div style={{
                      fontSize: '0.65rem',
                      background: 'var(--warning)',
                      color: '#ffffff',
                      padding: '2px 4px',
                      borderRadius: '3px',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                      fontWeight: 600
                    }}>
                      {dayInterviews[0].company}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

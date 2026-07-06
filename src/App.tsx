import React, { useState } from 'react';
import { useApp } from './context/AppContext';
import type { ViewType } from './context/AppContext';
import { LandingPage } from './sections/LandingPage';
import { Auth } from './sections/Auth';
import { Dashboard } from './sections/Dashboard';
import { MatchEngine } from './sections/MatchEngine';
import { Roadmap } from './sections/Roadmap';
import { InterviewPrep } from './sections/InterviewPrep';
import { DocumentGen } from './sections/DocumentGen';
import { AppTracker } from './sections/AppTracker';
import { Analytics } from './sections/Analytics';
import { Profile } from './sections/Profile';
import { Settings } from './sections/Settings';
import { AdminPanel } from './sections/AdminPanel';
import { FutureVision } from './sections/FutureVision';
import { AIChatAssistant } from './components/AIChatAssistant';

import { 
  Grid, 
  GitBranch, 
  BookOpen, 
  UserCheck, 
  FileText, 
  Activity, 
  BarChart2, 
  User, 
  Settings as SettingsIcon, 
  Database, 
  Sparkles,
  Search,
  Bell,
  Sun,
  Moon,
  LogOut,
  ChevronRight,
  Menu
} from 'lucide-react';

export const App: React.FC = () => {
  const { 
    view, 
    setView, 
    logout, 
    theme, 
    toggleTheme, 
    notifications, 
    markNotificationRead, 
    markAllNotificationsRead,
    analysisResult
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [showSearchDropdown, setShowSearchDropdown] = useState(false);
  const [showNotifDropdown, setShowNotifDropdown] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Global search indices data
  const SEARCH_ITEMS = [
    { text: "Next.js App Router (Roadmap)", view: "roadmap" as ViewType },
    { text: "Docker Containers (Roadmap)", view: "roadmap" as ViewType },
    { text: "Stripe Innovations (Applications)", view: "tracker" as ViewType },
    { text: "Vercel Innovations (Applications)", view: "tracker" as ViewType },
    { text: "Lighthouse Performance (Roadmap)", view: "roadmap" as ViewType },
    { text: "Technical Interview Strategy (Coach)", view: "interview-prep" as ViewType },
    { text: "Behavioral Star Questions (Coach)", view: "interview-prep" as ViewType },
    { text: "Draft Cover Letters (Doc Generator)", view: "document-gen" as ViewType }
  ];

  const filteredSearch = SEARCH_ITEMS.filter(item => 
    item.text.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSearchSelect = (targetView: ViewType) => {
    setView(targetView);
    setSearchQuery('');
    setShowSearchDropdown(false);
  };

  const handleSearchKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && filteredSearch.length > 0) {
      handleSearchSelect(filteredSearch[0].view);
    }
  };

  // Notification count
  const unreadNotifCount = notifications.filter(n => !n.read).length;

  // Render view
  const renderActiveView = () => {
    switch (view) {
      case 'dashboard': return <Dashboard />;
      case 'match-engine': return <MatchEngine />;
      case 'roadmap': return <Roadmap />;
      case 'interview-prep': return <InterviewPrep />;
      case 'document-gen': return <DocumentGen />;
      case 'tracker': return <AppTracker />;
      case 'analytics': return <Analytics />;
      case 'profile': return <Profile />;
      case 'settings': return <Settings />;
      case 'admin': return <AdminPanel />;
      case 'future-vision': return <FutureVision />;
      default: return <Dashboard />;
    }
  };

  // Nav configurations
  const menuItems = [
    { view: 'dashboard' as ViewType, label: 'Dashboard', icon: <Grid size={18} /> },
    { view: 'match-engine' as ViewType, label: 'Match Engine', icon: <GitBranch size={18} />, requiresAnalysis: true },
    { view: 'roadmap' as ViewType, label: 'Learning Roadmap', icon: <BookOpen size={18} />, requiresAnalysis: true },
    { view: 'interview-prep' as ViewType, label: 'Interview Coach', icon: <UserCheck size={18} />, requiresAnalysis: true },
    { view: 'document-gen' as ViewType, label: 'Document Gen', icon: <FileText size={18} />, requiresAnalysis: true },
    { view: 'tracker' as ViewType, label: 'App Tracker', icon: <Activity size={18} /> },
    { view: 'analytics' as ViewType, label: 'Analytics Insights', icon: <BarChart2 size={18} />, requiresAnalysis: true },
    { view: 'profile' as ViewType, label: 'My Profile', icon: <User size={18} /> },
    { view: 'settings' as ViewType, label: 'Settings', icon: <SettingsIcon size={18} /> },
    { view: 'admin' as ViewType, label: 'Admin Panel', icon: <Database size={18} /> },
    { view: 'future-vision' as ViewType, label: 'Future Vision', icon: <Sparkles size={18} /> }
  ];

  // If in landing mode
  if (view === 'landing') {
    return <LandingPage />;
  }

  // If in auth mode
  if (view === 'auth') {
    return <Auth />;
  }

  return (
    <div className="app-container" style={{
      gridTemplateColumns: sidebarOpen ? '240px 1fr' : '80px 1fr',
      transition: 'grid-template-columns 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
    }}>
      {/* Background Orbs */}
      <div className="glow-orb orb-primary"></div>
      <div className="glow-orb orb-secondary"></div>

      {/* Sidebar Navigation */}
      <aside style={{
        background: 'var(--bg-secondary)',
        borderRight: '1px solid var(--border-color)',
        padding: '24px 16px',
        display: 'flex',
        flexDirection: 'column',
        gap: '32px',
        zIndex: 40,
        height: '100vh',
        position: 'sticky',
        top: 0
      }}>
        {/* Sidebar Header Title */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 8px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', overflow: 'hidden' }}>
            <div style={{
              background: 'linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color) 100%)',
              minWidth: '28px',
              height: '28px',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontWeight: 'bold',
              fontSize: '0.85rem'
            }}>CL</div>
            {sidebarOpen && (
              <span style={{ fontSize: '1rem', fontWeight: 800, whiteSpace: 'nowrap', fontFamily: 'var(--font-heading)' }}>
                CareerLens <span style={{ color: 'var(--primary-color)' }}>AI</span>
              </span>
            )}
          </div>
          <button 
            className="btn btn-ghost" 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            style={{ padding: '4px', borderRadius: '6px' }}
          >
            <Menu size={16} />
          </button>
        </div>

        {/* Menu Items List */}
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '4px', flex: 1 }}>
          {menuItems.map((item, idx) => {
            const isActive = view === item.view;
            const isDisabled = item.requiresAnalysis && !analysisResult;

            return (
              <button
                key={idx}
                className="btn"
                onClick={() => !isDisabled && setView(item.view)}
                disabled={isDisabled}
                style={{
                  justifyContent: sidebarOpen ? 'flex-start' : 'center',
                  background: isActive ? 'var(--primary-glow)' : 'transparent',
                  color: isDisabled ? 'var(--text-muted)' : isActive ? 'var(--primary-color)' : 'var(--text-secondary)',
                  border: 'none',
                  fontWeight: isActive ? 700 : 500,
                  opacity: isDisabled ? 0.35 : 1,
                  cursor: isDisabled ? 'not-allowed' : 'pointer',
                  padding: '10px 12px',
                  gap: '12px',
                  position: 'relative'
                }}
                title={isDisabled ? "Run analysis first to unlock" : item.label}
              >
                {item.icon}
                {sidebarOpen && <span>{item.label}</span>}
              </button>
            );
          })}
        </nav>

        {/* Sidebar Footer Logout */}
        <button 
          className="btn btn-ghost" 
          onClick={logout}
          style={{
            justifyContent: sidebarOpen ? 'flex-start' : 'center',
            color: 'var(--danger)',
            gap: '12px',
            border: 'none',
            padding: '10px 12px'
          }}
        >
          <LogOut size={18} />
          {sidebarOpen && <span>Sign Out</span>}
        </button>
      </aside>

      {/* Main Workspace Frame */}
      <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', overflowY: 'auto' }}>
        {/* Top Header controls */}
        <header style={{
          position: 'sticky',
          top: 0,
          background: 'rgba(9, 10, 15, 0.4)',
          backdropFilter: 'blur(12px)',
          borderBottom: '1px solid var(--border-color)',
          padding: '16px 40px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          zIndex: 30,
          gap: '20px'
        }}>
          {/* Global Search Bar */}
          <div style={{ position: 'relative', width: '100%', maxWidth: '380px' }}>
            <Search size={16} style={{ position: 'absolute', left: '14px', top: '12px', color: 'var(--text-muted)' }} />
            <input 
              type="text" 
              placeholder="Search skills, roadmaps, questions..." 
              className="form-input"
              style={{ paddingLeft: '40px', paddingTop: '8px', paddingBottom: '8px', borderRadius: '18px' }}
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setShowSearchDropdown(e.target.value.length > 0);
              }}
              onFocus={() => setShowSearchDropdown(searchQuery.length > 0)}
              onBlur={() => setTimeout(() => setShowSearchDropdown(false), 200)}
              onKeyPress={handleSearchKeyPress}
            />

            {/* Search Suggestion Dropdown */}
            {showSearchDropdown && searchQuery && (
              <div className="glass-panel" style={{
                position: 'absolute',
                top: '42px',
                left: 0,
                right: 0,
                background: 'var(--bg-card)',
                borderRadius: 'var(--radius-md)',
                boxShadow: 'var(--shadow-lg)',
                padding: '8px',
                display: 'flex',
                flexDirection: 'column',
                gap: '2px',
                maxHeight: '220px',
                overflowY: 'auto'
              }}>
                {filteredSearch.map((item, idx) => (
                  <div 
                    key={idx}
                    onClick={() => handleSearchSelect(item.view)}
                    style={{
                      padding: '10px 12px',
                      fontSize: '0.8rem',
                      borderRadius: 'var(--radius-sm)',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      color: 'var(--text-primary)'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.background = 'var(--bg-secondary)'}
                    onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                  >
                    <span>{item.text}</span>
                    <ChevronRight size={12} className="text-muted" />
                  </div>
                ))}
                {filteredSearch.length === 0 && (
                  <div style={{ padding: '12px', fontSize: '0.75rem', color: 'var(--text-muted)', textAlign: 'center' }}>
                    No matching records found.
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right Header items */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', position: 'relative' }}>
            {/* Theme Toggle */}
            <button 
              className="btn btn-ghost" 
              onClick={toggleTheme}
              style={{ padding: '8px', borderRadius: '50%' }}
              title="Toggle Theme"
            >
              {theme === 'dark' ? <Sun size={18} className="text-warning" /> : <Moon size={18} />}
            </button>

            {/* Notifications panel */}
            <div style={{ position: 'relative' }}>
              <button 
                className="btn btn-ghost" 
                onClick={() => {
                  setShowNotifDropdown(!showNotifDropdown);
                  setShowSearchDropdown(false);
                }}
                style={{ padding: '8px', borderRadius: '50%', position: 'relative' }}
              >
                <Bell size={18} />
                {unreadNotifCount > 0 && (
                  <span style={{
                    position: 'absolute',
                    top: '2px',
                    right: '2px',
                    background: 'var(--danger)',
                    color: '#ffffff',
                    fontSize: '0.6rem',
                    fontWeight: 'bold',
                    borderRadius: '50%',
                    width: '14px',
                    height: '14px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}>{unreadNotifCount}</span>
                )}
              </button>

              {/* Notification dropdown card */}
              {showNotifDropdown && (
                <div className="glass-panel" style={{
                  position: 'absolute',
                  top: '40px',
                  right: 0,
                  width: '320px',
                  background: 'var(--bg-card)',
                  borderRadius: 'var(--radius-lg)',
                  boxShadow: 'var(--shadow-lg)',
                  padding: '16px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px',
                  animation: 'fadeIn 0.2s ease'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px' }}>
                    <strong style={{ fontSize: '0.85rem' }}>Inbox Notifications</strong>
                    {unreadNotifCount > 0 && (
                      <button 
                        style={{ border: 'none', background: 'transparent', fontSize: '0.7rem', color: 'var(--primary-color)', cursor: 'pointer', fontWeight: 600 }}
                        onClick={markAllNotificationsRead}
                      >
                        Read all
                      </button>
                    )}
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '200px', overflowY: 'auto' }}>
                    {notifications.map((n) => (
                      <div 
                        key={n.id} 
                        onClick={() => markNotificationRead(n.id)}
                        style={{
                          padding: '8px 10px',
                          borderRadius: 'var(--radius-sm)',
                          background: n.read ? 'transparent' : 'var(--bg-secondary)',
                          fontSize: '0.75rem',
                          cursor: 'pointer',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '2px'
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span style={{ fontWeight: n.read ? 400 : 700, color: 'var(--text-primary)' }}>
                            {n.text}
                          </span>
                        </div>
                        <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>{n.time}</span>
                      </div>
                    ))}
                    {notifications.length === 0 && (
                      <div style={{ padding: '16px', fontSize: '0.75rem', color: 'var(--text-muted)', textAlign: 'center' }}>
                        No new messages.
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Profile Avatar Trigger */}
            <div 
              onClick={() => setView('profile')}
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                background: 'var(--bg-secondary)',
                border: '1px solid var(--border-color)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                color: 'var(--text-secondary)'
              }}
            >
              <User size={16} />
            </div>
          </div>
        </header>

        {/* View Routing Render */}
        <main className="main-content">
          {renderActiveView()}
        </main>
      </div>

      {/* Floating Gemini chatbot */}
      <AIChatAssistant />
    </div>
  );
};

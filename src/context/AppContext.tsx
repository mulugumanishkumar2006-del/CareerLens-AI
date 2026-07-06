import React, { createContext, useContext, useState, useEffect } from 'react';
import { analyzeResumeAndJob, DEMO_PRESETS } from '../utils/mockAIEngine';
import type { AnalysisResult } from '../utils/mockAIEngine';

export type ViewType = 
  | 'landing' 
  | 'auth' 
  | 'dashboard' 
  | 'match-engine' 
  | 'roadmap' 
  | 'interview-prep' 
  | 'document-gen' 
  | 'tracker' 
  | 'analytics' 
  | 'profile' 
  | 'settings' 
  | 'admin' 
  | 'future-vision';

export interface User {
  name: string;
  email: string;
}

export interface Application {
  id: string;
  company: string;
  role: string;
  status: 'wishlist' | 'applied' | 'interviewing' | 'offer' | 'rejected';
  date: string;
  notes: string;
  salary?: string;
  location?: string;
}

export interface ChatMessage {
  sender: 'user' | 'gemini';
  text: string;
  timestamp: string;
}

export interface AppNotification {
  id: string;
  text: string;
  time: string;
  read: boolean;
  type: 'learning' | 'deadline' | 'interview' | 'system';
}

interface AppContextType {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  view: ViewType;
  setView: (view: ViewType) => void;
  user: User | null;
  login: (name: string, email: string) => void;
  signup: (name: string, email: string) => void;
  logout: () => void;
  resumeFile: string | null;
  jobDescription: string;
  jobTitle: string;
  jobCompany: string;
  isAnalyzing: boolean;
  analysisResult: AnalysisResult | null;
  analyze: (resumeText: string, jobText: string, resumeName: string, title?: string, company?: string) => void;
  loadDemo: (presetKey: keyof typeof DEMO_PRESETS) => void;
  clearAnalysis: () => void;
  applications: Application[];
  addApplication: (app: Omit<Application, 'id'>) => void;
  updateApplicationStatus: (id: string, status: Application['status']) => void;
  updateApplicationNotes: (id: string, notes: string) => void;
  deleteApplication: (id: string) => void;
  chatHistory: ChatMessage[];
  sendChatMessage: (text: string) => void;
  clearChat: () => void;
  notifications: AppNotification[];
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  learningProgress: Record<number, boolean>; // weekIndex -> completed
  toggleLearningWeek: (weekIndex: number) => void;
  profileCompletion: number;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const INITIAL_APPLICATIONS: Application[] = [
  { id: '1', company: 'Google', role: 'Frontend Engineer', status: 'wishlist', date: '2026-07-10', notes: 'Prepare deep systems questions and check design patterns.', salary: '$140,000', location: 'Mountain View, CA' },
  { id: '2', company: 'Vercel Innovations', role: 'Associate Software Engineer', status: 'interviewing', date: '2026-07-08', notes: 'Technical phone screen scheduled for 2:00 PM.', salary: '$100,000', location: 'Remote' },
  { id: '3', company: 'Stripe', role: 'Fullstack Dev', status: 'applied', date: '2026-07-02', notes: 'Applied via referral code. Follow up in 7 days.', salary: '$125,000', location: 'San Francisco, CA' },
  { id: '4', company: 'Netflix', role: 'UI Engineer', status: 'rejected', date: '2026-06-15', notes: 'Completed round 2. Focus on system speed benchmarks next time.', salary: '$160,000', location: 'Los Gatos, CA' },
  { id: '5', company: 'Linear', role: 'Product Engineer', status: 'offer', date: '2026-07-05', notes: 'Received formal written offer. Negotiating base salary.', salary: '$135,000', location: 'Remote' }
];

const INITIAL_NOTIFICATIONS: AppNotification[] = [
  { id: 'n1', text: 'Interview Reminder: Technical screen with Vercel Innovations on July 8th.', time: '2 hours ago', read: false, type: 'interview' },
  { id: 'n2', text: 'Roadmap Milestone: Week 1 Next.js Foundations is 80% complete.', time: '1 day ago', read: false, type: 'learning' },
  { id: 'n3', text: 'Career insights updated: Hiring confidence level rose based on new resume keywords.', time: '2 days ago', read: true, type: 'system' },
  { id: 'n4', text: 'Action Required: Update your cover letter format before applying to Stripe.', time: '3 days ago', read: true, type: 'deadline' }
];

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Load from LocalStorage or fallback
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('careerlens-theme');
    return (saved as 'light' | 'dark') || 'dark'; // default dark for futuristic vibe!
  });
  
  const [view, setView] = useState<ViewType>(() => {
    const saved = localStorage.getItem('careerlens-view');
    return (saved as ViewType) || 'landing';
  });

  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('careerlens-user');
    return saved ? JSON.parse(saved) : null;
  });

  const [resumeFile, setResumeFile] = useState<string | null>(() => {
    return localStorage.getItem('careerlens-resume-file');
  });

  const [jobDescription, setJobDescription] = useState<string>(() => {
    return localStorage.getItem('careerlens-job-desc') || '';
  });

  const [jobTitle, setJobTitle] = useState<string>(() => {
    return localStorage.getItem('careerlens-job-title') || '';
  });

  const [jobCompany, setJobCompany] = useState<string>(() => {
    return localStorage.getItem('careerlens-job-company') || '';
  });

  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(() => {
    const saved = localStorage.getItem('careerlens-analysis');
    return saved ? JSON.parse(saved) : null;
  });

  const [applications, setApplications] = useState<Application[]>(() => {
    const saved = localStorage.getItem('careerlens-apps');
    return saved ? JSON.parse(saved) : INITIAL_APPLICATIONS;
  });

  const [chatHistory, setChatHistory] = useState<ChatMessage[]>(() => {
    const saved = localStorage.getItem('careerlens-chat');
    const defaultWelcome: ChatMessage[] = [
      { sender: 'gemini', text: "Hello! I am your CareerLens AI companion. Upload your resume and paste a job description, and I can analyze them, construct roadmaps, rewrite resume bullets, draft cover letters, or practice mock interview questions. What can I do for you today?", timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
    ];
    return saved ? JSON.parse(saved) : defaultWelcome;
  });

  const [notifications, setNotifications] = useState<AppNotification[]>(() => {
    const saved = localStorage.getItem('careerlens-notifications');
    return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
  });

  const [learningProgress, setLearningProgress] = useState<Record<number, boolean>>(() => {
    const saved = localStorage.getItem('careerlens-progress');
    return saved ? JSON.parse(saved) : { 1: false, 2: false, 3: false, 4: false, 5: false, 6: false };
  });

  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Apply theme to document
  useEffect(() => {
    document.body.classList.remove('light', 'dark');
    document.body.classList.add(theme);
    localStorage.setItem('careerlens-theme', theme);
  }, [theme]);

  // Sync state changes to LocalStorage
  useEffect(() => {
    localStorage.setItem('careerlens-view', view);
  }, [view]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('careerlens-user', JSON.stringify(user));
    } else {
      localStorage.removeItem('careerlens-user');
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem('careerlens-apps', JSON.stringify(applications));
  }, [applications]);

  useEffect(() => {
    localStorage.setItem('careerlens-chat', JSON.stringify(chatHistory));
  }, [chatHistory]);

  useEffect(() => {
    localStorage.setItem('careerlens-notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('careerlens-progress', JSON.stringify(learningProgress));
  }, [learningProgress]);

  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');

  const login = (name: string, email: string) => {
    setUser({ name, email });
    
    // Automatically load default Software Engineer case to enable all dashboard options
    const defaultPreset = DEMO_PRESETS.software_engineer;
    const customizedPreset = {
      ...defaultPreset,
      resume: {
        ...defaultPreset.resume,
        name: name,
        email: email
      }
    };
    setResumeFile("Alex_Rivera_Resume.pdf");
    setJobDescription("Fullstack Frontend Engineering Role requiring typescript Next.js, and responsiveness optimizations at Vercel Innovations.");
    setJobTitle(customizedPreset.job.title);
    setJobCompany(customizedPreset.job.company);
    setAnalysisResult(customizedPreset);

    localStorage.setItem('careerlens-resume-file', "Alex_Rivera_Resume.pdf");
    localStorage.setItem('careerlens-job-desc', "Fullstack Frontend Engineering Role requiring typescript Next.js, and responsiveness optimizations at Vercel Innovations.");
    localStorage.setItem('careerlens-job-title', customizedPreset.job.title);
    localStorage.setItem('careerlens-job-company', customizedPreset.job.company);
    localStorage.setItem('careerlens-analysis', JSON.stringify(customizedPreset));

    setView('dashboard');
  };

  const signup = (name: string, email: string) => {
    setUser({ name, email });
    
    // Automatically load default Software Engineer case to enable all dashboard options
    const defaultPreset = DEMO_PRESETS.software_engineer;
    const customizedPreset = {
      ...defaultPreset,
      resume: {
        ...defaultPreset.resume,
        name: name,
        email: email
      }
    };
    setResumeFile("Alex_Rivera_Resume.pdf");
    setJobDescription("Fullstack Frontend Engineering Role requiring typescript Next.js, and responsiveness optimizations at Vercel Innovations.");
    setJobTitle(customizedPreset.job.title);
    setJobCompany(customizedPreset.job.company);
    setAnalysisResult(customizedPreset);

    localStorage.setItem('careerlens-resume-file', "Alex_Rivera_Resume.pdf");
    localStorage.setItem('careerlens-job-desc', "Fullstack Frontend Engineering Role requiring typescript Next.js, and responsiveness optimizations at Vercel Innovations.");
    localStorage.setItem('careerlens-job-title', customizedPreset.job.title);
    localStorage.setItem('careerlens-job-company', customizedPreset.job.company);
    localStorage.setItem('careerlens-analysis', JSON.stringify(customizedPreset));

    setView('dashboard');
  };

  const logout = () => {
    setUser(null);
    clearAnalysis();
    setView('landing');
  };

  const clearAnalysis = () => {
    setResumeFile(null);
    setJobDescription('');
    setJobTitle('');
    setJobCompany('');
    setAnalysisResult(null);
    setLearningProgress({ 1: false, 2: false, 3: false, 4: false, 5: false, 6: false });
    
    localStorage.removeItem('careerlens-resume-file');
    localStorage.removeItem('careerlens-job-desc');
    localStorage.removeItem('careerlens-job-title');
    localStorage.removeItem('careerlens-job-company');
    localStorage.removeItem('careerlens-analysis');
  };

  const analyze = (resumeText: string, jobText: string, resumeName: string, title?: string, company?: string) => {
    setIsAnalyzing(true);
    // Add a little system message to trigger parser animations
    setTimeout(() => {
      const result = analyzeResumeAndJob(resumeText, jobText);
      
      // Override details if provided explicitly
      if (title) result.job.title = title;
      if (company) result.job.company = company;
      result.resume.name = user?.name || result.resume.name;

      setResumeFile(resumeName);
      setJobDescription(jobText);
      setJobTitle(title || result.job.title);
      setJobCompany(company || result.job.company);
      setAnalysisResult(result);

      localStorage.setItem('careerlens-resume-file', resumeName);
      localStorage.setItem('careerlens-job-desc', jobText);
      localStorage.setItem('careerlens-job-title', title || result.job.title);
      localStorage.setItem('careerlens-job-company', company || result.job.company);
      localStorage.setItem('careerlens-analysis', JSON.stringify(result));

      // Append new notifications
      const newNotif: AppNotification = {
        id: 'n_' + Date.now(),
        text: `Analysis Completed! ${result.job.title} at ${result.job.company} shows a match score of ${result.match.overallMatch}%.`,
        time: 'Just now',
        read: false,
        type: 'system'
      };
      setNotifications(prev => [newNotif, ...prev]);

      setIsAnalyzing(false);
      setView('dashboard');
    }, 2500); // 2.5s parser simulation
  };

  const loadDemo = (presetKey: keyof typeof DEMO_PRESETS) => {
    setIsAnalyzing(true);
    setTimeout(() => {
      const result = DEMO_PRESETS[presetKey];
      if (user) {
        result.resume.name = user.name;
        result.resume.email = user.email;
      }
      
      setResumeFile("Alex_Rivera_Resume.pdf");
      setJobDescription("Fullstack Frontend Engineering Role requiring typescript Next.js, and responsiveness optimizations at Vercel Innovations.");
      setJobTitle(result.job.title);
      setJobCompany(result.job.company);
      setAnalysisResult(result);

      localStorage.setItem('careerlens-resume-file', "Alex_Rivera_Resume.pdf");
      localStorage.setItem('careerlens-job-desc', "Fullstack Frontend Engineering Role requiring typescript Next.js, and responsiveness optimizations at Vercel Innovations.");
      localStorage.setItem('careerlens-job-title', result.job.title);
      localStorage.setItem('careerlens-job-company', result.job.company);
      localStorage.setItem('careerlens-analysis', JSON.stringify(result));

      const newNotif: AppNotification = {
        id: 'n_' + Date.now(),
        text: `Loaded Demo Case: Software Engineer Match Analysis (${result.match.overallMatch}% Match)`,
        time: 'Just now',
        read: false,
        type: 'system'
      };
      setNotifications(prev => [newNotif, ...prev]);

      setIsAnalyzing(false);
      setView('dashboard');
    }, 1500);
  };

  const addApplication = (app: Omit<Application, 'id'>) => {
    const newApp: Application = {
      ...app,
      id: 'app_' + Date.now()
    };
    setApplications(prev => [newApp, ...prev]);
    
    // Add notification
    setNotifications(prev => [
      { id: 'n_' + Date.now(), text: `Added application tracker for ${newApp.role} at ${newApp.company}.`, time: 'Just now', read: false, type: 'deadline' },
      ...prev
    ]);
  };

  const updateApplicationStatus = (id: string, status: Application['status']) => {
    setApplications(prev => prev.map(app => app.id === id ? { ...app, status } : app));
    setNotifications(prev => [
      { id: 'n_' + Date.now(), text: `Updated status to ${status.toUpperCase()} for application at ${applications.find(a => a.id === id)?.company}.`, time: 'Just now', read: false, type: 'system' },
      ...prev
    ]);
  };

  const updateApplicationNotes = (id: string, notes: string) => {
    setApplications(prev => prev.map(app => app.id === id ? { ...app, notes } : app));
  };

  const deleteApplication = (id: string) => {
    setApplications(prev => prev.filter(app => app.id !== id));
  };

  const sendChatMessage = (text: string) => {
    const userMsg: ChatMessage = {
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setChatHistory(prev => [...prev, userMsg]);

    // Simple reactive mock responses
    setTimeout(() => {
      let reply = "I can analyze your resume data once uploaded. Ask me specifically how to improve your match index or generate cover letters!";
      const lower = text.toLowerCase();

      if (lower.includes("improve") || lower.includes("ats") || lower.includes("score")) {
        if (analysisResult) {
          reply = `Based on your analysis for ${analysisResult.job.title}, you can improve your score by ${analysisResult.match.priorityImprovements[0]}. Make sure you expand on standard terms and add keywords like ${analysisResult.match.missingSkills.slice(0, 3).join(", ")}.`;
        } else {
          reply = "To improve your ATS score, make sure to: 1. Use clear headings. 2. Tailor keywords directly to the job description. 3. Avoid complex layout side-tables that parser bots ignore. 4. Use action-verbs (e.g. Optimized, Coordinated).";
        }
      } else if (lower.includes("apply") || lower.includes("should i")) {
        if (analysisResult) {
          reply = `With a ${analysisResult.match.overallMatch}% overall match for ${analysisResult.job.title} at ${analysisResult.job.company}, you have a solid probability of securing an interview. I suggest improving your missing competencies: ${analysisResult.match.missingSkills.join(", ")} before submitting.`;
        } else {
          reply = "Upload a resume and paste a job description so I can analyze the exact skill gaps and calculate your interview conversion rate before you apply!";
        }
      } else if (lower.includes("learn") || lower.includes("roadmap") || lower.includes("next")) {
        if (analysisResult) {
          reply = `Your next immediate learning priority is Week 1: ${analysisResult.roadmap[0].topic}. It has high learning priority because: ${analysisResult.roadmap[0].whyItMatters}.`;
        } else {
          reply = "You should start by analyzing a target job. Once loaded, I'll map out a weekly roadmap containing languages, databases, or deployment tools you are missing.";
        }
      } else if (lower.includes("cover letter") || lower.includes("cold email") || lower.includes("generate")) {
        if (analysisResult) {
          reply = `I have generated your Cover Letter and Cold Email in the **Document Center**. You can switch to the Document Generator tab in the sidebar to copy them directly or regenerate them with custom voice styles!`;
        } else {
          reply = "To generate personalized documents, upload your resume details and target job description first, and I will write a customized cover letter for you.";
        }
      } else if (lower.includes("project")) {
        reply = "I recommend building a Capstone project. If you are applying for software engineering, build a fullstack application showing database queries, API sync, and cloud hosting (e.g. AWS or Vercel) to bridge common junior-level skill gaps.";
      } else if (lower.includes("rewrite") || lower.includes("resume bullet")) {
        reply = "Sure! Paste the bullet point you want rewritten. I will phrase it to be results-focused and action-oriented using the STAR formula (e.g. 'Led X, using Y, resulting in a Z% improvement').";
      }

      const geminiMsg: ChatMessage = {
        sender: 'gemini',
        text: reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setChatHistory(prev => [...prev, geminiMsg]);
    }, 1000);
  };

  const clearChat = () => {
    setChatHistory([
      { sender: 'gemini', text: "Chat history cleared. How can I help you with your career goals today?", timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
    ]);
  };

  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const markAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const toggleLearningWeek = (weekIndex: number) => {
    setLearningProgress(prev => ({
      ...prev,
      [weekIndex]: !prev[weekIndex]
    }));
  };

  // Profile completion calculation
  const completedRoadmaps = Object.values(learningProgress).filter(Boolean).length;
  const profileCompletion = Math.round(
    (user ? 25 : 0) +
    (resumeFile ? 25 : 0) +
    (analysisResult ? 25 : 0) +
    (completedRoadmaps / 6 * 25)
  );

  return (
    <AppContext.Provider value={{
      theme, toggleTheme,
      view, setView,
      user, login, signup, logout,
      resumeFile, jobDescription, jobTitle, jobCompany,
      isAnalyzing, analysisResult, analyze, loadDemo, clearAnalysis,
      applications, addApplication, updateApplicationStatus, updateApplicationNotes, deleteApplication,
      chatHistory, sendChatMessage, clearChat,
      notifications, markNotificationRead, markAllNotificationsRead,
      learningProgress, toggleLearningWeek,
      profileCompletion
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

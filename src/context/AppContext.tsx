"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import { db } from '@/lib/db';
import { createClient, SupabaseClient } from '@supabase/supabase-js';

// --- INTERFACES ---
export interface Subject {
  id: string;
  name: string;
  desc: string;
  emoji: string;
  color: string;
}

export interface FileRecord {
  id: number;
  name: string;
  type: string;
  size: string;
  subject: string;
  date: string;
  emoji: string;
  url: string;
  path: string;
}

export interface Note {
  id: number;
  title: string;
  preview: string;
  subject: string;
  date: string;
  tags: string[];
}

export interface Task {
  id: number;
  title: string;
  desc: string;
  subject: string;
  priority: string;
  due: string;
  dueIso?: string;
  status: string;
  done: boolean;
  createdAt: string;
}

export interface Deadline {
  id: number;
  title: string;
  notes: string;
  subject: string;
  cat: string;
  priority: string;
  day: string;
  month: string;
  year: number;
  isoDate: string;
}

export interface LinkRecord {
  id: number;
  title: string;
  url: string;
  desc: string;
  subject: string;
  emoji: string;
  tags: string[];
}

export interface Activity {
  icon: string;
  text: string;
  time: string;
  bg: string;
}

export interface Settings {
  workspaceName: string;
  semester: string;
  darkMode: boolean;
  systemTheme: boolean;
  accentColor: string;
  supabaseUrl: string;
  supabaseKey: string;
  reminders: {
    deadlines: boolean;
    quotes: boolean;
    tasks: boolean;
  };
  user: {
    name: string;
    email: string;
    role: string;
  };
}

export interface AppState {
  subjects: Subject[];
  files: FileRecord[];
  notes: Note[];
  tasks: Task[];
  deadlines: Deadline[];
  links: LinkRecord[];
  activity: Activity[];
  quotes: string[];
  settings: Settings;
}

export interface Toast {
  id: number;
  message: string;
  type: 'success' | 'error' | 'warning' | 'info';
}

interface AppContextType {
  state: AppState;
  page: string;
  activeSub: string | null;
  subTab: string;
  fileTab: string;
  calMonth: number;
  calYear: number;
  searchQuery: string;
  toasts: Toast[];
  isOfflineMode: boolean;
  showQAOpen: boolean;
  previewFileId: number | null;
  mobileSidebarOpen: boolean;
  
  // Navigation
  go: (pg: string, sub?: string | null) => void;
  setSubTab: (tab: string) => void;
  setFileTab: (tab: string) => void;
  changeCalMonth: (dir: number) => void;
  resetCalMonth: () => void;
  setSearchQuery: (query: string) => void;
  setShowQAOpen: (open: boolean) => void;
  setPreviewFileId: (id: number | null) => void;
  toggleMobileSidebar: () => void;
  
  // Toasts
  showToast: (msg: string, type?: 'success' | 'error' | 'warning' | 'info') => void;
  removeToast: (id: number) => void;
  
  // CRUD
  addSubject: (id: string, name: string, desc: string, emoji: string, color: string) => Promise<boolean>;
  deleteSubject: (id: string) => Promise<void>;
  addFile: (file: File, name: string, type: string, subject: string) => Promise<boolean>;
  deleteFile: (id: number) => Promise<void>;
  addNote: (title: string, preview: string, subject: string, tagsStr: string) => Promise<boolean>;
  deleteNote: (id: number) => Promise<void>;
  addTask: (title: string, desc: string, subject: string, priority: string, dueDateRaw: string) => Promise<boolean>;
  deleteTask: (id: number) => Promise<void>;
  toggleTask: (id: number) => Promise<void>;
  addDeadline: (title: string, notes: string, subject: string, cat: string, priority: string, dateVal: string) => Promise<boolean>;
  deleteDeadline: (id: number) => Promise<void>;
  addLink: (title: string, url: string, desc: string, subject: string, emoji: string, tagsStr: string) => Promise<boolean>;
  deleteLink: (id: number) => Promise<void>;
  
  // Custom Settings
  updateSettings: (patch: Partial<Settings>) => Promise<void>;
  testSupabase: (url: string, key: string) => Promise<boolean>;
  syncCloud: () => Promise<void>;
  completeOnboarding: (semester: string, selectedSubjects: string[]) => Promise<void>;
}

const defaultData: AppState = {
  subjects: [],
  files: [],
  notes: [],
  tasks: [],
  deadlines: [],
  links: [],
  activity: [],
  quotes: [
    '"The expert in anything was once a beginner." — Helen Hayes',
    '"Success is the sum of small efforts, repeated day in and day out." — Robert Collier',
    '"An investment in knowledge pays the best interest." — Benjamin Franklin',
    '"It does not matter how slowly you go as long as you do not stop." — Confucius',
    '"The beautiful thing about learning is nobody can take it away from you." — B.B. King',
  ],
  settings: {
    workspaceName: "Triloch's Atlas OS",
    semester: "Semester 4",
    darkMode: true,
    systemTheme: false,
    accentColor: "#6366f1",
    supabaseUrl: "",
    supabaseKey: "",
    reminders: {
      deadlines: true,
      quotes: true,
      tasks: false
    },
    user: {
      name: "Triloch R.",
      email: "triloch@vit.ac.in",
      role: "VIT Chennai · B.Tech DS"
    }
  }
};

export const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>(defaultData);
  const [page, setPageState] = useState<string>('dashboard');
  const [activeSub, setActiveSub] = useState<string | null>(null);
  const [subTab, setSubTabState] = useState<string>('overview');
  const [fileTab, setFileTabState] = useState<string>('all');
  const [calMonth, setCalMonth] = useState<number>(new Date().getMonth());
  const [calYear, setCalYear] = useState<number>(new Date().getFullYear());
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [showQAOpen, setShowQAOpen] = useState<boolean>(false);
  const [previewFileId, setPreviewFileId] = useState<number | null>(null);
  const [supabaseClient, setSupabaseClient] = useState<SupabaseClient | null>(null);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState<boolean>(false);

  const isOfflineMode = !supabaseClient;

  // Format Helper
  const formatTimestamp = () => {
    const now = new Date();
    const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    return `${MONTHS[now.getMonth()]} ${now.getDate()}, ${String(now.getHours()).padStart(2,'0')}:${String(now.getMinutes()).padStart(2,'0')}`;
  };

  // Add toast
  const showToast = (msg: string, type: 'success' | 'error' | 'warning' | 'info' = 'info') => {
    const id = Date.now() + Math.random();
    setToasts(prev => [...prev, { id, message: msg, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 3000);
  };

  const removeToast = (id: number) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Initialize Supabase Client
  const getSupabase = (url: string, key: string) => {
    if (url && key) {
      try {
        return createClient(url, key);
      } catch (err) {
        console.error('Supabase init error:', err);
      }
    }
    return null;
  };

  // Load state on mount
  useEffect(() => {
    async function load() {
      try {
        const record = await db.state.get('atlas_state_key');
        let loadedState: AppState;
        
        if (record && record.value) {
          loadedState = record.value;
        } else {
          // Fallback legacy local storage
          const oldState = localStorage.getItem('academiq_state') || localStorage.getItem('atlas_state');
          if (oldState) {
            loadedState = JSON.parse(oldState);
          } else {
            loadedState = JSON.parse(JSON.stringify(defaultData));
          }
        }
        
        setState(loadedState);

        // Init Supabase
        if (loadedState.settings.supabaseUrl && loadedState.settings.supabaseKey) {
          const client = getSupabase(loadedState.settings.supabaseUrl, loadedState.settings.supabaseKey);
          if (client) {
            setSupabaseClient(client);
            
            // Sync from Supabase
            try {
              const { data, error } = await client
                .from('academiq_state')
                .select('state_data')
                .eq('key', 'settings')
                .maybeSingle();
                
              if (data && data.state_data) {
                const cloudState = data.state_data as AppState;
                setState(cloudState);
                await db.state.put({ key: 'atlas_state_key', value: cloudState });
              }
            } catch (err) {
              console.error('Supabase selective state load failed:', err);
            }
          }
        }
      } catch (err) {
        console.error('Failed to load database state:', err);
        setState(defaultData);
      }
    }
    load();
  }, []);

  // Theme variable bindings
  useEffect(() => {
    if (!state) return;
    const root = document.documentElement;
    const color = state.settings.accentColor || '#6366f1';
    
    const colorMaps: Record<string, { accent2: string; accent3: string }> = {
      '#6366f1': { accent2: '#818cf8', accent3: '#4f46e5' },
      '#8b5cf6': { accent2: '#a78bfa', accent3: '#7c3aed' },
      '#ec4899': { accent2: '#f472b6', accent3: '#db2777' },
      '#10b981': { accent2: '#34d399', accent3: '#059669' },
      '#f59e0b': { accent2: '#fbbf24', accent3: '#d97706' },
      '#ef4444': { accent2: '#f87171', accent3: '#dc2626' },
      '#14b8a6': { accent2: '#2dd4bf', accent3: '#0d9488' },
      '#3b82f6': { accent2: '#60a5fa', accent3: '#2563eb' }
    };
    
    const map = colorMaps[color] || { accent2: color, accent3: color };
    root.style.setProperty('--accent', color);
    root.style.setProperty('--accent2', map.accent2);
    root.style.setProperty('--accent3', map.accent3);

    if (state.settings.darkMode) {
      root.style.setProperty('--bg', '#0a0c11');
      root.style.setProperty('--bg2', '#111520');
      root.style.setProperty('--bg3', '#171c2a');
      root.style.setProperty('--bg4', '#1f2638');
      root.style.setProperty('--surface', '#1a2035');
      root.style.setProperty('--border', 'rgba(255,255,255,0.07)');
      root.style.setProperty('--border2', 'rgba(255,255,255,0.13)');
      root.style.setProperty('--text', '#e8ecf4');
      root.style.setProperty('--text2', '#9ba4c0');
      root.style.setProperty('--text3', '#626b8a');
    } else {
      root.style.setProperty('--bg', '#f5f7fa');
      root.style.setProperty('--bg2', '#ffffff');
      root.style.setProperty('--bg3', '#edf2f7');
      root.style.setProperty('--bg4', '#e2e8f0');
      root.style.setProperty('--surface', '#ffffff');
      root.style.setProperty('--border', 'rgba(0,0,0,0.08)');
      root.style.setProperty('--border2', 'rgba(0,0,0,0.15)');
      root.style.setProperty('--text', '#1e293b');
      root.style.setProperty('--text2', '#4a5568');
      root.style.setProperty('--text3', '#718096');
    }
  }, [state.settings.darkMode, state.settings.accentColor]);

  // Routing Handler
  const go = (pg: string, sub: string | null = null) => {
    setPageState(pg);
    setActiveSub(sub);
    setSubTabState('overview');
    setMobileSidebarOpen(false);
  };

  const setSubTab = (tab: string) => {
    setSubTabState(tab);
  };

  const setFileTab = (tab: string) => {
    setFileTabState(tab);
  };

  const changeCalMonth = (dir: number) => {
    setCalMonth(prev => {
      let next = prev + dir;
      if (next < 0) {
        next = 11;
        setCalYear(y => y - 1);
      } else if (next > 11) {
        next = 0;
        setCalYear(y => y + 1);
      }
      return next;
    });
  };

  const resetCalMonth = () => {
    setCalMonth(new Date().getMonth());
    setCalYear(new Date().getFullYear());
  };

  // State Saver helper
  const saveState = async (updatedState: AppState) => {
    setState(updatedState);
    try {
      await db.state.put({ key: 'atlas_state_key', value: updatedState });
      if (supabaseClient) {
        const { error } = await supabaseClient
          .from('academiq_state')
          .upsert({ key: 'settings', state_data: updatedState });
        if (error) console.error('Supabase state sync error:', error);
      }
    } catch (err) {
      console.error('Failed to save database state:', err);
    }
  };

  const addActivity = (icon: string, text: string, time: string, currentState: AppState): Activity[] => {
    const bgMap: Record<string, string> = {
      '📄': 'rgba(99,102,241,0.12)',
      '📝': 'rgba(16,185,129,0.12)',
      '✅': 'rgba(245,158,11,0.12)',
      '⏰': 'rgba(239,68,68,0.12)',
      '🔗': 'rgba(236,72,153,0.12)',
      '📚': 'rgba(139,92,246,0.12)'
    };
    const newActivity = [
      {
        icon,
        text,
        time: time || 'Just now',
        bg: bgMap[icon] || 'var(--bg4)'
      },
      ...currentState.activity
    ];
    if (newActivity.length > 15) {
      newActivity.pop();
    }
    return newActivity;
  };

  // CRUD API
  const addSubject = async (id: string, name: string, desc: string, emoji: string, color: string) => {
    const cleanId = id.trim().toLowerCase().replace(/[^a-z0-9]/g, '');
    if (!cleanId || !name) {
      showToast('Please fill out abbreviation ID and Name.', 'error');
      return false;
    }
    if (state.subjects.some(s => s.id === cleanId)) {
      showToast('A subject with this ID already exists.', 'error');
      return false;
    }

    const newSub: Subject = {
      id: cleanId,
      name,
      desc,
      emoji: emoji || '📚',
      color
    };

    const updatedSubjects = [...state.subjects, newSub];
    const timestamp = formatTimestamp();
    const updatedState = {
      ...state,
      subjects: updatedSubjects,
      activity: addActivity('📚', `Created subject "${name}"`, timestamp, state)
    };

    await saveState(updatedState);
    showToast(`Subject "${name}" created!`, 'success');
    return true;
  };

  const deleteSubject = async (id: string) => {
    const sub = state.subjects.find(x => x.id === id);
    if (!sub) return;
    
    if (window.confirm(`Are you sure you want to delete "${sub.name}"? This deletes all files, notes, tasks, and deadlines associated with it.`)) {
      const updatedSubjects = state.subjects.filter(s => s.id !== id);
      const updatedFiles = state.files.filter(f => f.subject !== id);
      
      // Clean up files in IndexedDB
      const filesToDelete = state.files.filter(f => f.subject === id);
      for (const f of filesToDelete) {
        if (!supabaseClient || !f.path) {
          await db.files_content.delete(f.id);
        } else {
          try {
            await supabaseClient.storage.from('academiq-files').remove([f.path]);
          } catch (err) {
            console.error('Supabase remove err:', err);
          }
        }
      }

      const updatedNotes = state.notes.filter(n => n.subject !== id);
      const updatedTasks = state.tasks.filter(t => t.subject !== id);
      const updatedDeadlines = state.deadlines.filter(d => d.subject !== id);
      const updatedLinks = state.links.filter(l => l.subject !== id);

      const timestamp = formatTimestamp();
      const updatedState = {
        ...state,
        subjects: updatedSubjects,
        files: updatedFiles,
        notes: updatedNotes,
        tasks: updatedTasks,
        deadlines: updatedDeadlines,
        links: updatedLinks,
        activity: addActivity('📚', `Deleted subject "${sub.name}"`, timestamp, state)
      };

      await saveState(updatedState);
      showToast(`Subject "${sub.name}" deleted.`, 'info');
      if (activeSub === id) {
        go('subjects');
      }
    }
  };

  const addFile = async (file: File, name: string, type: string, subject: string) => {
    if (!file || !name || !subject) {
      showToast('Select file, select subject, and enter name.', 'error');
      return false;
    }

    const fileId = Date.now();
    const fileSizeStr = (file.size / (1024 * 1024)).toFixed(2) + ' MB';
    
    let cloudUrl = '';
    let cloudPath = '';

    try {
      if (supabaseClient) {
        const filePath = `${subject}/${fileId}_${file.name}`;
        const { error } = await supabaseClient.storage
          .from('academiq-files')
          .upload(filePath, file);
        
        if (error) throw error;
        
        const { data: urlData } = supabaseClient.storage
          .from('academiq-files')
          .getPublicUrl(filePath);
          
        cloudUrl = urlData.publicUrl;
        cloudPath = filePath;
      } else {
        await db.files_content.put({ id: fileId, blob: file });
      }

      const emojiMap: Record<string, string> = { pdf: '📄', pptx: '📊', docx: '📝', zip: '📦', png: '🖼️', jpg: '🖼️' };
      const newFile: FileRecord = {
        id: fileId,
        name: name,
        type: type,
        size: fileSizeStr,
        subject: subject,
        date: formatTimestamp(),
        emoji: emojiMap[type] || '📄',
        url: cloudUrl,
        path: cloudPath
      };

      const updatedState = {
        ...state,
        files: [newFile, ...state.files],
        activity: addActivity('📄', `Uploaded "${name}" to ${state.subjects.find(s=>s.id===subject)?.name}`, formatTimestamp(), state)
      };

      await saveState(updatedState);
      showToast(`Uploaded "${name}" successfully.`, 'success');
      return true;
    } catch (err: any) {
      showToast('Upload failed: ' + err.message, 'error');
      return false;
    }
  };

  const deleteFile = async (id: number) => {
    const f = state.files.find(x => x.id === id);
    if (!f) return;

    if (window.confirm(`Are you sure you want to delete file "${f.name}"?`)) {
      try {
        if (supabaseClient && f.path) {
          await supabaseClient.storage.from('academiq-files').remove([f.path]);
        } else {
          await db.files_content.delete(id);
        }

        const updatedFiles = state.files.filter(x => x.id !== id);
        const updatedState = {
          ...state,
          files: updatedFiles,
          activity: addActivity('📄', `Deleted file "${f.name}"`, formatTimestamp(), state)
        };

        await saveState(updatedState);
        showToast(`File "${f.name}" deleted.`, 'info');
      } catch (err: any) {
        showToast('Delete failed: ' + err.message, 'error');
      }
    }
  };

  const addNote = async (title: string, preview: string, subject: string, tagsStr: string) => {
    if (!title || !preview || !subject) {
      showToast('Title, content, and subject are required.', 'error');
      return false;
    }

    const tags = tagsStr ? tagsStr.split(',').map(t => t.trim()) : [];
    const newNote: Note = {
      id: Date.now(),
      title,
      preview,
      subject,
      date: formatTimestamp(),
      tags
    };

    const updatedState = {
      ...state,
      notes: [newNote, ...state.notes],
      activity: addActivity('📝', `Created note "${title}" in ${state.subjects.find(s=>s.id===subject)?.name}`, formatTimestamp(), state)
    };

    await saveState(updatedState);
    showToast(`Note "${title}" saved!`, 'success');
    return true;
  };

  const deleteNote = async (id: number) => {
    const n = state.notes.find(x => x.id === id);
    if (!n) return;

    if (window.confirm(`Are you sure you want to delete note "${n.title}"?`)) {
      const updatedNotes = state.notes.filter(x => x.id !== id);
      const updatedState = {
        ...state,
        notes: updatedNotes,
        activity: addActivity('📝', `Deleted note "${n.title}"`, formatTimestamp(), state)
      };

      await saveState(updatedState);
      showToast(`Note "${n.title}" deleted.`, 'info');
    }
  };

  const addTask = async (title: string, desc: string, subject: string, priority: string, dueDateRaw: string) => {
    if (!title || !subject) {
      showToast('Title and Subject are required.', 'error');
      return false;
    }

    let due = 'No due date';
    if (dueDateRaw) {
      const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
      const d = new Date(dueDateRaw + 'T00:00:00');
      due = `${MONTHS[d.getMonth()]} ${d.getDate()}`;
    }

    const newTask: Task = {
      id: Date.now(),
      title,
      desc,
      subject,
      priority,
      due,
      dueIso: dueDateRaw,
      status: 'pending',
      done: false,
      createdAt: formatTimestamp()
    };

    const updatedState = {
      ...state,
      tasks: [newTask, ...state.tasks],
      activity: addActivity('✅', `Added task "${title}" to ${state.subjects.find(s=>s.id===subject)?.name}`, formatTimestamp(), state)
    };

    await saveState(updatedState);
    showToast(`Task "${title}" added!`, 'success');
    return true;
  };

  const deleteTask = async (id: number) => {
    const t = state.tasks.find(x => x.id === id);
    if (!t) return;

    if (window.confirm(`Are you sure you want to delete task "${t.title}"?`)) {
      const updatedTasks = state.tasks.filter(x => x.id !== id);
      const updatedState = {
        ...state,
        tasks: updatedTasks,
        activity: addActivity('✅', `Deleted task "${t.title}"`, formatTimestamp(), state)
      };

      await saveState(updatedState);
      showToast(`Task "${t.title}" deleted.`, 'info');
    }
  };

  const toggleTask = async (id: number) => {
    const updatedTasks = state.tasks.map(t => {
      if (t.id === id) {
        const nextDone = !t.done;
        return {
          ...t,
          done: nextDone,
          status: nextDone ? 'done' : 'inprogress'
        };
      }
      return t;
    });

    const target = state.tasks.find(t => t.id === id);
    if (target) {
      const statusText = !target.done ? 'Completed' : 'Reopened';
      const updatedState = {
        ...state,
        tasks: updatedTasks,
        activity: addActivity('✅', `${statusText} task "${target.title}"`, formatTimestamp(), state)
      };
      await saveState(updatedState);
    }
  };

  const addDeadline = async (title: string, notes: string, subject: string, cat: string, priority: string, dateVal: string) => {
    if (!title || !dateVal || !subject) {
      showToast('Title, subject, and date are required.', 'error');
      return false;
    }

    const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    const dateObj = new Date(dateVal + 'T00:00:00');
    const day = dateObj.getDate();
    const month = MONTHS[dateObj.getMonth()];
    const year = dateObj.getFullYear();

    const newDL: Deadline = {
      id: Date.now(),
      title,
      notes,
      subject,
      cat,
      priority,
      day: String(day),
      month,
      year,
      isoDate: dateVal
    };

    const updatedDeadlines = [newDL, ...state.deadlines];
    updatedDeadlines.sort((a, b) => {
      if (a.isoDate && b.isoDate) return new Date(a.isoDate).getTime() - new Date(b.isoDate).getTime();
      return 0;
    });

    const updatedState = {
      ...state,
      deadlines: updatedDeadlines,
      activity: addActivity('⏰', `Set deadline "${title}" for ${state.subjects.find(s=>s.id===subject)?.name}`, formatTimestamp(), state)
    };

    await saveState(updatedState);
    showToast(`Deadline "${title}" scheduled.`, 'success');
    return true;
  };

  const deleteDeadline = async (id: number) => {
    const d = state.deadlines.find(x => x.id === id);
    if (!d) return;

    if (window.confirm(`Are you sure you want to delete deadline "${d.title}"?`)) {
      const updatedDeadlines = state.deadlines.filter(x => x.id !== id);
      const updatedState = {
        ...state,
        deadlines: updatedDeadlines,
        activity: addActivity('⏰', `Deleted deadline "${d.title}"`, formatTimestamp(), state)
      };

      await saveState(updatedState);
      showToast(`Deadline deleted.`, 'info');
    }
  };

  const addLink = async (title: string, url: string, desc: string, subject: string, emoji: string, tagsStr: string) => {
    if (!title || !url || !subject) {
      showToast('Title, URL, and Subject are required.', 'error');
      return false;
    }

    const tags = tagsStr ? tagsStr.split(',').map(t => t.trim()) : [];
    const newLink: LinkRecord = {
      id: Date.now(),
      title,
      url,
      desc,
      subject,
      emoji: emoji || '🔗',
      tags
    };

    const updatedState = {
      ...state,
      links: [newLink, ...state.links],
      activity: addActivity('🔗', `Saved link "${title}" to ${state.subjects.find(s=>s.id===subject)?.name}`, formatTimestamp(), state)
    };

    await saveState(updatedState);
    showToast(`Link "${title}" saved!`, 'success');
    return true;
  };

  const deleteLink = async (id: number) => {
    const l = state.links.find(x => x.id === id);
    if (!l) return;

    if (window.confirm(`Are you sure you want to delete link "${l.title}"?`)) {
      const updatedLinks = state.links.filter(x => x.id !== id);
      const updatedState = {
        ...state,
        links: updatedLinks,
        activity: addActivity('🔗', `Deleted link "${l.title}"`, formatTimestamp(), state)
      };

      await saveState(updatedState);
      showToast(`Link deleted.`, 'info');
    }
  };

  // Custom Settings sync
  const updateSettings = async (patch: Partial<Settings>) => {
    const updatedSettings = {
      ...state.settings,
      ...patch,
      reminders: {
        ...state.settings.reminders,
        ...(patch.reminders || {})
      },
      user: {
        ...state.settings.user,
        ...(patch.user || {})
      }
    };

    const updatedState = {
      ...state,
      settings: updatedSettings
    };

    // Reacting to Supabase Credentials change
    if (patch.supabaseUrl !== undefined || patch.supabaseKey !== undefined) {
      const client = getSupabase(updatedSettings.supabaseUrl, updatedSettings.supabaseKey);
      setSupabaseClient(client);
    }

    await saveState(updatedState);
    showToast('Settings saved successfully.', 'success');
  };

  const testSupabase = async (url: string, key: string): Promise<boolean> => {
    if (!url || !key) {
      showToast('Please fill in both Supabase URL and Anon Key.', 'error');
      return false;
    }
    try {
      const client = createClient(url, key);
      const { error } = await client.from('academiq_state').select('key').limit(1);
      if (error) throw error;
      showToast('Supabase connected successfully!', 'success');
      return true;
    } catch (err: any) {
      showToast('Connection failed: ' + err.message, 'error');
      return false;
    }
  };

  const syncCloud = async () => {
    if (!supabaseClient) {
      showToast('Configure credentials in Settings first.', 'error');
      return;
    }
    showToast('Syncing state to cloud...', 'info');
    try {
      const { error } = await supabaseClient
        .from('academiq_state')
        .upsert({ key: 'settings', state_data: state });
      if (error) throw error;
      showToast('Synced to Supabase Cloud!', 'success');
    } catch (err: any) {
      showToast('Sync failed: ' + err.message, 'error');
    }
  };

  const completeOnboarding = async (semester: string, selectedSubjects: string[]) => {
    const predefinedSubjects: Record<string, Omit<Subject, 'id'>> = {
      'DSA': { name: 'DSA', desc: 'Data Structures & Algorithms', emoji: '💻', color: '#6366f1' },
      'DBMS': { name: 'DBMS', desc: 'Database Management Systems', emoji: '🗄️', color: '#10b981' },
      'Statistics': { name: 'Statistics', desc: 'Probability & Statistics', emoji: '📊', color: '#f59e0b' },
      'Machine Learning': { name: 'Machine Learning', desc: 'ML Models & Algorithms', emoji: '🤖', color: '#ec4899' },
      'Calculus': { name: 'Calculus', desc: 'Differential & Integral Calculus', emoji: '📈', color: '#14b8a6' },
      'Deep Learning': { name: 'Deep Learning', desc: 'Neural Networks & AI', emoji: '🧠', color: '#8b5cf6' }
    };

    const newSubs: Subject[] = selectedSubjects.map(subjName => {
      const details = predefinedSubjects[subjName] || { name: subjName, desc: 'Custom subject details', emoji: '📚', color: '#6366f1' };
      const subId = subjName.toLowerCase().replace(/[^a-z0-9]/g, '');
      return {
        id: subId,
        ...details
      };
    });

    const updatedState = {
      ...state,
      subjects: newSubs,
      settings: {
        ...state.settings,
        semester
      },
      activity: addActivity('📚', `Setup workspace for ${semester}`, formatTimestamp(), state)
    };

    await saveState(updatedState);
    showToast('Workspace set up successfully!', 'success');
  };

  return (
    <AppContext.Provider value={{
      state,
      page,
      activeSub,
      subTab,
      fileTab,
      calMonth,
      calYear,
      searchQuery,
      toasts,
      isOfflineMode,
      showQAOpen,
      previewFileId,
      mobileSidebarOpen,
      go,
      setSubTab,
      setFileTab,
      changeCalMonth,
      resetCalMonth,
      setSearchQuery,
      setShowQAOpen,
      setPreviewFileId,
      toggleMobileSidebar: () => setMobileSidebarOpen(prev => !prev),
      showToast,
      removeToast,
      addSubject,
      deleteSubject,
      addFile,
      deleteFile,
      addNote,
      deleteNote,
      addTask,
      deleteTask,
      toggleTask,
      addDeadline,
      deleteDeadline,
      addLink,
      deleteLink,
      updateSettings,
      testSupabase,
      syncCloud,
      completeOnboarding
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}

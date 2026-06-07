"use client";

import React from 'react';
import { useApp } from '@/context/AppContext';

export default function Sidebar() {
  const { 
    state, 
    page, 
    go, 
    mobileSidebarOpen, 
    toggleMobileSidebar 
  } = useApp();

  const pendingTasksCount = state.tasks.filter(t => !t.done).length;
  const upcomingDeadlinesCount = state.deadlines.length;
  const inboxCount = 
    state.files.filter(f => !f.subject).length + 
    state.notes.filter(n => !n.subject).length + 
    state.links.filter(l => !l.subject).length +
    state.tasks.filter(t => !t.subject).length +
    state.deadlines.filter(d => !d.subject).length;

  return (
    <>
      {/* MOBILE OVERLAY BACKDROP */}
      {mobileSidebarOpen && (
        <div 
          className="sidebar-overlay show"
          style={{ display: 'block', position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 99, backdropFilter: 'blur(4px)' }}
          onClick={toggleMobileSidebar}
        />
      )}

      {/* SIDEBAR PANEL */}
      <nav className={`sidebar ${mobileSidebarOpen ? 'show' : ''}`}>
        <div className="sidebar-logo" onClick={() => go('dashboard')}>
          <div className="logo-mark">AT</div>
          <div>
            <div className="logo-title">Atlas</div>
            <div className="logo-sub">Personal Academic OS</div>
          </div>
        </div>

        <div className="sidebar-section">
          <div className="sidebar-label">Workspace</div>
          
          <div 
            className={`nav-item ${page === 'dashboard' ? 'active' : ''}`}
            onClick={() => go('dashboard')}
          >
            <svg className="nav-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <rect x="3" y="3" width="7" height="7" rx="1.5" strokeWidth="1.5"/>
              <rect x="14" y="3" width="7" height="7" rx="1.5" strokeWidth="1.5"/>
              <rect x="3" y="14" width="7" height="7" rx="1.5" strokeWidth="1.5"/>
              <rect x="14" y="14" width="7" height="7" rx="1.5" strokeWidth="1.5"/>
            </svg>
            Dashboard
          </div>

          <div 
            className={`nav-item ${page === 'subjects' || page === 'subject' ? 'active' : ''}`}
            onClick={() => go('subjects')}
          >
            <svg className="nav-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>
            </svg>
            Subjects
          </div>

          <div 
            className={`nav-item ${page === 'calendar' ? 'active' : ''}`}
            onClick={() => go('calendar')}
          >
            <svg className="nav-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <rect x="3" y="4" width="18" height="18" rx="2" strokeWidth="1.5"/>
              <path strokeLinecap="round" strokeWidth="1.5" d="M16 2v4M8 2v4M3 10h18"/>
            </svg>
            Calendar
          </div>

          <div 
            className={`nav-item ${page === 'tasks' ? 'active' : ''}`}
            onClick={() => go('tasks')}
          >
            <svg className="nav-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12l2 2 4-4M7 4H4a1 1 0 00-1 1v14a1 1 0 001 1h16a1 1 0 001-1V5a1 1 0 00-1-1h-3"/>
            </svg>
            Tasks
            {pendingTasksCount > 0 && (
              <span className="nav-badge">{pendingTasksCount}</span>
            )}
          </div>
        </div>

        <div className="sidebar-section">
          <div className="sidebar-label">Library</div>

          <div 
            className={`nav-item ${page === 'inbox' ? 'active' : ''}`}
            onClick={() => go('inbox')}
          >
            {/* Inbox Icon */}
            <svg className="nav-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0a2 2 0 01-2 2H6a2 2 0 01-2-2m16 0h-4.586a1 1 0 00-.707.293l-1.414 1.414a1 1 0 01-.707.293H8.707a1 1 0 01-.707-.293L6.586 13.293A1 1 0 005.879 13H4"/>
            </svg>
            Resource Inbox
            {inboxCount > 0 && (
              <span className="nav-badge" style={{ background: 'var(--accent)' }}>{inboxCount}</span>
            )}
          </div>

          <div 
            className={`nav-item ${page === 'notes' ? 'active' : ''}`}
            onClick={() => go('notes')}
          >
            <svg className="nav-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/>
            </svg>
            Notes
          </div>

          <div 
            className={`nav-item ${page === 'deadlines' ? 'active' : ''}`}
            onClick={() => go('deadlines')}
          >
            <svg className="nav-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
            </svg>
            Deadlines
            {upcomingDeadlinesCount > 0 && (
              <span className="nav-badge">{upcomingDeadlinesCount}</span>
            )}
          </div>

          <div 
            className={`nav-item ${page === 'files' ? 'active' : ''}`}
            onClick={() => go('files')}
          >
            <svg className="nav-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V7z"/>
            </svg>
            Files
          </div>

          <div 
            className={`nav-item ${page === 'links' ? 'active' : ''}`}
            onClick={() => go('links')}
          >
            <svg className="nav-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"/>
            </svg>
            Link Vault
          </div>
        </div>

        <div className="sidebar-section">
          <div className="sidebar-label">System</div>
          
          <div 
            className={`nav-item ${page === 'storage' ? 'active' : ''}`}
            onClick={() => go('storage')}
          >
            <svg className="nav-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <ellipse cx="12" cy="5" rx="9" ry="3" strokeWidth="1.5"/>
              <path strokeLinecap="round" strokeWidth="1.5" d="M21 5v6a9 3 0 01-18 0V5"/>
              <path strokeLinecap="round" strokeWidth="1.5" d="M3 11v6a9 3 0 0018 0v-6"/>
            </svg>
            Storage
          </div>

          <div 
            className={`nav-item ${page === 'settings' ? 'active' : ''}`}
            onClick={() => go('settings')}
          >
            <svg className="nav-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/>
              <circle cx="12" cy="12" r="3" strokeWidth="1.5"/>
            </svg>
            Settings
          </div>
        </div>

        <div className="sidebar-footer">
          <div className="user-card" onClick={() => go('settings')}>
            <div className="avatar">
              {state.settings.user.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()}
            </div>
            <div>
              <div className="user-name">{state.settings.user.name}</div>
              <div className="user-role">{state.settings.user.role}</div>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}

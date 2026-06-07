"use client";

import React, { useContext } from "react";
import { AppContext } from "@/context/AppContext";

export default function Dashboard() {
  const context = useContext(AppContext);
  if (!context) return null;

  const { state, go, setShowQAOpen } = context;

  const pendingTasks = state.tasks.filter((t) => !t.done).length;
  const upcomingDeadlines = state.deadlines.length; // Need better filter for "upcoming"
  const recentFiles = state.files.length; // Just counting total for now

  const [activeQuote, setActiveQuote] = React.useState<string>("");

  React.useEffect(() => {
    if (state.quotes.length > 0) {
      setActiveQuote(state.quotes[Math.floor(Math.random() * state.quotes.length)]);
    } else {
      setActiveQuote('"The beautiful thing about learning is nobody can take it away from you." — B.B. King');
    }
  }, [state.quotes]);

  return (
    <div className="animate-[fadeUp_0.22s_ease]">
      {/* Hero Section */}
      <div className="relative mb-[22px] overflow-hidden rounded-[var(--radius-lg)] border border-[rgba(255,255,255,0.07)] bg-gradient-to-br from-[#0f1629] via-[#1a1040] to-[#0d1a2e] p-[30px] md:p-[34px]">
        {/* Orbs */}
        <div className="pointer-events-none absolute -right-[60px] -top-[100px] h-[300px] w-[300px] rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.18)_0%,transparent_70%)]"></div>
        <div className="pointer-events-none absolute -bottom-[60px] right-[160px] h-[200px] w-[200px] rounded-full bg-[radial-gradient(circle,rgba(236,72,153,0.12)_0%,transparent_70%)]"></div>
        <div className="pointer-events-none absolute -bottom-[40px] left-[200px] h-[150px] w-[150px] rounded-full bg-[radial-gradient(circle,rgba(20,184,166,0.1)_0%,transparent_70%)]"></div>

        <div className="relative z-10">
          <div className="mb-[12px] text-[13px] font-bold uppercase tracking-[1px] text-[var(--accent2)]">
            {state.settings.semester}
          </div>
          <div className="mb-[12px] font-serif text-[38px] font-normal leading-[1.2] text-[var(--text)] drop-shadow-md">
            Welcome to <em className="font-italic text-[var(--pink)]">{state.settings.workspaceName}</em>
          </div>
          <div className="max-w-[600px] text-[16px] leading-[1.7] text-[var(--text2)]">
            Your command center for academic life. Keep track of deadlines, manage study materials, and build your personal knowledge base all in one place.
          </div>

          {state.settings.reminders.quotes && (
            <div className="mt-[24px] max-w-[540px] rounded-r-[12px] border-l-[4px] border-[var(--accent)] bg-[rgba(255,255,255,0.06)] px-[20px] py-[16px] text-[15px] italic text-[var(--text2)] backdrop-blur-md shadow-lg">
              {activeQuote}
            </div>
          )}

          <div className="mt-[24px] flex flex-wrap gap-[12px]">
            <button
              onClick={() => setShowQAOpen(true)}
              className="flex items-center gap-[8px] whitespace-nowrap rounded-[var(--radius-sm)] border-none bg-gradient-to-r from-[var(--accent)] to-[var(--accent2)] px-[20px] py-[10px] font-sans text-[15px] font-bold text-white shadow-[0_4px_14px_rgba(99,102,241,0.4)] transition-[var(--tr)] hover:scale-105 hover:shadow-[0_6px_20px_rgba(99,102,241,0.6)]"
            >
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M12 4v16m8-8H4" />
              </svg>
              Quick Add
            </button>
            <button
              onClick={() => go("subjects")}
              className="flex items-center gap-[8px] whitespace-nowrap rounded-[var(--radius-sm)] border border-[rgba(255,255,255,0.15)] bg-[rgba(255,255,255,0.05)] px-[20px] py-[10px] font-sans text-[15px] font-semibold text-[var(--text)] backdrop-blur-sm transition-[var(--tr)] hover:border-[rgba(255,255,255,0.25)] hover:bg-[rgba(255,255,255,0.1)]"
            >
              Browse Subjects →
            </button>
          </div>
        </div>
      </div>

      {/* Grid: Stats and Activity */}
      <div className="grid grid-cols-1 gap-[16px] lg:grid-cols-[1fr_300px]">
        {/* Left Col */}
        <div className="flex flex-col gap-[16px]">
          {/* Stats */}
          <div className="grid grid-cols-1 gap-[20px] sm:grid-cols-3">
            <div
              className="flex cursor-pointer flex-col gap-[8px] rounded-[var(--radius-lg)] border border-[rgba(255,255,255,0.05)] bg-[rgba(255,255,255,0.02)] p-[24px] backdrop-blur-xl transition-[var(--tr)] hover:-translate-y-[4px] hover:border-[rgba(255,255,255,0.1)] hover:bg-[rgba(255,255,255,0.04)] hover:shadow-xl"
              onClick={() => go("tasks")}
            >
              <div className="mb-[8px] flex h-[48px] w-[48px] items-center justify-center rounded-[12px] bg-[rgba(245,158,11,0.15)] text-[20px] shadow-[inset_0_0_20px_rgba(245,158,11,0.2)]">
                ✅
              </div>
              <div className="text-[36px] font-bold leading-[1.1] tracking-[-1.5px] text-[var(--text)] drop-shadow-sm">
                {pendingTasks}
              </div>
              <div className="text-[14px] font-semibold uppercase tracking-[1px] text-[var(--text3)]">
                Pending Tasks
              </div>
            </div>

            <div
              className="flex cursor-pointer flex-col gap-[8px] rounded-[var(--radius-lg)] border border-[rgba(255,255,255,0.05)] bg-[rgba(255,255,255,0.02)] p-[24px] backdrop-blur-xl transition-[var(--tr)] hover:-translate-y-[4px] hover:border-[rgba(255,255,255,0.1)] hover:bg-[rgba(255,255,255,0.04)] hover:shadow-xl"
              onClick={() => go("deadlines")}
            >
              <div className="mb-[8px] flex h-[48px] w-[48px] items-center justify-center rounded-[12px] bg-[rgba(239,68,68,0.15)] text-[20px] shadow-[inset_0_0_20px_rgba(239,68,68,0.2)]">
                ⏰
              </div>
              <div className="text-[36px] font-bold leading-[1.1] tracking-[-1.5px] text-[var(--text)] drop-shadow-sm">
                {upcomingDeadlines}
              </div>
              <div className="text-[14px] font-semibold uppercase tracking-[1px] text-[var(--text3)]">
                Deadlines
              </div>
            </div>

            <div
              className="flex cursor-pointer flex-col gap-[8px] rounded-[var(--radius-lg)] border border-[rgba(255,255,255,0.05)] bg-[rgba(255,255,255,0.02)] p-[24px] backdrop-blur-xl transition-[var(--tr)] hover:-translate-y-[4px] hover:border-[rgba(255,255,255,0.1)] hover:bg-[rgba(255,255,255,0.04)] hover:shadow-xl"
              onClick={() => go("files")}
            >
              <div className="mb-[8px] flex h-[48px] w-[48px] items-center justify-center rounded-[12px] bg-[rgba(99,102,241,0.15)] text-[20px] shadow-[inset_0_0_20px_rgba(99,102,241,0.2)]">
                📄
              </div>
              <div className="text-[36px] font-bold leading-[1.1] tracking-[-1.5px] text-[var(--text)] drop-shadow-sm">
                {recentFiles}
              </div>
              <div className="text-[14px] font-semibold uppercase tracking-[1px] text-[var(--text3)]">
                Files Stored
              </div>
            </div>
          </div>

          <div className="mt-[24px]">
            <div className="mb-[16px] flex items-center justify-between">
              <div className="text-[16px] font-bold text-[var(--text)]">Your Subjects</div>
              <div
                className="cursor-pointer text-[14px] font-semibold text-[var(--accent2)] transition-[var(--tr)] hover:text-[var(--accent)] hover:underline"
                onClick={() => go("subjects")}
              >
                View all →
              </div>
            </div>
            {state.subjects.length > 0 ? (
              <div className="grid grid-cols-1 gap-[20px] sm:grid-cols-2 lg:grid-cols-3">
                {state.subjects.slice(0, 3).map((sub) => (
                  <div
                    key={sub.id}
                    className="relative cursor-pointer overflow-hidden rounded-[var(--radius-lg)] border border-[rgba(255,255,255,0.05)] bg-[rgba(255,255,255,0.02)] p-[24px] backdrop-blur-xl transition-[var(--tr)] hover:-translate-y-[4px] hover:border-[rgba(255,255,255,0.1)] hover:bg-[rgba(255,255,255,0.04)] hover:shadow-xl"
                    onClick={() => go("subjects", sub.id)}
                  >
                    <div
                      className="absolute left-0 right-0 top-0 h-[4px] rounded-t-[var(--radius-lg)]"
                      style={{ backgroundColor: sub.color }}
                    ></div>
                    <div
                      className="flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-[12px] text-[24px]"
                      style={{ backgroundColor: `${sub.color}22`, color: sub.color }}
                    >
                      {sub.emoji}
                    </div>
                    <div className="mb-[4px] mt-[16px] text-[18px] font-bold text-[var(--text)]">
                      {sub.name}
                    </div>
                    <div className="text-[14px] text-[var(--text3)]">{sub.desc || sub.id}</div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center rounded-[var(--radius-lg)] border border-[rgba(255,255,255,0.05)] bg-[rgba(255,255,255,0.01)] p-[60px_24px] text-center text-[var(--text3)] backdrop-blur-md">
                <div className="mb-[16px] text-[48px] opacity-45">📚</div>
                <div className="mb-[8px] text-[18px] font-bold text-[var(--text)]">
                  No subjects yet
                </div>
                <div className="text-[14px] max-w-[300px]">Create subjects to start organizing your files, tasks, and deadlines.</div>
                <button
                  className="mt-[20px] rounded-[var(--radius-sm)] border border-[rgba(255,255,255,0.15)] bg-[rgba(255,255,255,0.05)] px-[20px] py-[10px] text-[14px] font-semibold text-[var(--text)] backdrop-blur-sm transition-[var(--tr)] hover:border-[rgba(255,255,255,0.25)] hover:bg-[rgba(255,255,255,0.1)] hover:text-white"
                  onClick={() => setShowQAOpen(true)}
                >
                  Create Subject
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right Col: Activity Feed */}
        <div className="rounded-[var(--radius-lg)] border border-[rgba(255,255,255,0.05)] bg-[rgba(255,255,255,0.02)] backdrop-blur-xl transition-[var(--tr)] hover:border-[rgba(255,255,255,0.1)]">
          <div className="border-b border-[rgba(255,255,255,0.05)] p-[20px_24px]">
            <div className="text-[16px] font-bold text-[var(--text)]">Recent Activity</div>
          </div>
          <div className="p-[20px_24px]">
            {state.activity.length > 0 ? (
              <div className="flex flex-col">
                {state.activity.map((act, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-[12px] border-b border-[rgba(255,255,255,0.05)] py-[12px] last:border-none"
                  >
                    <div
                      className="flex h-[32px] w-[32px] shrink-0 items-center justify-center rounded-[8px] text-[15px]"
                      style={{ backgroundColor: act.bg }}
                    >
                      {act.icon}
                    </div>
                    <div>
                      <div className="line-height-[1.55] text-[14px] text-[var(--text2)]">
                        {act.text}
                      </div>
                      <div className="mt-[4px] text-[12px] text-[var(--text3)]">{act.time}</div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-[30px] text-center text-[14px] text-[var(--text3)]">
                No recent activity recorded.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

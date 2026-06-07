"use client";

import React, { useContext } from "react";
import { AppContext } from "@/context/AppContext";

export default function Topbar() {
  const context = useContext(AppContext);
  if (!context) return null;

  const { page, toggleMobileSidebar, setShowQAOpen, setSearchQuery } = context;

  const titles: Record<string, string> = {
    dashboard: "Dashboard",
    subjects: "Subjects",
    calendar: "Calendar",
    tasks: "Tasks",
    notes: "Notes",
    deadlines: "Deadlines",
    files: "Files",
    links: "Link Vault",
    storage: "Storage",
    settings: "Settings",
  };

  const currentTitle = titles[page] || "Atlas";

  return (
    <div className="flex items-center gap-4 border-b border-[var(--border)] bg-[rgba(10,12,17,0.95)] px-7 py-[13px] backdrop-blur-[12px] shrink-0">
      <button
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border)] bg-transparent text-[var(--text2)] transition-[var(--tr)] hover:border-[var(--border2)] hover:bg-[var(--bg3)] hover:text-[var(--text)] md:hidden"
        onClick={toggleMobileSidebar}
      >
        <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      <div className="flex-1 text-[15px] font-semibold text-[var(--text)]">
        {currentTitle}
      </div>

      <div className="flex w-[260px] items-center gap-2 rounded-[var(--radius)] border border-[var(--border)] bg-[var(--bg3)] px-[14px] py-[7px] transition-[var(--tr)] focus-within:border-[rgba(99,102,241,0.5)] focus-within:bg-[var(--surface)] md:w-[260px] sm:w-auto sm:flex-1">
        <svg
          width="14"
          height="14"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          className="shrink-0 text-[var(--text3)]"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
        <input
          type="text"
          placeholder="Search files, notes, tasks…"
          className="flex-1 bg-transparent border-none text-[13px] text-[var(--text)] outline-none font-sans placeholder-[var(--text3)]"
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <button
        className="flex items-center gap-[6px] rounded-[var(--radius-sm)] bg-[var(--accent)] px-[14px] py-[7px] font-sans text-[13px] font-medium text-white transition-[var(--tr)] hover:bg-[var(--accent3)] whitespace-nowrap"
        onClick={() => setShowQAOpen(true)}
      >
        <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" />
        </svg>
        New
      </button>
    </div>
  );
}

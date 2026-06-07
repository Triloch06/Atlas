"use client";

import React, { useContext, useState } from "react";
import { AppContext } from "@/context/AppContext";
import { useAuthStore } from "@/store/authStore";

export default function Settings() {
  const context = useContext(AppContext);
  const { clearSession } = useAuthStore();
  
  if (!context) return null;

  const { state, updateSettings, showToast } = context;
  const settings = state.settings;

  const [workspaceName, setWorkspaceName] = useState(settings.workspaceName);
  const [semester, setSemester] = useState(settings.semester);
  const [accentColor, setAccentColor] = useState(settings.accentColor);
  const [darkMode, setDarkMode] = useState(settings.darkMode);

  const handleSave = async () => {
    await updateSettings({
      ...settings,
      workspaceName,
      semester,
      accentColor,
      darkMode,
    });
    showToast("Settings saved successfully!", "success");
  };

  const colors = [
    "#6366f1", // Indigo
    "#8b5cf6", // Violet
    "#ec4899", // Pink
    "#ef4444", // Red
    "#f59e0b", // Amber
    "#10b981", // Emerald
    "#14b8a6", // Teal
    "#3b82f6", // Blue
  ];

  return (
    <div className="mx-auto max-w-[800px] animate-[fadeUp_0.22s_ease]">
      <div className="mb-[24px]">
        <h1 className="text-[24px] font-bold text-[var(--text)]">Settings</h1>
        <p className="text-[13px] text-[var(--text3)]">Manage your workspace preferences and account.</p>
      </div>

      <div className="flex flex-col gap-[20px]">
        {/* Workspace Configuration */}
        <div className="rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-[24px]">
          <h2 className="mb-[16px] text-[15px] font-bold text-[var(--text)]">Workspace Configuration</h2>
          
          <div className="grid gap-[16px] md:grid-cols-2">
            <div>
              <label className="mb-[6px] block text-[11px] font-semibold uppercase tracking-[0.5px] text-[var(--text2)]">
                Workspace Name
              </label>
              <input
                type="text"
                value={workspaceName}
                onChange={(e) => setWorkspaceName(e.target.value)}
                className="w-full rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--bg3)] px-[14px] py-[10px] text-[13px] text-[var(--text)] outline-none transition-[var(--tr)] focus:border-[var(--accent)]"
              />
            </div>
            <div>
              <label className="mb-[6px] block text-[11px] font-semibold uppercase tracking-[0.5px] text-[var(--text2)]">
                Current Semester
              </label>
              <input
                type="text"
                value={semester}
                onChange={(e) => setSemester(e.target.value)}
                className="w-full rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--bg3)] px-[14px] py-[10px] text-[13px] text-[var(--text)] outline-none transition-[var(--tr)] focus:border-[var(--accent)]"
              />
            </div>
          </div>
        </div>

        {/* Appearance */}
        <div className="rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-[24px]">
          <h2 className="mb-[16px] text-[15px] font-bold text-[var(--text)]">Appearance</h2>
          
          <div className="mb-[20px]">
            <label className="mb-[10px] block text-[11px] font-semibold uppercase tracking-[0.5px] text-[var(--text2)]">
              Theme Mode
            </label>
            <div className="flex gap-[12px]">
              <button
                onClick={() => setDarkMode(false)}
                className={`flex flex-1 items-center justify-center gap-[8px] rounded-[var(--radius-sm)] border ${!darkMode ? 'border-[var(--accent)] bg-[rgba(99,102,241,0.05)] text-[var(--accent)]' : 'border-[var(--border)] bg-[var(--bg3)] text-[var(--text2)] hover:bg-[var(--bg4)]'} py-[10px] transition-[var(--tr)]`}
              >
                ☀️ Light
              </button>
              <button
                onClick={() => setDarkMode(true)}
                className={`flex flex-1 items-center justify-center gap-[8px] rounded-[var(--radius-sm)] border ${darkMode ? 'border-[var(--accent)] bg-[rgba(99,102,241,0.05)] text-[var(--accent)]' : 'border-[var(--border)] bg-[var(--bg3)] text-[var(--text2)] hover:bg-[var(--bg4)]'} py-[10px] transition-[var(--tr)]`}
              >
                🌙 Dark
              </button>
            </div>
          </div>

          <div>
            <label className="mb-[10px] block text-[11px] font-semibold uppercase tracking-[0.5px] text-[var(--text2)]">
              Accent Color
            </label>
            <div className="flex flex-wrap gap-[12px]">
              {colors.map((c) => (
                <div
                  key={c}
                  onClick={() => setAccentColor(c)}
                  className={`flex h-[36px] w-[36px] cursor-pointer items-center justify-center rounded-full transition-transform hover:scale-110 ${accentColor === c ? 'ring-2 ring-[var(--text)] ring-offset-2 ring-offset-[var(--bg)]' : ''}`}
                  style={{ backgroundColor: c }}
                >
                  {accentColor === c && <span className="text-white">✓</span>}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Database Connection */}
        <div className="rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-[24px]">
          <h2 className="mb-[16px] text-[15px] font-bold text-[var(--text)]">Cloud Connection</h2>
          
          <div className="rounded-[var(--radius-sm)] bg-[var(--bg3)] p-[16px]">
            <div className="mb-[8px] flex items-center gap-[8px]">
              <span className="flex h-[8px] w-[8px] rounded-full bg-[var(--green)]"></span>
              <span className="text-[13px] font-medium text-[var(--text)]">Connected to Supabase</span>
            </div>
            <div className="text-[12px] text-[var(--text3)]">
              Your personal data is securely synced to your own database instance.
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between pt-[10px]">
          <button
            onClick={() => {
              if (window.confirm("Are you sure you want to log out?")) {
                clearSession();
              }
            }}
            className="rounded-[var(--radius-sm)] border border-[var(--border)] px-[20px] py-[10px] text-[13px] font-medium text-[var(--red)] transition-[var(--tr)] hover:border-[var(--red)] hover:bg-[rgba(239,68,68,0.05)]"
          >
            Log Out
          </button>

          <button
            onClick={handleSave}
            className="rounded-[var(--radius-sm)] bg-[var(--accent)] px-[24px] py-[10px] text-[13px] font-medium text-white transition-[var(--tr)] hover:bg-[var(--accent3)]"
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}

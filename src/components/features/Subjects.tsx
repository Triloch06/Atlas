"use client";

import React, { useContext } from "react";
import { AppContext } from "@/context/AppContext";

export default function Subjects() {
  const context = useContext(AppContext);
  if (!context) return null;

  const { state, go, setShowQAOpen } = context;

  return (
    <div className="animate-[fadeUp_0.22s_ease]">
      <div className="mb-[20px] flex items-center justify-between">
        <div>
          <div className="text-[20px] font-bold text-[var(--text)]">
            {state.settings.semester}
          </div>
          <div className="mt-[2px] text-[13px] text-[var(--text3)]">
            {state.subjects.length} subjects · {state.settings.user.role}
          </div>
        </div>
        <button
          onClick={() => setShowQAOpen(true)}
          className="flex items-center gap-[6px] rounded-[var(--radius-sm)] bg-[var(--accent)] px-[14px] py-[7px] text-[13px] font-medium text-white transition-[var(--tr)] hover:bg-[var(--accent3)]"
        >
          + Add Subject
        </button>
      </div>

      <div className="grid grid-cols-1 gap-[14px] sm:grid-cols-2 lg:grid-cols-3">
        {state.subjects.map((s) => {
          const fCount = state.files.filter((f) => f.subject === s.id).length;
          const nCount = state.notes.filter((n) => n.subject === s.id).length;
          const tCount = state.tasks.filter((t) => t.subject === s.id && !t.done).length;
          const dCount = state.deadlines.filter((d) => d.subject === s.id).length;

          return (
            <div
              key={s.id}
              onClick={() => go("subject", s.id)}
              className="relative cursor-pointer overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-[20px] transition-[var(--tr)] hover:-translate-y-[2px] hover:border-[var(--border2)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.3)]"
            >
              <div
                className="absolute left-0 right-0 top-0 h-[3px] rounded-t-[var(--radius-lg)]"
                style={{ backgroundColor: s.color }}
              ></div>
              <div className="flex items-start justify-between">
                <div
                  className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-[10px] text-[20px]"
                  style={{ backgroundColor: `${s.color}15` }}
                >
                  {s.emoji}
                </div>
                <span
                  className="rounded-[20px] px-[7px] py-[2px] text-[10px] font-semibold"
                  style={{ backgroundColor: `${s.color}18`, color: s.color }}
                >
                  Sem {state.settings.semester.replace("Semester ", "")}
                </span>
              </div>
              <div className="mb-[2px] mt-[10px] text-[15px] font-bold text-[var(--text)]">
                {s.name}
              </div>
              <div className="text-[11px] text-[var(--text3)]">{s.desc}</div>
              
              <div className="mt-[14px] flex gap-[14px] border-t border-[var(--border)] pt-[14px]">
                <div className="flex flex-col gap-[1px]">
                  <div className="text-[16px] font-bold text-[var(--text)]">{fCount}</div>
                  <div className="text-[9px] uppercase tracking-[0.3px] text-[var(--text3)]">Files</div>
                </div>
                <div className="flex flex-col gap-[1px]">
                  <div className="text-[16px] font-bold text-[var(--text)]">{nCount}</div>
                  <div className="text-[9px] uppercase tracking-[0.3px] text-[var(--text3)]">Notes</div>
                </div>
                <div className="flex flex-col gap-[1px]">
                  <div className="text-[16px] font-bold text-[var(--text)]">{tCount}</div>
                  <div className="text-[9px] uppercase tracking-[0.3px] text-[var(--text3)]">Tasks</div>
                </div>
                <div className="flex flex-col gap-[1px]">
                  <div className="text-[16px] font-bold text-[var(--text)]">{dCount}</div>
                  <div className="text-[9px] uppercase tracking-[0.3px] text-[var(--text3)]">Deadlines</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {state.subjects.length === 0 && (
        <div className="flex flex-col items-center justify-center p-[44px_24px] text-center text-[var(--text3)]">
          <div className="mb-[10px] text-[34px] opacity-45">📚</div>
          <div className="mb-[4px] text-[14px] font-semibold text-[var(--text2)]">
            No subjects yet
          </div>
          <div className="text-[12px]">Click "Add Subject" to define your curriculum.</div>
        </div>
      )}
    </div>
  );
}

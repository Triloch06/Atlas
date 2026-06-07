"use client";

import React, { useContext } from "react";
import { AppContext } from "@/context/AppContext";

export default function Notes() {
  const context = useContext(AppContext);
  if (!context) return null;

  const { state, go, setShowQAOpen, deleteNote } = context;

  const getSubjectColor = (id: string) => {
    const s = state.subjects.find((x) => x.id === id);
    return s ? s.color : "#cbd5e1";
  };

  const getSubjectName = (id: string) => {
    const s = state.subjects.find((x) => x.id === id);
    return s ? s.name : id;
  };

  return (
    <div className="animate-[fadeUp_0.22s_ease]">
      <div className="mb-[20px] flex items-center justify-between">
        <div className="text-[13px] text-[var(--text3)]">
          {state.notes.length} notes · across {state.subjects.length} subjects
        </div>
        <button
          onClick={() => setShowQAOpen(true)}
          className="rounded-[var(--radius-sm)] bg-[var(--accent)] px-[14px] py-[7px] text-[13px] font-medium text-white transition-[var(--tr)] hover:bg-[var(--accent3)]"
        >
          + New Note
        </button>
      </div>

      <div className="grid grid-cols-1 gap-[16px] md:grid-cols-2 lg:grid-cols-3">
        {state.notes.length > 0 ? (
          state.notes.map((n) => {
            const sc = getSubjectColor(n.subject);
            return (
              <div
                key={n.id}
                className="cursor-pointer rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-[18px] transition-[var(--tr)] hover:-translate-y-[1px] hover:border-[var(--border2)] hover:shadow-[0_4px_12px_rgba(0,0,0,0.15)]"
              >
                <div className="mb-[8px] flex items-center gap-[8px]">
                  <span
                    className="inline-flex items-center gap-[3px] rounded-[20px] px-[7px] py-[2px] text-[10px] font-semibold"
                    style={{ backgroundColor: `${sc}15`, color: sc }}
                  >
                    {getSubjectName(n.subject)}
                  </span>
                  <span className="text-[10px] text-[var(--text3)]">{n.date}</span>
                  <span
                    className="ml-auto cursor-pointer text-[11px] text-[var(--red)] transition-[var(--tr)] hover:opacity-75"
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteNote(n.id);
                    }}
                  >
                    ✕
                  </span>
                </div>
                
                <div className="mb-[6px] text-[14px] font-semibold text-[var(--text)]">
                  {n.title}
                </div>
                <div className="line-clamp-3 text-[12px] leading-[1.65] text-[var(--text3)]">
                  {n.preview}
                </div>
                
                <div className="mt-[12px] flex items-center justify-between border-t border-[var(--border)] pt-[10px]">
                  <div className="flex flex-wrap gap-[4px]">
                    {(n.tags || []).map((t, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center rounded-[20px] bg-[rgba(99,102,241,0.15)] px-[7px] py-[2px] text-[10px] font-semibold text-[var(--accent2)]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <span
                    className="cursor-pointer text-[11px] font-medium text-[var(--accent2)] transition-[var(--tr)] hover:text-[var(--accent)]"
                    onClick={() => go("subject", n.subject)}
                  >
                    Open →
                  </span>
                </div>
              </div>
            );
          })
        ) : (
          <div className="col-span-full flex flex-col items-center justify-center p-[44px_24px] text-center text-[var(--text3)]">
            <div className="mb-[10px] text-[34px] opacity-45">📝</div>
            <div className="mb-[4px] text-[14px] font-semibold text-[var(--text2)]">
              No notes
            </div>
            <div className="text-[12px]">Click "New Note" to record database entries.</div>
          </div>
        )}
      </div>
    </div>
  );
}

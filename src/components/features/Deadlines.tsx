"use client";

import React, { useContext } from "react";
import { AppContext } from "@/context/AppContext";

export default function Deadlines() {
  const context = useContext(AppContext);
  if (!context) return null;

  const { state, setShowQAOpen, deleteDeadline } = context;

  const crit = state.deadlines.filter((d) => d.priority === "critical");
  const high = state.deadlines.filter((d) => d.priority === "high");
  const med = state.deadlines.filter((d) => d.priority === "medium" || d.priority === "low");

  const getSubjectColor = (id: string) => {
    const s = state.subjects.find((x) => x.id === id);
    return s ? s.color : "#cbd5e1";
  };

  const getSubjectName = (id: string) => {
    const s = state.subjects.find((x) => x.id === id);
    return s ? s.name : id;
  };

  const getPriorityColor = (p: string) => {
    if (p === "critical") return { bg: "rgba(239,68,68,0.15)", text: "var(--red)", name: "Critical" };
    if (p === "high") return { bg: "rgba(245,158,11,0.15)", text: "var(--amber)", name: "High" };
    return { bg: "rgba(99,102,241,0.15)", text: "var(--accent2)", name: "Medium" };
  };

  const renderDeadlineRow = (d: any) => {
    const sc = getSubjectColor(d.subject);
    const pColor = getPriorityColor(d.priority);
    const dateBg = d.priority === "critical" ? "rgba(239,68,68,0.12)" : d.priority === "high" ? "rgba(245,158,11,0.12)" : "var(--bg4)";
    const dateText = d.priority === "critical" ? "var(--red)" : d.priority === "high" ? "var(--amber)" : "var(--text)";

    return (
      <div
        key={d.id}
        className="flex items-center gap-[12px] border-t border-[var(--border)] p-[12px_16px] transition-[var(--tr)] hover:bg-[rgba(255,255,255,0.03)] first:border-0"
      >
        <div
          className="flex h-[42px] w-[42px] shrink-0 flex-col items-center justify-center rounded-[8px]"
          style={{ backgroundColor: dateBg }}
        >
          <div className="text-[17px] font-bold leading-none" style={{ color: dateText }}>
            {d.day}
          </div>
          <div className="mt-[1px] text-[9px] uppercase text-[var(--text3)]">{d.month}</div>
        </div>

        <div className="min-w-0 flex-1">
          <div className="mb-[3px] text-[13px] font-semibold text-[var(--text)]">{d.title}</div>
          <div className="mb-[6px] text-[11px] text-[var(--text3)]">{d.notes}</div>
          <div className="flex items-center gap-[6px]">
            <span
              className="inline-flex items-center gap-[3px] rounded-[20px] px-[7px] py-[2px] text-[10px] font-semibold"
              style={{ backgroundColor: `${sc}15`, color: sc }}
            >
              {getSubjectName(d.subject)}
            </span>
            <span
              className="inline-flex items-center gap-[3px] rounded-[20px] px-[7px] py-[2px] text-[10px] font-semibold"
              style={{ backgroundColor: pColor.bg, color: pColor.text }}
            >
              {pColor.name}
            </span>
            <span className="inline-flex items-center gap-[3px] rounded-[20px] bg-[rgba(155,164,192,0.08)] px-[7px] py-[2px] text-[10px] font-semibold text-[var(--text2)]">
              {d.cat || 'Exam'}
            </span>
            <span
              className="ml-auto cursor-pointer rounded-[20px] bg-[rgba(239,68,68,0.15)] px-[7px] py-[2px] text-[10px] font-semibold text-[var(--red)] transition-[var(--tr)] hover:bg-[rgba(239,68,68,0.25)]"
              onClick={() => deleteDeadline(d.id)}
            >
              Delete
            </span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="animate-[fadeUp_0.22s_ease]">
      <div className="mb-[20px] flex items-center justify-between">
        <div className="text-[13px] text-[var(--text3)]">
          {state.deadlines.length} deadlines monitored
        </div>
        <button
          onClick={() => setShowQAOpen(true)}
          className="rounded-[var(--radius-sm)] bg-[var(--accent)] px-[14px] py-[7px] text-[13px] font-medium text-white transition-[var(--tr)] hover:bg-[var(--accent3)]"
        >
          + Add Deadline
        </button>
      </div>

      {crit.length > 0 && (
        <div className="mb-[18px]">
          <div className="mb-[12px] flex items-center justify-between">
            <div className="text-[13px] font-semibold text-[var(--red)]">🔴 Critical</div>
          </div>
          <div className="overflow-hidden rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)]">
            {crit.map(renderDeadlineRow)}
          </div>
        </div>
      )}

      {high.length > 0 && (
        <div className="mb-[18px]">
          <div className="mb-[12px] flex items-center justify-between">
            <div className="text-[13px] font-semibold text-[var(--amber)]">🟡 High Priority</div>
          </div>
          <div className="overflow-hidden rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)]">
            {high.map(renderDeadlineRow)}
          </div>
        </div>
      )}

      {med.length > 0 && (
        <div className="mb-[18px]">
          <div className="mb-[12px] flex items-center justify-between">
            <div className="text-[13px] font-semibold text-[var(--text)]">📅 Upcoming</div>
          </div>
          <div className="overflow-hidden rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)]">
            {med.map(renderDeadlineRow)}
          </div>
        </div>
      )}

      {state.deadlines.length === 0 && (
        <div className="flex flex-col items-center justify-center p-[44px_24px] text-center text-[var(--text3)]">
          <div className="mb-[10px] text-[34px] opacity-45">⏰</div>
          <div className="mb-[4px] text-[14px] font-semibold text-[var(--text2)]">
            No deadlines scheduled
          </div>
          <div className="text-[12px]">Define exam and assignment dates to avoid missing tasks.</div>
        </div>
      )}
    </div>
  );
}

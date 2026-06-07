"use client";

import React, { useContext } from "react";
import { AppContext } from "@/context/AppContext";

export default function Tasks() {
  const context = useContext(AppContext);
  if (!context) return null;

  const { state, setShowQAOpen, toggleTask, deleteTask } = context;

  const pending = state.tasks.filter((t) => t.status === "pending" && !t.done);
  const inprogress = state.tasks.filter((t) => t.status === "inprogress" && !t.done);
  const done = state.tasks.filter((t) => t.done || t.status === "done");

  const getSubjectColor = (id: string) => {
    const s = state.subjects.find((x) => x.id === id);
    return s ? s.color : "#cbd5e1";
  };

  const getSubjectName = (id: string) => {
    const s = state.subjects.find((x) => x.id === id);
    return s ? s.name : id;
  };

  const getPriorityColor = (p: string) => {
    if (p === "critical") return { bg: "rgba(239,68,68,0.15)", text: "var(--red)" };
    if (p === "high") return { bg: "rgba(245,158,11,0.15)", text: "var(--amber)" };
    return { bg: "rgba(99,102,241,0.15)", text: "var(--accent2)" };
  };

  const renderTaskCard = (t: any) => {
    const sc = getSubjectColor(t.subject);
    const pColor = getPriorityColor(t.priority);

    return (
      <div
        key={t.id}
        className="mb-[8px] cursor-pointer rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] p-[12px] transition-[var(--tr)] last:mb-0 hover:-translate-y-[1px] hover:border-[var(--border2)] hover:shadow-[0_4px_12px_rgba(0,0,0,0.2)]"
      >
        <div className="flex items-start justify-between">
          <div
            className="flex-1 text-[13px] font-medium leading-[1.4] text-[var(--text)]"
            onClick={() => toggleTask(t.id)}
          >
            {t.title}
          </div>
          <span
            className="ml-[8px] cursor-pointer text-[11px] text-[var(--red)]"
            onClick={(e) => {
              e.stopPropagation();
              deleteTask(t.id);
            }}
          >
            ✕
          </span>
        </div>
        <div
          className="mb-[8px] line-clamp-2 overflow-hidden text-[11px] text-[var(--text3)]"
          onClick={() => toggleTask(t.id)}
        >
          {t.desc}
        </div>
        <div className="flex flex-wrap items-center gap-[6px]" onClick={() => toggleTask(t.id)}>
          <span
            className="inline-flex items-center gap-[3px] rounded-[20px] px-[7px] py-[2px] text-[10px] font-semibold"
            style={{ backgroundColor: `${sc}15`, color: sc }}
          >
            {getSubjectName(t.subject)}
          </span>
          <span
            className="inline-flex items-center gap-[3px] rounded-[20px] px-[7px] py-[2px] text-[10px] font-semibold"
            style={{ backgroundColor: pColor.bg, color: pColor.text }}
          >
            {t.priority}
          </span>
        </div>
        <div className="mt-[6px] text-[11px] text-[var(--text3)]" onClick={() => toggleTask(t.id)}>
          📅 Due {t.due}
        </div>
      </div>
    );
  };

  return (
    <div className="animate-[fadeUp_0.22s_ease]">
      <div className="mb-[20px] flex items-center justify-between">
        <div className="text-[13px] text-[var(--text3)]">
          {pending.length + inprogress.length} pending · {done.length} completed
        </div>
        <div className="flex gap-[8px]">
          <button
            onClick={() => setShowQAOpen(true)}
            className="rounded-[var(--radius-sm)] bg-[var(--accent)] px-[14px] py-[7px] text-[13px] font-medium text-white transition-[var(--tr)] hover:bg-[var(--accent3)]"
          >
            + Add Task
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 items-start gap-[16px] md:grid-cols-3">
        {/* Pending Col */}
        <div className="rounded-[var(--radius)] bg-[var(--bg3)] p-[14px]">
          <div className="mb-[12px] flex items-center justify-between">
            <div className="text-[12px] font-semibold uppercase tracking-[0.5px] text-[var(--text2)]">
              📋 Pending
            </div>
            <div className="rounded-[10px] bg-[var(--bg4)] px-[7px] py-[2px] text-[11px] text-[var(--text3)]">
              {pending.length}
            </div>
          </div>
          {pending.length > 0 ? (
            pending.map(renderTaskCard)
          ) : (
            <div className="py-[20px] text-center text-[12px] text-[var(--text3)]">
              No pending items
            </div>
          )}
        </div>

        {/* In Progress Col */}
        <div className="rounded-[var(--radius)] bg-[var(--bg3)] p-[14px]">
          <div className="mb-[12px] flex items-center justify-between">
            <div className="text-[12px] font-semibold uppercase tracking-[0.5px] text-[var(--text2)]">
              ⚡ In Progress
            </div>
            <div className="rounded-[10px] bg-[var(--bg4)] px-[7px] py-[2px] text-[11px] text-[var(--text3)]">
              {inprogress.length}
            </div>
          </div>
          {inprogress.length > 0 ? (
            inprogress.map(renderTaskCard)
          ) : (
            <div className="py-[20px] text-center text-[12px] text-[var(--text3)]">
              No active tasks
            </div>
          )}
        </div>

        {/* Completed Col */}
        <div className="rounded-[var(--radius)] bg-[var(--bg3)] p-[14px]">
          <div className="mb-[12px] flex items-center justify-between">
            <div className="text-[12px] font-semibold uppercase tracking-[0.5px] text-[var(--green)]">
              ✅ Completed
            </div>
            <div className="rounded-[10px] bg-[var(--bg4)] px-[7px] py-[2px] text-[11px] text-[var(--text3)]">
              {done.length}
            </div>
          </div>
          {done.length > 0 ? (
            done.map(renderTaskCard)
          ) : (
            <div className="py-[20px] text-center text-[12px] text-[var(--text3)]">
              No completed tasks
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

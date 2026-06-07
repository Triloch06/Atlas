"use client";

import React, { useContext } from "react";
import { AppContext } from "@/context/AppContext";

export default function Links() {
  const context = useContext(AppContext);
  if (!context) return null;

  const { state, setShowQAOpen, deleteLink } = context;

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
          {state.links.length} bookmarks saved
        </div>
        <button
          onClick={() => setShowQAOpen(true)}
          className="rounded-[var(--radius-sm)] bg-[var(--accent)] px-[14px] py-[7px] text-[13px] font-medium text-white transition-[var(--tr)] hover:bg-[var(--accent3)]"
        >
          + Save Link
        </button>
      </div>

      <div className="flex flex-col gap-[10px]">
        {state.links.length > 0 ? (
          state.links.map((l) => {
            const sc = getSubjectColor(l.subject);
            return (
              <div
                key={l.id}
                className="flex cursor-pointer items-start gap-[12px] rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)] p-[16px] transition-[var(--tr)] hover:border-[var(--border2)] hover:-translate-y-[1px]"
              >
                <div className="flex h-[32px] w-[32px] shrink-0 items-center justify-center rounded-[8px] bg-[var(--bg4)] text-[16px]">
                  {l.emoji}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="mb-[2px] flex items-center gap-[8px]">
                    <div className="text-[13px] font-semibold text-[var(--text)]">{l.title}</div>
                  </div>
                  <div className="truncate text-[11px] text-[var(--accent2)]">{l.url}</div>
                  <div className="mt-[4px] line-clamp-2 text-[12px] text-[var(--text2)]">
                    {l.desc}
                  </div>
                  
                  <div className="mt-[8px] flex flex-wrap items-center gap-[6px]">
                    <span
                      className="inline-flex items-center gap-[3px] rounded-[20px] px-[7px] py-[2px] text-[10px] font-semibold"
                      style={{ backgroundColor: `${sc}15`, color: sc }}
                    >
                      {getSubjectName(l.subject)}
                    </span>
                    {(l.tags || []).map((t, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center rounded-[20px] bg-[rgba(155,164,192,0.08)] px-[7px] py-[2px] text-[10px] font-semibold text-[var(--text2)]"
                      >
                        {t}
                      </span>
                    ))}
                    <div className="ml-auto flex gap-[12px]">
                      <span
                        className="cursor-pointer text-[11px] font-medium text-[var(--accent2)] transition-[var(--tr)] hover:text-[var(--accent)]"
                        onClick={(e) => {
                          e.stopPropagation();
                          let formattedUrl = l.url;
                          if (!formattedUrl.startsWith("http")) {
                            formattedUrl = "https://" + formattedUrl;
                          }
                          window.open(formattedUrl, "_blank");
                        }}
                      >
                        Open ↗
                      </span>
                      <span
                        className="cursor-pointer text-[11px] font-medium text-[var(--red)] transition-[var(--tr)] hover:opacity-75"
                        onClick={(e) => {
                          e.stopPropagation();
                          deleteLink(l.id);
                        }}
                      >
                        Delete
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <div className="flex flex-col items-center justify-center p-[44px_24px] text-center text-[var(--text3)]">
            <div className="mb-[10px] text-[34px] opacity-45">🔗</div>
            <div className="mb-[4px] text-[14px] font-semibold text-[var(--text2)]">
              No resources saved
            </div>
            <div className="text-[12px]">Save documentation, github code, and papers here.</div>
          </div>
        )}
      </div>
    </div>
  );
}

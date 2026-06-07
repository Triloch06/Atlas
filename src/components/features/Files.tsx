"use client";

import React, { useContext } from "react";
import { AppContext } from "@/context/AppContext";

export default function Files() {
  const context = useContext(AppContext);
  if (!context) return null;

  const { state, fileTab, setFileTab, setShowQAOpen, deleteFile, setPreviewFileId } = context;

  const filteredFiles = state.files.filter((f) => {
    if (fileTab === "pdf") return f.type === "pdf";
    if (fileTab === "slides") return f.type === "pptx";
    if (fileTab === "docs") return f.type === "docx";
    return true;
  });

  const getSubjectColor = (id: string) => {
    const s = state.subjects.find((x) => x.id === id);
    return s ? s.color : "#cbd5e1";
  };

  const getSubjectName = (id: string) => {
    const s = state.subjects.find((x) => x.id === id);
    return s ? s.name : id;
  };

  const getIconStyle = (type: string) => {
    if (type === "pdf") return "bg-[rgba(239,68,68,0.12)] text-[var(--red)]";
    if (type === "pptx") return "bg-[rgba(245,158,11,0.12)] text-[var(--amber)]";
    return "bg-[rgba(99,102,241,0.12)] text-[var(--accent2)]";
  };

  return (
    <div className="animate-[fadeUp_0.22s_ease]">
      <div className="mb-[16px] flex items-center justify-between">
        <div className="flex gap-[2px] rounded-[var(--radius-sm)] bg-[var(--bg3)] p-[4px]">
          {["all", "pdf", "slides", "docs"].map((tab) => (
            <div
              key={tab}
              onClick={() => setFileTab(tab)}
              className={`cursor-pointer rounded-[6px] px-[14px] py-[6px] text-[12px] font-medium transition-[var(--tr)] ${
                fileTab === tab
                  ? "bg-[var(--surface)] text-[var(--text)]"
                  : "text-[var(--text3)] hover:text-[var(--text2)]"
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </div>
          ))}
        </div>
        <button
          onClick={() => setShowQAOpen(true)}
          className="rounded-[var(--radius-sm)] bg-[var(--accent)] px-[14px] py-[7px] text-[13px] font-medium text-white transition-[var(--tr)] hover:bg-[var(--accent3)]"
        >
          + Upload
        </button>
      </div>

      <div className="mb-[14px] overflow-hidden rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface)]">
        <div className="grid grid-cols-[1fr_90px_70px_100px_90px] items-center gap-[12px] border-b border-[var(--border)] bg-[var(--bg3)] px-[16px] py-[10px] sm:grid-cols-[1fr_120px_80px_120px_100px]">
          <span className="text-[10px] font-semibold uppercase text-[var(--text3)]">Name</span>
          <span className="text-[10px] font-semibold uppercase text-[var(--text3)]">Subject</span>
          <span className="text-[10px] font-semibold uppercase text-[var(--text3)]">Size</span>
          <span className="text-[10px] font-semibold uppercase text-[var(--text3)]">Uploaded</span>
          <span className="text-[10px] font-semibold uppercase text-[var(--text3)]">Actions</span>
        </div>

        {filteredFiles.length > 0 ? (
          filteredFiles.map((f) => {
            const sc = getSubjectColor(f.subject);
            return (
              <div
                key={f.id}
                className="grid cursor-pointer grid-cols-[1fr_90px_70px_100px_90px] items-center gap-[12px] border-t border-[var(--border)] px-[16px] py-[10px] transition-[var(--tr)] first:border-0 hover:bg-[rgba(255,255,255,0.02)] sm:grid-cols-[1fr_120px_80px_120px_100px]"
                onClick={() => setPreviewFileId(f.id)}
              >
                <div className="flex min-w-0 items-center gap-[10px]">
                  <div className={`flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[8px] text-[16px] ${getIconStyle(f.type)}`}>
                    {f.emoji}
                  </div>
                  <div className="min-w-0">
                    <div className="truncate text-[13px] font-medium text-[var(--text)]">{f.name}</div>
                    <div className="uppercase text-[10px] text-[var(--text3)]">{f.type}</div>
                  </div>
                </div>
                <div>
                  <span
                    className="inline-flex items-center rounded-[20px] px-[7px] py-[2px] text-[10px] font-semibold"
                    style={{ backgroundColor: `${sc}15`, color: sc }}
                  >
                    {getSubjectName(f.subject)}
                  </span>
                </div>
                <div className="text-[12px] text-[var(--text3)]">{f.size}</div>
                <div className="text-[12px] text-[var(--text3)]">{f.date}</div>
                <div className="flex gap-[5px]">
                  <button
                    className="rounded-[20px] bg-[rgba(99,102,241,0.15)] px-[7px] py-[2px] text-[10px] font-semibold text-[var(--accent2)] transition-[var(--tr)] hover:bg-[rgba(99,102,241,0.25)]"
                    onClick={(e) => {
                      e.stopPropagation();
                      setPreviewFileId(f.id);
                    }}
                  >
                    Open
                  </button>
                  <button
                    className="rounded-[20px] bg-[rgba(239,68,68,0.15)] px-[7px] py-[2px] text-[10px] font-semibold text-[var(--red)] transition-[var(--tr)] hover:bg-[rgba(239,68,68,0.25)]"
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteFile(f.id);
                    }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            );
          })
        ) : (
          <div className="p-[20px] text-center text-[var(--text3)]">
            No files found in this category
          </div>
        )}
      </div>

      <div
        className="cursor-pointer rounded-[var(--radius)] border-[2px] border-dashed border-[var(--border2)] p-[30px] text-center transition-[var(--tr)] hover:border-[var(--accent)] hover:bg-[rgba(99,102,241,0.04)]"
        onClick={() => setShowQAOpen(true)}
      >
        <div className="mb-[8px] text-[28px]">☁️</div>
        <div className="mb-[4px] text-[14px] font-semibold text-[var(--text)]">Upload Study Material</div>
        <div className="text-[12px] text-[var(--text3)]">
          Select a file to securely store in the cloud. We support PDFs, Presentations, and Documents.
        </div>
      </div>
    </div>
  );
}

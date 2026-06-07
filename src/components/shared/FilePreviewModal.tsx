"use client";

import React, { useContext } from "react";
import { AppContext } from "@/context/AppContext";

export default function FilePreviewModal() {
  const context = useContext(AppContext);
  if (!context) return null;

  const { state, previewFileId, setPreviewFileId } = context;

  if (previewFileId === null) return null;

  const file = state.files.find((f) => f.id === previewFileId);

  if (!file) {
    setPreviewFileId(null);
    return null;
  }

  const isImage = ["png", "jpg", "jpeg", "gif", "webp"].includes(file.type);
  const isVideo = ["mp4", "webm", "ogg"].includes(file.type);
  const isPdf = file.type === "pdf";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md">
      <div className="flex h-[90vh] w-[90vw] max-w-[1200px] flex-col overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border2)] bg-[var(--bg2)] animate-[fadeUp_0.2s_ease]">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[var(--border)] bg-[rgba(10,12,17,0.95)] px-[20px] py-[14px]">
          <div className="flex items-center gap-[10px]">
            <div className="flex h-[32px] w-[32px] items-center justify-center rounded-[8px] bg-[rgba(99,102,241,0.12)] text-[14px]">
              {file.emoji}
            </div>
            <div>
              <div className="text-[14px] font-bold text-[var(--text)]">{file.name}</div>
              <div className="text-[11px] text-[var(--text3)]">
                {file.size} · {file.type.toUpperCase()}
              </div>
            </div>
          </div>
          <div className="flex gap-[12px]">
            {file.url && (
              <a
                href={file.url}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-[6px] rounded-[var(--radius-sm)] border border-[var(--border)] px-[12px] py-[6px] text-[12px] font-medium text-[var(--text2)] transition-[var(--tr)] hover:border-[var(--border2)] hover:bg-[var(--bg3)] hover:text-[var(--text)]"
              >
                Download
              </a>
            )}
            <button
              onClick={() => setPreviewFileId(null)}
              className="flex h-[32px] w-[32px] items-center justify-center rounded-[var(--radius-sm)] border border-[var(--border)] text-[14px] text-[var(--text3)] transition-[var(--tr)] hover:border-[var(--red)] hover:bg-[rgba(239,68,68,0.1)] hover:text-[var(--red)]"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex flex-1 items-center justify-center overflow-auto bg-[var(--bg)] p-[20px]">
          {isImage ? (
            <img src={file.url} alt={file.name} className="max-h-full max-w-full rounded-[8px] object-contain" />
          ) : isVideo ? (
            <video src={file.url} controls className="max-h-full max-w-full rounded-[8px]" />
          ) : isPdf ? (
            <iframe src={file.url} className="h-full w-full rounded-[8px] border-none bg-white" />
          ) : (
            <div className="flex flex-col items-center justify-center text-[var(--text3)]">
              <div className="mb-[16px] text-[64px] opacity-50">{file.emoji}</div>
              <div className="mb-[8px] text-[16px] font-medium text-[var(--text)]">No Preview Available</div>
              <div className="mb-[20px] text-[13px]">This file type cannot be previewed in the browser.</div>
              {file.url && (
                <a
                  href={file.url}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-[var(--radius-sm)] bg-[var(--accent)] px-[16px] py-[8px] text-[13px] font-medium text-white transition-[var(--tr)] hover:bg-[var(--accent3)]"
                >
                  Open / Download File
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

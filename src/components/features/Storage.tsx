"use client";

import React, { useContext } from "react";
import { AppContext } from "@/context/AppContext";

export default function Storage() {
  const context = useContext(AppContext);
  if (!context) return null;

  const { state } = context;

  // Calculate used storage based on files
  let totalBytes = 0;
  state.files.forEach((f) => {
    const sizeStr = f.size.toLowerCase();
    let bytes = 0;
    if (sizeStr.includes("mb")) {
      bytes = parseFloat(sizeStr.replace("mb", "").trim()) * 1024 * 1024;
    } else if (sizeStr.includes("kb")) {
      bytes = parseFloat(sizeStr.replace("kb", "").trim()) * 1024;
    } else if (sizeStr.includes("gb")) {
      bytes = parseFloat(sizeStr.replace("gb", "").trim()) * 1024 * 1024 * 1024;
    }
    totalBytes += bytes;
  });

  const MAX_BYTES = 1 * 1024 * 1024 * 1024; // 1 GB Supabase free tier
  const usedPercent = Math.min((totalBytes / MAX_BYTES) * 100, 100);
  
  const formatBytes = (b: number) => {
    if (b === 0) return "0 MB";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(b) / Math.log(k));
    return parseFloat((b / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  const usedFormatted = formatBytes(totalBytes);
  const totalFormatted = "1 GB";

  return (
    <div className="mx-auto max-w-[800px] animate-[fadeUp_0.22s_ease]">
      <div className="mb-[24px]">
        <h1 className="text-[24px] font-bold text-[var(--text)]">Storage</h1>
        <p className="text-[13px] text-[var(--text3)]">Manage your cloud storage capacity.</p>
      </div>

      <div className="flex flex-col gap-[20px]">
        
        {/* Usage Overview */}
        <div className="rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-[24px]">
          <div className="mb-[24px] flex items-end justify-between">
            <div>
              <div className="text-[32px] font-bold text-[var(--text)] leading-none mb-[4px]">
                {usedFormatted}
              </div>
              <div className="text-[13px] text-[var(--text3)]">
                Used of {totalFormatted} total capacity
              </div>
            </div>
            <div className="text-[14px] font-bold text-[var(--accent)]">
              {usedPercent.toFixed(1)}%
            </div>
          </div>

          {/* Progress Bar */}
          <div className="h-[12px] w-full overflow-hidden rounded-full bg-[var(--bg3)]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[var(--accent)] to-[var(--accent2)] transition-all duration-1000 ease-out"
              style={{ width: `${Math.max(usedPercent, 1)}%` }}
            ></div>
          </div>

          <div className="mt-[20px] rounded-[var(--radius-sm)] bg-[rgba(99,102,241,0.05)] p-[14px] text-[12px] leading-[1.6] text-[var(--text2)]">
            <span className="font-semibold text-[var(--accent)]">Cloud Sync Enabled:</span> All files are securely stored in your personal Supabase Storage Bucket. You are currently on the Supabase Free Tier which includes 1GB of storage space.
          </div>
        </div>

        {/* Breakdown */}
        <div className="rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-[24px]">
          <h2 className="mb-[16px] text-[15px] font-bold text-[var(--text)]">Storage Breakdown</h2>
          
          <div className="flex flex-col gap-[12px]">
            <div className="flex items-center justify-between border-b border-[var(--border)] pb-[12px]">
              <div className="flex items-center gap-[10px]">
                <div className="flex h-[32px] w-[32px] items-center justify-center rounded-[8px] bg-[rgba(99,102,241,0.1)] text-[16px]">📄</div>
                <div>
                  <div className="text-[13px] font-semibold text-[var(--text)]">Documents & PDFs</div>
                  <div className="text-[11px] text-[var(--text3)]">{state.files.filter(f => ['pdf','docx'].includes(f.type)).length} files</div>
                </div>
              </div>
            </div>
            
            <div className="flex items-center justify-between border-b border-[var(--border)] pb-[12px]">
              <div className="flex items-center gap-[10px]">
                <div className="flex h-[32px] w-[32px] items-center justify-center rounded-[8px] bg-[rgba(245,158,11,0.1)] text-[16px]">📊</div>
                <div>
                  <div className="text-[13px] font-semibold text-[var(--text)]">Presentations</div>
                  <div className="text-[11px] text-[var(--text3)]">{state.files.filter(f => ['pptx'].includes(f.type)).length} files</div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-[10px]">
                <div className="flex h-[32px] w-[32px] items-center justify-center rounded-[8px] bg-[rgba(239,68,68,0.1)] text-[16px]">🖼️</div>
                <div>
                  <div className="text-[13px] font-semibold text-[var(--text)]">Images & Media</div>
                  <div className="text-[11px] text-[var(--text3)]">{state.files.filter(f => ['png','jpg','jpeg','gif'].includes(f.type)).length} files</div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

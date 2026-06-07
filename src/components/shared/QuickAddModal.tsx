"use client";

import React, { useContext, useState } from "react";
import { AppContext } from "@/context/AppContext";

export default function QuickAddModal() {
  const context = useContext(AppContext);
  if (!context) return null;

  const { state, showQAOpen, setShowQAOpen, addSubject, addTask, addNote, addDeadline, addFile, addLink } = context;

  const [activeTab, setActiveTab] = useState<"task" | "note" | "file" | "deadline" | "link" | "subject">("task");
  
  // Form State
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [subjectId, setSubjectId] = useState("");
  const [priority, setPriority] = useState("medium");
  const [dueDate, setDueDate] = useState("");
  const [fileObj, setFileObj] = useState<File | null>(null);
  const [url, setUrl] = useState("");
  const [tags, setTags] = useState("");

  if (!showQAOpen) return null;

  const resetForm = () => {
    setTitle("");
    setDesc("");
    setSubjectId(state.subjects.length > 0 ? state.subjects[0].id : "");
    setPriority("medium");
    setDueDate("");
    setFileObj(null);
    setUrl("");
    setTags("");
  };

  const close = () => {
    setShowQAOpen(false);
    resetForm();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    let success = false;
    
    if (activeTab === "subject") {
      success = await addSubject(title, title, desc, "📚", "#6366f1");
    } else if (activeTab === "task") {
      success = await addTask(title, desc, subjectId, priority, dueDate);
    } else if (activeTab === "note") {
      success = await addNote(title, desc, subjectId, tags);
    } else if (activeTab === "deadline") {
      success = await addDeadline(title, desc, subjectId, "Exam", priority, dueDate);
    } else if (activeTab === "link") {
      success = await addLink(title, url, desc, subjectId, "🔗", tags);
    } else if (activeTab === "file") {
      if (!fileObj) return;
      const type = fileObj.name.split('.').pop()?.toLowerCase() || 'unknown';
      success = await addFile(fileObj, title || fileObj.name, type, subjectId);
    }

    if (success) {
      close();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
      <div className="w-full max-w-[500px] rounded-[var(--radius-lg)] border border-[var(--border2)] bg-[var(--bg2)] p-[28px] animate-[fadeUp_0.2s_ease]">
        <div className="mb-[20px] flex items-center justify-between">
          <div className="text-[16px] font-bold text-[var(--text)]">Quick Add</div>
          <button onClick={close} className="text-[14px] text-[var(--text3)] hover:text-[var(--red)]">✕</button>
        </div>

        <div className="mb-[20px] flex gap-[2px] rounded-[var(--radius-sm)] bg-[var(--bg3)] p-[4px] overflow-x-auto">
          {(["task", "note", "file", "deadline", "link", "subject"] as const).map((tab) => (
            <div
              key={tab}
              onClick={() => { setActiveTab(tab); resetForm(); }}
              className={`cursor-pointer rounded-[6px] px-[12px] py-[6px] text-[12px] font-medium transition-[var(--tr)] capitalize whitespace-nowrap ${
                activeTab === tab
                  ? "bg-[var(--surface)] text-[var(--text)]"
                  : "text-[var(--text3)] hover:text-[var(--text2)]"
              }`}
            >
              {tab}
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-[12px]">
          {/* Title */}
          <div>
            <label className="mb-[6px] block text-[11px] font-semibold uppercase tracking-[0.5px] text-[var(--text2)]">
              {activeTab === "subject" ? "Subject Name" : "Title / Name"}
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--bg3)] px-[12px] py-[8px] text-[13px] text-[var(--text)] outline-none transition-[var(--tr)] focus:border-[var(--accent)] focus:bg-[var(--surface)]"
              placeholder="Enter title..."
            />
          </div>

          {/* Subject Selector */}
          {activeTab !== "subject" && (
            <div>
              <label className="mb-[6px] block text-[11px] font-semibold uppercase tracking-[0.5px] text-[var(--text2)]">
                Subject
              </label>
              <select
                required
                value={subjectId}
                onChange={(e) => setSubjectId(e.target.value)}
                className="w-full rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--bg3)] px-[12px] py-[8px] text-[13px] text-[var(--text)] outline-none transition-[var(--tr)] focus:border-[var(--accent)] focus:bg-[var(--surface)]"
              >
                <option value="" disabled>Select Subject...</option>
                {state.subjects.map((s) => (
                  <option key={s.id} value={s.id}>{s.name}</option>
                ))}
              </select>
            </div>
          )}

          {/* File Upload */}
          {activeTab === "file" && (
            <div>
              <label className="mb-[6px] block text-[11px] font-semibold uppercase tracking-[0.5px] text-[var(--text2)]">
                File
              </label>
              <input
                type="file"
                required
                onChange={(e) => setFileObj(e.target.files?.[0] || null)}
                className="w-full text-[13px] text-[var(--text)]"
              />
            </div>
          )}

          {/* URL */}
          {activeTab === "link" && (
            <div>
              <label className="mb-[6px] block text-[11px] font-semibold uppercase tracking-[0.5px] text-[var(--text2)]">
                URL
              </label>
              <input
                type="url"
                required
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="w-full rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--bg3)] px-[12px] py-[8px] text-[13px] text-[var(--text)] outline-none transition-[var(--tr)] focus:border-[var(--accent)] focus:bg-[var(--surface)]"
                placeholder="https://..."
              />
            </div>
          )}

          {/* Priority & Date */}
          {(activeTab === "task" || activeTab === "deadline") && (
            <div className="flex gap-[12px]">
              <div className="flex-1">
                <label className="mb-[6px] block text-[11px] font-semibold uppercase tracking-[0.5px] text-[var(--text2)]">
                  Priority
                </label>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                  className="w-full rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--bg3)] px-[12px] py-[8px] text-[13px] text-[var(--text)] outline-none transition-[var(--tr)] focus:border-[var(--accent)] focus:bg-[var(--surface)]"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                  <option value="critical">Critical</option>
                </select>
              </div>
              <div className="flex-1">
                <label className="mb-[6px] block text-[11px] font-semibold uppercase tracking-[0.5px] text-[var(--text2)]">
                  Date
                </label>
                <input
                  type="date"
                  required={activeTab === "deadline"}
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  className="w-full rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--bg3)] px-[12px] py-[8px] text-[13px] text-[var(--text)] outline-none transition-[var(--tr)] focus:border-[var(--accent)] focus:bg-[var(--surface)]"
                />
              </div>
            </div>
          )}

          {/* Tags */}
          {(activeTab === "note" || activeTab === "link") && (
            <div>
              <label className="mb-[6px] block text-[11px] font-semibold uppercase tracking-[0.5px] text-[var(--text2)]">
                Tags (comma separated)
              </label>
              <input
                type="text"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                className="w-full rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--bg3)] px-[12px] py-[8px] text-[13px] text-[var(--text)] outline-none transition-[var(--tr)] focus:border-[var(--accent)] focus:bg-[var(--surface)]"
                placeholder="e.g. study, urgent, reference"
              />
            </div>
          )}

          {/* Description */}
          {activeTab !== "file" && (
            <div>
              <label className="mb-[6px] block text-[11px] font-semibold uppercase tracking-[0.5px] text-[var(--text2)]">
                Description / Details
              </label>
              <textarea
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                rows={3}
                className="w-full resize-none rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--bg3)] px-[12px] py-[8px] text-[13px] text-[var(--text)] outline-none transition-[var(--tr)] focus:border-[var(--accent)] focus:bg-[var(--surface)]"
                placeholder="Add more context..."
              />
            </div>
          )}

          <div className="mt-[8px] flex justify-end gap-[8px]">
            <button
              type="button"
              onClick={close}
              className="rounded-[var(--radius-sm)] px-[14px] py-[8px] text-[13px] font-medium text-[var(--text2)] transition-[var(--tr)] hover:bg-[var(--bg3)] hover:text-[var(--text)]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-[var(--radius-sm)] bg-[var(--accent)] px-[14px] py-[8px] text-[13px] font-medium text-white transition-[var(--tr)] hover:bg-[var(--accent3)]"
            >
              Save {activeTab}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

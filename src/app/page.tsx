"use client";

import React, { useContext, useEffect } from "react";
import { AppContext } from "@/context/AppContext";
import { useAuthStore } from "@/store/authStore";
import Sidebar from "@/components/layout/Sidebar";
import Topbar from "@/components/layout/Topbar";
import Dashboard from "@/components/features/Dashboard";
import Subjects from "@/components/features/Subjects";
import Tasks from "@/components/features/Tasks";
import Notes from "@/components/features/Notes";
import Deadlines from "@/components/features/Deadlines";
import Files from "@/components/features/Files";
import Links from "@/components/features/Links";
import Storage from "@/components/features/Storage";
import Settings from "@/components/features/Settings";
import LoginView from "@/components/auth/LoginView";
import QuickAddModal from "@/components/shared/QuickAddModal";
import FilePreviewModal from "@/components/shared/FilePreviewModal";

export default function AppShell() {
  const context = useContext(AppContext);
  const { isAuthenticated, isInitializing, setInitializing } = useAuthStore();

  useEffect(() => {
    const checkAuth = async () => {
      setInitializing(false);
    };
    checkAuth();
  }, [setInitializing]);

  if (!context) return null;
  if (isInitializing) return <div className="flex h-screen w-full items-center justify-center bg-[var(--bg)] text-[var(--text)]">Loading Workspace...</div>;
  if (!isAuthenticated) return <LoginView />;

  const { page, toasts, removeToast } = context;

  const renderView = () => {
    switch (page) {
      case "dashboard":
        return <Dashboard />;
      case "subjects":
        return <Subjects />;
      case "tasks":
        return <Tasks />;
      case "notes":
        return <Notes />;
      case "deadlines":
        return <Deadlines />;
      case "files":
        return <Files />;
      case "links":
        return <Links />;
      case "calendar":
        return <div className="text-[var(--text2)] p-4 text-center mt-10">Calendar view coming soon...</div>;
      case "storage":
        return <Storage />;
      case "settings":
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen w-full overflow-hidden bg-[var(--bg)] text-[var(--text)] font-sans">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <Topbar />
        <div className="flex-1 overflow-y-auto p-[16px] sm:p-[26px_28px]">
          {renderView()}
        </div>
      </div>

      <QuickAddModal />
      <FilePreviewModal />

      {/* Global Toast Container */}
      {toasts.length > 0 && (
        <div className="pointer-events-none fixed bottom-5 right-5 z-[200] flex flex-col gap-2">
          {toasts.map((toast) => {
            const bgMap = {
              success: "bg-green-500",
              error: "bg-red-500",
              warning: "bg-amber-500",
              info: "bg-blue-500",
            };
            return (
              <div
                key={toast.id}
                className={`pointer-events-auto flex w-[300px] items-center justify-between rounded-[var(--radius-sm)] p-3 text-[13px] font-medium text-white shadow-lg ${bgMap[toast.type]} animate-[fadeUp_0.3s_ease]`}
              >
                <span>{toast.message}</span>
                <button
                  onClick={() => removeToast(toast.id)}
                  className="ml-3 text-white/80 hover:text-white"
                >
                  ✕
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

"use client";

import React, { useState } from "react";
import { useAuthStore } from "@/store/authStore";

export default function LoginView() {
  const { setSession, setInitializing } = useAuthStore();
  const [isLogin, setIsLogin] = useState(true);
  
  // Form fields
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [supabaseUrl, setSupabaseUrl] = useState("");
  const [supabaseKey, setSupabaseKey] = useState("");
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      if (isLogin) {
        // 1. Fetch user's personal Supabase credentials from Central Router
        const centralRes = await fetch("/api/auth/central", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "login", email }),
        });
        const centralData = await centralRes.json();
        
        if (!centralRes.ok) throw new Error(centralData.error);
        
        // 2. Initialize dynamic Supabase client
        const { createClient } = await import("@supabase/supabase-js");
        const personalClient = createClient(centralData.supabaseUrl, centralData.supabaseAnonKey);
        
        // 3. Authenticate against Personal DB
        const { data: authData, error: authError } = await personalClient.auth.signInWithPassword({
          email,
          password,
        });

        if (authError) throw authError;
        
        // Success
        setSession(authData.user, centralData.supabaseUrl, centralData.supabaseAnonKey);
        
      } else {
        // Setup Workspace Flow
        if (!supabaseUrl || !supabaseKey) throw new Error("Supabase URL and Key are required for setup.");
        
        // 1. Initialize personal client
        const { createClient } = await import("@supabase/supabase-js");
        const personalClient = createClient(supabaseUrl, supabaseKey);
        
        // 2. Sign up on Personal DB
        const { data: authData, error: authError } = await personalClient.auth.signUp({
          email,
          password,
        });

        if (authError) {
          if (authError.message.toLowerCase().includes("rate limit")) {
            throw new Error("Email rate limit exceeded. Please go to your Supabase Project -> Authentication -> Providers -> Email -> and toggle OFF 'Confirm email', then try again.");
          }
          throw authError;
        }

        // 3. Register user in Central Routing DB
        const centralRes = await fetch("/api/auth/central", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ 
            action: "register", 
            email, 
            supabaseUrl, 
            supabaseAnonKey: supabaseKey 
          }),
        });
        const centralData = await centralRes.json();
        if (!centralRes.ok) throw new Error(centralData.error);

        // Success
        setSession(authData.user, supabaseUrl, supabaseKey);
      }
    } catch (err: any) {
      setError(err.message || "An error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen w-full items-center justify-center bg-[var(--bg)] font-sans">
      <div className="w-full max-w-[420px] rounded-[16px] border border-[var(--border2)] bg-[var(--bg2)] p-8 shadow-2xl">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-[48px] w-[48px] items-center justify-center rounded-[12px] bg-gradient-to-br from-[var(--accent)] to-[var(--pink)] text-[20px] font-bold text-white">
            AT
          </div>
          <h1 className="font-serif text-[28px] text-[var(--text)]">Atlas OS</h1>
          <p className="text-[13px] text-[var(--text3)]">Personal Academic Cloud Workspace</p>
        </div>

        {error && (
          <div className="mb-4 rounded-[8px] bg-[rgba(239,68,68,0.1)] p-3 text-[13px] text-[var(--red)]">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.5px] text-[var(--text2)]">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-[8px] border border-[var(--border)] bg-[var(--bg3)] p-3 text-[13px] text-[var(--text)] outline-none transition-colors focus:border-[var(--accent)] focus:bg-[var(--surface)]"
              placeholder="student@university.edu"
              required
            />
          </div>
          
          <div>
            <label className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.5px] text-[var(--text2)]">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-[8px] border border-[var(--border)] bg-[var(--bg3)] p-3 text-[13px] text-[var(--text)] outline-none transition-colors focus:border-[var(--accent)] focus:bg-[var(--surface)]"
              placeholder="••••••••"
              required
            />
          </div>

          {!isLogin && (
            <div className="mt-2 flex flex-col gap-4 rounded-[12px] border border-[var(--border)] bg-[var(--surface)] p-4">
              <div className="text-[12px] font-medium text-[var(--accent2)]">
                BYOD Configuration (First Time Setup)
              </div>
              <div>
                <label className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.5px] text-[var(--text2)]">Supabase Project URL</label>
                <input
                  type="text"
                  value={supabaseUrl}
                  onChange={(e) => setSupabaseUrl(e.target.value)}
                  className="w-full rounded-[8px] border border-[var(--border)] bg-[var(--bg3)] p-3 text-[13px] text-[var(--text)] outline-none transition-colors focus:border-[var(--accent)]"
                  placeholder="https://xyz.supabase.co"
                  required={!isLogin}
                />
              </div>
              <div>
                <label className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.5px] text-[var(--text2)]">Supabase Anon Key</label>
                <input
                  type="password"
                  value={supabaseKey}
                  onChange={(e) => setSupabaseKey(e.target.value)}
                  className="w-full rounded-[8px] border border-[var(--border)] bg-[var(--bg3)] p-3 text-[13px] text-[var(--text)] outline-none transition-colors focus:border-[var(--accent)]"
                  placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
                  required={!isLogin}
                />
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-2 w-full rounded-[8px] bg-[var(--accent)] py-3 text-[14px] font-medium text-white transition-colors hover:bg-[var(--accent3)] disabled:opacity-50"
          >
            {loading ? "Authenticating..." : isLogin ? "Log In" : "Setup Workspace"}
          </button>
        </form>

        <div className="mt-6 text-center text-[13px] text-[var(--text3)]">
          {isLogin ? "Don't have a workspace? " : "Already configured? "}
          <button
            type="button"
            onClick={() => setIsLogin(!isLogin)}
            className="text-[var(--accent2)] hover:text-[var(--accent)] hover:underline"
          >
            {isLogin ? "Set up new database" : "Log in to existing"}
          </button>
        </div>
      </div>
    </div>
  );
}

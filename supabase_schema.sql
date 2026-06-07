-- Atlas V2 Supabase Schema
-- Run this script in your Supabase SQL Editor

-- 1. Enable pgcrypto for UUIDs if not already enabled
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 2. Create the Profiles table (For Central / Local Auth matching)
CREATE TABLE public.profiles (
  id UUID REFERENCES auth.users NOT NULL PRIMARY KEY,
  email TEXT NOT NULL,
  workspace_name TEXT DEFAULT 'My Workspace',
  semester TEXT DEFAULT 'Semester 1',
  role TEXT DEFAULT 'Student',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Create Subjects Table
CREATE TABLE public.subjects (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  owner_id UUID REFERENCES auth.users NOT NULL,
  name TEXT NOT NULL,
  description TEXT,
  emoji TEXT DEFAULT '📚',
  color TEXT DEFAULT '#6366f1',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. Create Notes Table
CREATE TABLE public.notes (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  owner_id UUID REFERENCES auth.users NOT NULL,
  subject_id UUID REFERENCES public.subjects ON DELETE CASCADE,
  title TEXT NOT NULL,
  content TEXT DEFAULT '',
  preview_text TEXT,
  tags TEXT[] DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. Create Tasks Table
CREATE TABLE public.tasks (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  owner_id UUID REFERENCES auth.users NOT NULL,
  subject_id UUID REFERENCES public.subjects ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  priority TEXT DEFAULT 'medium',
  due_date TEXT,
  done BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. Create Deadlines Table
CREATE TABLE public.deadlines (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  owner_id UUID REFERENCES auth.users NOT NULL,
  subject_id UUID REFERENCES public.subjects ON DELETE CASCADE,
  title TEXT NOT NULL,
  notes TEXT,
  category TEXT DEFAULT 'assignment',
  priority TEXT DEFAULT 'high',
  due_day INTEGER,
  due_month TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. Create Links Table
CREATE TABLE public.links (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  owner_id UUID REFERENCES auth.users NOT NULL,
  subject_id UUID REFERENCES public.subjects ON DELETE CASCADE,
  title TEXT NOT NULL,
  url TEXT NOT NULL,
  description TEXT,
  emoji TEXT DEFAULT '🔗',
  tags TEXT[] DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 8. Create Files Table (Metadata for Supabase Storage objects)
CREATE TABLE public.files (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  owner_id UUID REFERENCES auth.users NOT NULL,
  subject_id UUID REFERENCES public.subjects ON DELETE CASCADE,
  name TEXT NOT NULL,
  type TEXT NOT NULL, -- pdf, docx, etc.
  size INTEGER DEFAULT 0,
  storage_path TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 9. Create Activity Table
CREATE TABLE public.activity (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  owner_id UUID REFERENCES auth.users NOT NULL,
  icon TEXT DEFAULT '📝',
  text TEXT NOT NULL,
  time TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ==========================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ==========================================================

-- Enable RLS on all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.subjects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.deadlines ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.links ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.files ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.activity ENABLE ROW LEVEL SECURITY;

-- 1. Profiles RLS
CREATE POLICY "Users can view own profile" ON public.profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can insert own profile" ON public.profiles FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON public.profiles FOR UPDATE USING (auth.uid() = id);

-- 2. Subjects RLS
CREATE POLICY "Users can CRUD own subjects" ON public.subjects FOR ALL USING (auth.uid() = owner_id);

-- 3. Notes RLS
CREATE POLICY "Users can CRUD own notes" ON public.notes FOR ALL USING (auth.uid() = owner_id);

-- 4. Tasks RLS
CREATE POLICY "Users can CRUD own tasks" ON public.tasks FOR ALL USING (auth.uid() = owner_id);

-- 5. Deadlines RLS
CREATE POLICY "Users can CRUD own deadlines" ON public.deadlines FOR ALL USING (auth.uid() = owner_id);

-- 6. Links RLS
CREATE POLICY "Users can CRUD own links" ON public.links FOR ALL USING (auth.uid() = owner_id);

-- 7. Files RLS
CREATE POLICY "Users can CRUD own files" ON public.files FOR ALL USING (auth.uid() = owner_id);

-- 8. Activity RLS
CREATE POLICY "Users can CRUD own activity" ON public.activity FOR ALL USING (auth.uid() = owner_id);

-- ==========================================================
-- STORAGE BUCKET CONFIGURATION
-- ==========================================================

-- Create the atlas-files bucket if it doesn't exist
INSERT INTO storage.buckets (id, name, public) VALUES ('atlas-files', 'atlas-files', false) ON CONFLICT DO NOTHING;

-- Set up Storage RLS policies
CREATE POLICY "Users can upload their own files" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'atlas-files' AND auth.uid() = owner);
CREATE POLICY "Users can view their own files" ON storage.objects FOR SELECT USING (bucket_id = 'atlas-files' AND auth.uid() = owner);
CREATE POLICY "Users can update their own files" ON storage.objects FOR UPDATE USING (bucket_id = 'atlas-files' AND auth.uid() = owner);
CREATE POLICY "Users can delete their own files" ON storage.objects FOR DELETE USING (bucket_id = 'atlas-files' AND auth.uid() = owner);

-- Trigger to automatically create a profile entry on user signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id, email)
  VALUES (new.id, new.email);
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();

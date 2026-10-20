-- Migration: Create appointments table for patient reminders and appointments
-- Run this in your Supabase SQL Editor

CREATE TABLE IF NOT EXISTS public.appointments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    workspace_id UUID REFERENCES public.workspaces(id) ON DELETE CASCADE NOT NULL,
    patient_id UUID REFERENCES public.patients(id) ON DELETE CASCADE NOT NULL,
    salesperson_id UUID REFERENCES public.salespersons(id) ON DELETE SET NULL,
    date DATE NOT NULL,
    time TEXT NOT NULL,
    note TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_appointments_workspace ON public.appointments(workspace_id);
CREATE INDEX IF NOT EXISTS idx_appointments_patient ON public.appointments(patient_id);
CREATE INDEX IF NOT EXISTS idx_appointments_date ON public.appointments(date);

-- Enable Row Level Security
ALTER TABLE public.appointments ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if any
DROP POLICY IF EXISTS "Admins manage appointments" ON public.appointments;
DROP POLICY IF EXISTS "Collaborators manage appointments" ON public.appointments;
DROP POLICY IF EXISTS "Users view/edit appointments" ON public.appointments;

-- 1. Admins manage all appointments in their workspaces
CREATE POLICY "Admins manage appointments" ON public.appointments
    FOR ALL
    USING (workspace_id IN (
        SELECT id FROM public.workspaces WHERE owner_id = auth.uid()
    ))
    WITH CHECK (workspace_id IN (
        SELECT id FROM public.workspaces WHERE owner_id = auth.uid()
    ));

-- 2. Workspace collaborators can manage appointments in their workspace
CREATE POLICY "Collaborators manage appointments" ON public.appointments
    FOR ALL
    USING (workspace_id IN (
        SELECT workspace_id FROM public.workspace_users WHERE user_id = auth.uid()
    ))
    WITH CHECK (workspace_id IN (
        SELECT workspace_id FROM public.workspace_users WHERE user_id = auth.uid()
    ));

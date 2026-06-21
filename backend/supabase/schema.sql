-- RoadLens Supabase Schema
-- Run this in your Supabase SQL Editor

-- 1. Enable extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. Create the Violations table
CREATE TABLE IF NOT EXISTS public.violations (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    image_url TEXT NOT NULL,
    violation_type TEXT NOT NULL,
    vehicle_plate TEXT,
    confidence DECIMAL NOT NULL,
    severity TEXT NOT NULL DEFAULT 'medium',
    location TEXT,
    status TEXT NOT NULL DEFAULT 'pending_review', -- pending_review, accepted, rejected, modified
    ai_reasoning TEXT,
    bounding_boxes JSONB, -- Stores the JSON structure of drawn boxes
    integrity_score DECIMAL DEFAULT 1.0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Create the AI Jury Votes table (Logs individual model votes for continuous learning)
CREATE TABLE IF NOT EXISTS public.jury_votes (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    violation_id UUID REFERENCES public.violations(id) ON DELETE CASCADE,
    agent_name TEXT NOT NULL,
    vote_type TEXT NOT NULL,
    confidence DECIMAL NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. Create Officer Feedback Log (For continuous learning)
CREATE TABLE IF NOT EXISTS public.officer_feedback (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    violation_id UUID REFERENCES public.violations(id) ON DELETE CASCADE,
    officer_id TEXT NOT NULL,
    original_ai_verdict TEXT NOT NULL,
    officer_decision TEXT NOT NULL, -- accepted, rejected, modified
    corrected_verdict TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 5. Setup Storage for Images
-- Note: You may need to create the bucket 'evidence_images' manually in the Supabase Dashboard UI if this fails.
INSERT INTO storage.buckets (id, name, public) 
VALUES ('evidence_images', 'evidence_images', true)
ON CONFLICT (id) DO NOTHING;

-- Storage Policies
CREATE POLICY "Public Access" 
ON storage.objects FOR SELECT 
USING ( bucket_id = 'evidence_images' );

CREATE POLICY "Allow Uploads" 
ON storage.objects FOR INSERT 
WITH CHECK ( bucket_id = 'evidence_images' );

-- Update timestamp trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_violations_updated_at
    BEFORE UPDATE ON public.violations
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

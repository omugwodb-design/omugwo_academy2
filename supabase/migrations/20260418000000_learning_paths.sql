-- Create Learning Paths Table
CREATE TABLE IF NOT EXISTS public.learning_paths (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    description TEXT,
    slug TEXT UNIQUE NOT NULL,
    image_url TEXT,
    icon TEXT,
    is_active BOOLEAN DEFAULT true,
    sort_order INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now(),
    created_by UUID REFERENCES auth.users(id)
);

-- Create Junction Table for Courses in Learning Paths
CREATE TABLE IF NOT EXISTS public.learning_path_courses (
    learning_path_id UUID REFERENCES public.learning_paths(id) ON DELETE CASCADE,
    course_id UUID REFERENCES public.courses(id) ON DELETE CASCADE,
    sort_order INTEGER DEFAULT 0,
    PRIMARY KEY (learning_path_id, course_id)
);

-- Enable RLS
ALTER TABLE public.learning_paths ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.learning_path_courses ENABLE ROW LEVEL SECURITY;

-- Policies for public viewing
CREATE POLICY "Allow public read access to learning_paths"
    ON public.learning_paths FOR SELECT
    USING (is_active = true);

CREATE POLICY "Allow public read access to learning_path_courses"
    ON public.learning_path_courses FOR SELECT
    TO public
    USING (true);

-- Admin policies
CREATE POLICY "Allow admin full access to learning_paths"
    ON public.learning_paths FOR ALL
    TO authenticated
    USING (public.is_admin());

CREATE POLICY "Allow admin full access to learning_path_courses"
    ON public.learning_path_courses FOR ALL
    TO authenticated
    USING (public.is_admin());

-- Add to real-time
ALTER PUBLICATION supabase_realtime ADD TABLE public.learning_paths;
ALTER PUBLICATION supabase_realtime ADD TABLE public.learning_path_courses;

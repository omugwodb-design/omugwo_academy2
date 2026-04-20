-- Seed Learning Paths
INSERT INTO public.learning_paths (title, description, slug, icon, is_active, sort_order)
VALUES 
('Master Postnatal Care', 'A complete sequence for new mothers covering recovery, nutrition, and emotional wellbeing.', 'master-postnatal-care', 'heart', true, 1),
('New Dad Essentials', 'Practical skills and emotional guidance for fathers and partners supporting a new mom.', 'new-dad-essentials', 'users', true, 2),
('Baby''s First Year', 'Navigate sleep patterns, breastfeeding, and developmental milestones from 0-12 months.', 'babys-first-year', 'baby', true, 3)
ON CONFLICT (slug) DO NOTHING;

CREATE TABLE IF NOT EXISTS projects (
  slug VARCHAR(120) PRIMARY KEY CHECK (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name VARCHAR(120) NOT NULL,
  category VARCHAR(80) NOT NULL,
  filters TEXT[] NOT NULL CHECK (cardinality(filters) > 0),
  visual VARCHAR(32) NOT NULL CHECK (visual IN ('documents','game','website','mobile','storefront','dashboard')),
  preview_title VARCHAR(120) NOT NULL,
  scene VARCHAR(32) NOT NULL CHECK (scene IN ('archive','document','game')),
  is_concept_demo BOOLEAN NOT NULL DEFAULT false,
  description TEXT NOT NULL,
  focus TEXT[] NOT NULL CHECK (cardinality(focus) > 0),
  is_active BOOLEAN NOT NULL DEFAULT true,
  sort_order INTEGER NOT NULL DEFAULT 1 CHECK (sort_order > 0),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_projects_active_order ON projects(is_active, sort_order);

INSERT INTO projects (slug, name, category, filters, visual, preview_title, scene, is_concept_demo, description, focus, sort_order)
VALUES
  ('document-tracking', 'Document Tracking System', 'Business Application', ARRAY['Featured','Web App'], 'documents', 'Documents', 'document', false, 'A document management experience for organizing records and following their progress.', ARRAY['Organizing documents','Tracking document progress'], 1),
  ('multiplayer-game', 'Multiplayer Game', 'Interactive Game', ARRAY['Featured'], 'game', 'Player lobby', 'game', false, 'A multiplayer game experience where players can join in and play together.', ARRAY['Shared multiplayer play','An engaging player experience'], 2),
  ('small-business-website', 'Small Business Website', 'Website Design', ARRAY['Freelance','Design'], 'website', 'Business site', 'archive', true, 'A responsive website concept that presents services clearly and guides visitors toward an enquiry.', ARRAY['Clear service presentation','Responsive page layouts','Enquiry-led navigation'], 3),
  ('mobile-learning-companion', 'Mobile Learning Companion', 'Mobile App', ARRAY['Featured','Mobile'], 'mobile', 'Learning progress', 'archive', true, 'A mobile app concept for organizing learning goals, daily activities and personal progress.', ARRAY['Simple goal setting','Progress overview','Mobile-first interface'], 4),
  ('online-storefront', 'Online Storefront', 'E-Commerce', ARRAY['Design','E-Commerce'], 'storefront', 'Shop overview', 'archive', true, 'A storefront concept for product discovery, category browsing and a straightforward shopping journey.', ARRAY['Product discovery','Storefront navigation','Responsive shopping flow'], 5),
  ('inventory-dashboard', 'Inventory Dashboard', 'Web Application', ARRAY['Freelance','Web App'], 'dashboard', 'Stock overview', 'archive', true, 'A business dashboard concept for reviewing stock levels, incoming orders and follow-up tasks.', ARRAY['Stock overview','Order tracking','At-a-glance reporting'], 6),
  ('local-services-booking-portal', 'Local Services Booking Portal', 'Web Application', ARRAY['Freelance','Web App'], 'dashboard', 'Booking overview', 'archive', true, 'A booking portal concept for browsing local services, requesting appointments and tracking booking details.', ARRAY['Service discovery','Appointment requests','Booking overview'], 7),
  ('restaurant-ordering-app', 'Restaurant Ordering App', 'Mobile App', ARRAY['Mobile','E-Commerce'], 'mobile', 'Menu and orders', 'archive', true, 'A mobile ordering concept for exploring a restaurant menu, building an order and following its status.', ARRAY['Menu browsing','Order summary','Mobile-first flow'], 8)
ON CONFLICT (slug) DO NOTHING;

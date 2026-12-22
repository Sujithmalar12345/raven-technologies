-- Raven Technologies PostgreSQL schema
CREATE EXTENSION IF NOT EXISTS pgcrypto;
CREATE TABLE IF NOT EXISTS admins (
  id BIGSERIAL PRIMARY KEY,
  email VARCHAR(254) NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  full_name VARCHAR(120) NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE TABLE IF NOT EXISTS enquiries (
  id BIGSERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(254) NOT NULL,
  phone VARCHAR(30) NOT NULL DEFAULT '',
  company VARCHAR(120) NOT NULL DEFAULT '',
  service VARCHAR(100) NOT NULL,
  budget VARCHAR(60) NOT NULL DEFAULT '',
  timeline VARCHAR(60) NOT NULL DEFAULT '',
  message TEXT NOT NULL,
  status VARCHAR(20) NOT NULL DEFAULT 'new' CHECK (status IN ('new','contacted','in_progress','closed','spam')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_enquiries_created_at ON enquiries(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_enquiries_status ON enquiries(status);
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

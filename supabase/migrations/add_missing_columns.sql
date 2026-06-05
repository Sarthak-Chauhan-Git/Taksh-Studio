-- Run this in your Supabase SQL Editor to add missing columns to client_briefs

ALTER TABLE client_briefs
  ADD COLUMN IF NOT EXISTS booking_requirements   TEXT,
  ADD COLUMN IF NOT EXISTS languages_required     TEXT,
  ADD COLUMN IF NOT EXISTS has_current_website    TEXT,
  ADD COLUMN IF NOT EXISTS google_business_link   TEXT,
  ADD COLUMN IF NOT EXISTS existing_content_available TEXT;

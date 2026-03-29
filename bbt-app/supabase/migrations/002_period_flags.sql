-- Add period start/end flags to daily entries.
-- Run this after 001_initial.sql for existing projects.

alter table public.daily_entries
  add column if not exists period_start boolean not null default false,
  add column if not exists period_end boolean not null default false;

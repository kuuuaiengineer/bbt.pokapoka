-- 生理の終了日（nullable = 未入力のときは表示上は次の生理開始の前日まで等で扱う）
-- 001 / 002 実行済みのプロジェクト向け

alter table public.period_starts
  add column if not exists end_date date;

alter table public.period_starts
  drop constraint if exists period_starts_end_gte_start;

alter table public.period_starts
  add constraint period_starts_end_gte_start
  check (end_date is null or end_date >= start_date);

export type DailyEntry = {
  id: string;
  user_id: string;
  entry_date: string;
  temp_c: number | null;
  measured_at: string | null;
  had_intercourse: boolean;
  period_start: boolean;
  period_end: boolean;
  note: string;
  updated_at: string;
};

export type PeriodStart = {
  id: string;
  user_id: string;
  start_date: string;
  end_date?: string | null;
  created_at: string;
};

export type PartnerShare = {
  owner_id: string;
  viewer_id: string;
  created_at: string;
};

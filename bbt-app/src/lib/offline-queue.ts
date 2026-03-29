export type QueuedEntry = {
  entry_date: string;
  temp_c: number | null;
  measured_at: string | null;
  had_intercourse: boolean;
  note: string;
  cycle_start: string | null;
  cycle_end: string | null;
  baseline_cycle_start: string | null;
};

const QUEUE_KEY = "bbt_offline_queue_v2";

export function loadQueue(): QueuedEntry[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(QUEUE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as QueuedEntry[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveQueue(entries: QueuedEntry[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(QUEUE_KEY, JSON.stringify(entries));
}

export function upsertQueue(entry: QueuedEntry) {
  const arr = loadQueue();
  const i = arr.findIndex((e) => e.entry_date === entry.entry_date);
  if (i >= 0) arr[i] = entry;
  else arr.push(entry);
  saveQueue(arr);
}

export function clearQueue() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(QUEUE_KEY);
}

export function removeQueuedDate(entry_date: string) {
  const arr = loadQueue().filter((e) => e.entry_date !== entry_date);
  saveQueue(arr);
}

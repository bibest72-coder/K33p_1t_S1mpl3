/**
 * Save-record storage helpers for K33p_1t_S1mpl3.
 *
 * This module is deliberately independent from React/App.tsx. The App should
 * pass a complete snapshot of its current game state to saveManual() and
 * updateRemember().
 */

export type SaveId = 'remember' | `save${number}`;

export interface SaveRecord<T = Record<string, unknown>> {
  id: SaveId;
  savedAt: string;
  data: T;
}

const STORAGE_KEY = 'k33p_game_save_records_v1';

const isRecord = (value: unknown): value is SaveRecord => {
  if (!value || typeof value !== 'object') return false;
  const candidate = value as Partial<SaveRecord>;
  return (
    typeof candidate.id === 'string' &&
    (candidate.id === 'remember' || /^save\d+$/.test(candidate.id)) &&
    typeof candidate.savedAt === 'string' &&
    'data' in candidate
  );
};

/** Read all valid save records. Returns an empty list if storage is unavailable. */
export function getSaveRecords<T = Record<string, unknown>>(): SaveRecord<T>[] {
  try {
    if (typeof window === 'undefined') return [];
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];

    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    return parsed.filter(isRecord) as SaveRecord<T>[];
  } catch {
    return [];
  }
}

function writeSaveRecords<T>(records: SaveRecord<T>[]): boolean {
  try {
    if (typeof window === 'undefined') return false;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
    return true;
  } catch {
    // Storage may be disabled or full. Keep the calling App in control of UI errors.
    return false;
  }
}

/**
 * Save a manual snapshot using the lowest available positive number.
 * For example, if save2 was deleted, the next save will be save2.
 * Returns null if browser storage cannot persist the record.
 */
export function saveManual<T>(data: T): SaveRecord<T> | null {
  const records = getSaveRecords<T>();
  const used = new Set(
    records
      .map(record => record.id)
      .filter((id): id is `save${number}` => id !== 'remember')
  );

  let number = 1;
  while (used.has(`save${number}`)) number += 1;

  const record: SaveRecord<T> = {
    id: `save${number}`,
    savedAt: new Date().toISOString(),
    data,
  };

  if (!writeSaveRecords([...records, record])) return null;
  return record;
}

/** Create or replace the single always-on automatic snapshot named remember. */
export function updateRemember<T>(data: T): SaveRecord<T> | null {
  const records = getSaveRecords<T>().filter(record => record.id !== 'remember');
  const record: SaveRecord<T> = {
    id: 'remember',
    savedAt: new Date().toISOString(),
    data,
  };

  if (!writeSaveRecords([...records, record])) return null;
  return record;
}

/** Return a specific snapshot, or null if it does not exist. */
export function getSave<T = Record<string, unknown>>(id: string): SaveRecord<T> | null {
  if (id !== 'remember' && !/^save\d+$/.test(id)) return null;
  return getSaveRecords<T>().find(record => record.id === id) ?? null;
}

/** Delete a manual save. The automatic remember record cannot be deleted. */
export function deleteSave(id: string): boolean {
  if (id === 'remember' || !/^save\d+$/.test(id)) return false;
  const records = getSaveRecords().filter(record => record.id !== id);
  return writeSaveRecords(records);
}

/** Sort manual saves numerically and show remember last. */
export function sortSaveRecords<T>(records: SaveRecord<T>[]): SaveRecord<T>[] {
  return [...records].sort((a, b) => {
    if (a.id === 'remember') return b.id === 'remember' ? 0 : 1;
    if (b.id === 'remember') return -1;
    return Number(a.id.slice(4)) - Number(b.id.slice(4));
  });
}

/** Format an ISO timestamp for the saves command or save-list UI. */
export function formatSaveTime(isoTime: string): string {
  const date = new Date(isoTime);
  return Number.isNaN(date.getTime()) ? isoTime : date.toLocaleString();
}

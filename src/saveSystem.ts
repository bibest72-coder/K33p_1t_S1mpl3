/**
 * Save-record storage and command helpers for K33p_1t_S1mpl3.
 *
 * This module owns persistence and command behavior. App.tsx still needs to
 * provide a snapshot of its React state and callbacks to restore/reset that
 * state; this module intentionally does not import React.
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

export interface SaveCommandAdapter<T> {
  /** Return a fresh snapshot of all game data that should be saved. */
  getSnapshot: () => T;
  /** Restore a previously saved snapshot into the App's React state. */
  restoreSnapshot: (snapshot: T) => void;
  /** Reset current game state only; this must not clear save records. */
  resetGame: () => void;
  /** Optional confirmation hook, useful for tests or custom UI. */
  confirm?: (message: string) => boolean;
}

/**
 * Process one save-related command. Returns a user-facing message when handled,
 * or null for unrelated commands. Pass the result to App's setHintMessage().
 * Supported commands: save, saves, load <id>, delete <id>, reset.
 */
export function processSaveCommand<T>(
  rawCommand: string,
  adapter: SaveCommandAdapter<T>
): string | null {
  const args = rawCommand.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const [command, requestedId] = args;
  if (!command) return null;

  const confirm = adapter.confirm ?? (message =>
    typeof window !== 'undefined' ? window.confirm(message) : true
  );

  if (command === 'save' && args.length === 1) {
    const record = saveManual(adapter.getSnapshot());
    return record
      ? `${record.id} 已儲存（${formatSaveTime(record.savedAt)}）`
      : '存檔失敗：瀏覽器儲存空間無法使用或已滿';
  }

  if (command === 'saves' && args.length === 1) {
    const records = sortSaveRecords(getSaveRecords<T>());
    if (records.length === 0) return '目前沒有存檔紀錄';
    return records
      .map(record => `${record.id}｜${formatSaveTime(record.savedAt)}`)
      .join('；');
  }

  if (command === 'load') {
    if (!requestedId || args.length !== 2) return '格式：load <版本>，例如 load save1 或 load remember';
    const record = getSave<T>(requestedId);
    if (!record) return `找不到存檔 ${requestedId}`;
    if (!confirm(`確定載入 ${record.id}？目前尚未手動儲存的進度將被切換。`)) return '已取消載入';
    adapter.restoreSnapshot(record.data);
    return `已載入 ${record.id}（${formatSaveTime(record.savedAt)}）`;
  }

  if (command === 'delete') {
    if (!requestedId || args.length !== 2) return '格式：delete <版本>，例如 delete save2';
    if (requestedId === 'remember') return 'remember 是自動紀錄，不能手動刪除';
    if (!/^save\d+$/.test(requestedId)) return '版本格式錯誤，請使用 save1、save2 等名稱';
    if (!getSave(requestedId)) return `找不到存檔 ${requestedId}`;
    if (!confirm(`確定刪除 ${requestedId}？`)) return '已取消刪除';
    return deleteSave(requestedId) ? `已刪除 ${requestedId}` : '刪除失敗：瀏覽器儲存空間無法使用';
  }

  if (command === 'reset' && args.length === 1) {
    if (!confirm('確定重新開始？目前遊戲進度會重設，但 save 版本與 remember 會保留。')) return '已取消重置';
    adapter.resetGame();
    return '遊戲已重置；所有手動存檔與 remember 均保留';
  }

  return null;
}

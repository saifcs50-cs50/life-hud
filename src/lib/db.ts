import Dexie, { type EntityTable } from "dexie";
import type {
  AppSettings,
  BossFight,
  BrainDumpNote,
  CustomTrackerEntry,
  DailyLog,
  QualifyingTarget,
  Trophy,
} from "./types";

/**
 * Demo mode keeps sample data in its own database so it can never mix with
 * the person's real logs. The flag lives in localStorage and is read once at
 * load, so switching modes reloads the page.
 */
export const DEMO_FLAG_KEY = "life-hud-demo";
const demoAtLoad =
  typeof localStorage !== "undefined" &&
  localStorage.getItem(DEMO_FLAG_KEY) === "1";
/** Fixed at load, so another tab switching modes can't relabel this tab's data. */
export const isDemoMode = (): boolean => demoAtLoad;

const db = new Dexie(demoAtLoad ? "life-hud-demo" : "life-hud") as Dexie & {
  dailyLogs: EntityTable<DailyLog, "date">;
  customTrackers: EntityTable<CustomTrackerEntry, "id">;
  bossFights: EntityTable<BossFight, "id">;
  trophies: EntityTable<Trophy, "id">;
  qualifyingTargets: EntityTable<QualifyingTarget, "id">;
  settings: EntityTable<AppSettings, "id">;
  brainDumpNotes: EntityTable<BrainDumpNote, "id">;
};

db.version(1).stores({
  dailyLogs: "date, createdAt",
  customTrackers: "++id, date, tag",
  bossFights: "++id, examDate",
  trophies: "++id, unlockedAt",
  qualifyingTargets: "++id, weekStart",
  settings: "id",
});

db.version(2).stores({
  brainDumpNotes: "++id, createdAt",
});

export default db;

/** YYYY-MM-DD for the caller's local calendar day. */
export function todayKey(): string {
  return shiftDateKey(new Date(), 0);
}

/** YYYY-MM-DD `days` away from `from` (negative = past). */
export function shiftDateKey(from: string | Date, days: number): string {
  const d = typeof from === "string" ? new Date(`${from}T00:00:00`) : new Date(from);
  d.setDate(d.getDate() + days);
  const offset = d.getTimezoneOffset() * 60000;
  return new Date(d.getTime() - offset).toISOString().slice(0, 10);
}

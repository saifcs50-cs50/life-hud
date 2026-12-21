import db, { DEMO_FLAG_KEY, shiftDateKey, todayKey } from "./db";
import {
  emptyDailyLog,
  type CustomTrackerEntry,
  type DailyLog,
} from "./types";

/** One row per past day, oldest first: study h, YouTube h, Instagram h, glasses, all four must-dos done. */
const PAST_DAYS: Array<[number, number, number, number, boolean]> = [
  [3.0, 1.5, 1.0, 5, false],
  [4.5, 1.0, 0.5, 7, false],
  [2.5, 2.0, 1.5, 4, false],
  [5.0, 0.5, 0.5, 8, true],
  [4.0, 1.0, 1.0, 8, true],
  [5.5, 0.5, 0.5, 8, true],
  [4.5, 1.0, 0.5, 6, true],
];

type PastRow = (typeof PAST_DAYS)[number];

function demoLog(
  date: string,
  [study, youtube, instagram, glasses, combo]: PastRow,
): DailyLog {
  const base = emptyDailyLog(date);
  return {
    ...base,
    studyHours: study,
    youtubeHours: youtube,
    instagramHours: instagram,
    hydrationGlasses: glasses,
    workoutDone: combo,
    readingDone: combo,
    journaled: combo,
    ateClean: combo,
    betterThanYesterday: combo,
    betterHow: combo ? "Started 30 minutes earlier" : undefined,
    skincareMorning: { ...base.skincareMorning, cleanse: true, treat: combo, hydrate: true },
    skincareEvening: { ...base.skincareEvening, cleanse: true, treat: true, hydrate: combo },
    weight: 61.5,
    skinRating: 4,
  };
}

/** Fills the demo database with a week of plausible days, ending today. Safe to call repeatedly. */
export async function ensureDemoSeed(): Promise<void> {
  const today = todayKey();
  const yesterday = shiftDateKey(today, -1);
  const has = await db.dailyLogs.get(yesterday);
  if (has) return;

  await Promise.all(db.tables.map((t) => t.clear()));

  const logs = PAST_DAYS.map((row, i) =>
    demoLog(shiftDateKey(today, -(PAST_DAYS.length - i)), row),
  );
  const base = emptyDailyLog(today);
  logs.push({
    ...base,
    studyHours: 2.5,
    youtubeHours: 0.5,
    instagramHours: 0.5,
    hydrationGlasses: 3,
    workoutDone: true,
    readingDone: true,
    journaled: true,
    skincareMorning: { ...base.skincareMorning, cleanse: true, treat: true, hydrate: true },
  });
  await db.dailyLogs.bulkPut(logs);

  const trackers: CustomTrackerEntry[] = [
    [-2, "Coding project", 1.5, "productive"],
    [-1, "Coding project", 2, "productive"],
    [-3, "Gaming", 1, "unproductive"],
    [0, "Coding project", 1, "productive"],
  ].map(([offset, label, hours, tag]) => ({
    date: shiftDateKey(today, offset as number),
    label: label as string,
    hours: hours as number,
    tag: tag as CustomTrackerEntry["tag"],
    createdAt: Date.now(),
  }));
  await db.customTrackers.bulkAdd(trackers);

  await db.bossFights.add({
    subject: "Physics unit test",
    examDate: shiftDateKey(today, 18),
    totalHoursRequired: 40,
    hoursLogged: 14,
    createdAt: Date.now(),
  });
}

export function enterDemo(): void {
  localStorage.setItem(DEMO_FLAG_KEY, "1");
  window.location.assign(import.meta.env.BASE_URL);
}

export function exitDemo(): void {
  localStorage.removeItem(DEMO_FLAG_KEY);
  window.location.assign(import.meta.env.BASE_URL);
}

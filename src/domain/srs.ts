import type { CardProgress } from "./srsTypes";

export const REVIEW_INTERVALS = [1, 3, 7, 14, 30] as const;
export type ReviewAnswer = "remembered" | "forgotten";

export function addDays(date: string, days: number): string {
  const [year, month, day] = date.split("-").map(Number);
  const result = new Date(Date.UTC(year, month - 1, day));
  result.setUTCDate(result.getUTCDate() + days);
  return result.toISOString().slice(0, 10);
}

export function nextRememberedLevel(level: number): number {
  return Math.min(Math.max(level, 0) + 1, REVIEW_INTERVALS.length);
}

export function intervalForLevel(level: number): number {
  if (level <= 1) return REVIEW_INTERVALS[0];
  return REVIEW_INTERVALS[Math.min(level - 1, REVIEW_INTERVALS.length - 1)];
}

export function isDue(progress: CardProgress | undefined, today: string): boolean {
  return Boolean(progress && progress.state !== "new" && progress.dueDate && progress.dueDate <= today);
}

export function scheduleRemembered(progress: CardProgress, today: string): CardProgress {
  const nextLevel = nextRememberedLevel(progress.level);
  return {
    ...progress,
    state: "review",
    level: nextLevel,
    dueDate: addDays(today, intervalForLevel(nextLevel)),
    reviewCount: progress.reviewCount + 1,
    lastReviewedDate: today,
  };
}

export function scheduleForgotten(progress: CardProgress, today: string): CardProgress {
  return {
    ...progress,
    state: "learning",
    level: 0,
    dueDate: addDays(today, 1),
    lapseCount: progress.lapseCount + 1,
    lastReviewedDate: today,
  };
}

export function answerCard(
  progress: CardProgress,
  answer: ReviewAnswer,
  today: string,
  retriedInSession: boolean,
): { progress: CardProgress; requeueInSession: boolean } {
  if (answer === "remembered") {
    return { progress: scheduleRemembered(progress, today), requeueInSession: false };
  }
  return { progress: scheduleForgotten(progress, today), requeueInSession: !retriedInSession };
}

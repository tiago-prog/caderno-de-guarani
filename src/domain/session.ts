import { answerCard, isDue } from "./srs";
import type {
  CardProgress,
  Phrase,
  SessionCard,
  StudySession,
  UsageState,
} from "./types";
import type { ReviewAnswer } from "./srs";

export function createProgress(cardId: string): CardProgress {
  return {
    cardId,
    state: "new",
    level: 0,
    dueDate: null,
    reviewCount: 0,
    lapseCount: 0,
    lastReviewedDate: null,
  };
}

export function ensureProgress(
  phrases: Phrase[],
  current: Record<string, CardProgress>,
): Record<string, CardProgress> {
  const next = { ...current };
  for (const phrase of phrases) {
    if (!next[phrase.id]) next[phrase.id] = createProgress(phrase.id);
  }
  return next;
}

export function buildSession(
  phrases: Phrase[],
  progress: Record<string, CardProgress>,
  today: string,
  newLimit: number,
  dueLimit?: number,
): SessionCard[] {
  const dueCards = phrases
    .filter(phrase => isDue(progress[phrase.id], today))
    .sort((a, b) => (progress[a.id].dueDate ?? "").localeCompare(progress[b.id].dueDate ?? ""))
    .slice(0, dueLimit ?? Number.POSITIVE_INFINITY)
    .map(phrase => ({ cardId: phrase.id, kind: "due" as const }));

  // Com muitos atrasados, a sessão escolhida é uma sessão de recuperação, sem novidades.
  if (dueLimit !== undefined && dueCards.length >= dueLimit) return dueCards;

  const availableNew = phrases
    .filter(phrase => progress[phrase.id].state === "new")
    .slice(0, newLimit)
    .map(phrase => ({ cardId: phrase.id, kind: "new" as const }));

  return [...dueCards, ...availableNew];
}

export function applySessionAnswer(
  session: StudySession,
  progress: CardProgress,
  answer: ReviewAnswer,
  today: string,
): { session: StudySession; progress: CardProgress } {
  const current = session.queue[0];
  if (!current) throw new Error("A sessão não possui cartão atual.");

  const retriedInSession = session.retriedCardIds.includes(current.cardId);
  const result = answerCard(progress, answer, today, retriedInSession);
  const remaining = session.queue.slice(1);
  const nextQueue = result.requeueInSession
    ? [...remaining, { cardId: current.cardId, kind: "retry" as const }]
    : remaining;

  return {
    progress: result.progress,
    session: {
      ...session,
      queue: nextQueue,
      completed: result.requeueInSession
        ? session.completed
        : [...session.completed, current.cardId],
      retriedCardIds: result.requeueInSession
        ? [...session.retriedCardIds, current.cardId]
        : session.retriedCardIds,
    },
  };
}

export function countNewCards(session: SessionCard[]): number {
  return session.filter(card => card.kind === "new").length;
}

export function initialSession(today: string, queue: SessionCard[]): StudySession {
  return { today, queue, completed: [], retriedCardIds: [] };
}

export function normalizeUsage(usage: UsageState, today: string): UsageState {
  return usage.date === today ? usage : { date: today, newCardsStarted: 0 };
}

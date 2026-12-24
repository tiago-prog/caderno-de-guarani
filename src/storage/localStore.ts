import type { AppState, ContentFile } from "../domain/types";
import { ensureProgress, normalizeUsage } from "../domain/session";

const STORAGE_KEY = "caderno-guarani-state-v1";
const CONTENT_KEY = "caderno-guarani-content-v1";

export function todayKey(date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function loadContent(fallback: ContentFile): ContentFile {
  try {
    const raw = localStorage.getItem(CONTENT_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as ContentFile;
    if (parsed.format !== "caderno-guarani-content" || !Array.isArray(parsed.phrases)) return fallback;
    const storedIds = new Set(parsed.phrases.map(phrase => phrase.id));
    const missingOfficialPhrases = fallback.phrases.filter(phrase => !storedIds.has(phrase.id));
    return {
      ...parsed,
      phrases: [...parsed.phrases, ...missingOfficialPhrases],
      words: Array.isArray(parsed.words) ? parsed.words : [],
    };
  } catch {
    return fallback;
  }
}

export function loadState(content: ContentFile): AppState {
  const today = todayKey();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { progress: ensureProgress(content.phrases, {}), usage: { date: today, newCardsStarted: 0 }, savedAt: new Date().toISOString() };
    }
    const parsed = JSON.parse(raw) as AppState;
    return {
      progress: ensureProgress(content.phrases, parsed.progress ?? {}),
      usage: normalizeUsage(parsed.usage ?? { date: today, newCardsStarted: 0 }, today),
      savedAt: parsed.savedAt ?? new Date().toISOString(),
    };
  } catch {
    return { progress: ensureProgress(content.phrases, {}), usage: { date: today, newCardsStarted: 0 }, savedAt: new Date().toISOString() };
  }
}

export function saveApp(content: ContentFile, state: AppState): AppState {
  const next = { ...state, savedAt: new Date().toISOString() };
  localStorage.setItem(CONTENT_KEY, JSON.stringify(content));
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  return next;
}

export function resetLocalData(): void {
  localStorage.removeItem(CONTENT_KEY);
  localStorage.removeItem(STORAGE_KEY);
}

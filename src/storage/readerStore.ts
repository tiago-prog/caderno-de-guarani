export type ReaderDocument = {
  id: string;
  title: string;
  text: string;
  updatedAt: string;
};

const READER_KEY = "caderno-guarani-reader-v1";

export function loadReaderDocuments(): ReaderDocument[] {
  try {
    const raw = localStorage.getItem(READER_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as ReaderDocument[];
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(document =>
      typeof document?.id === "string" &&
      typeof document?.title === "string" &&
      typeof document?.text === "string" &&
      typeof document?.updatedAt === "string",
    );
  } catch {
    return [];
  }
}

export function saveReaderDocuments(documents: ReaderDocument[]): void {
  localStorage.setItem(READER_KEY, JSON.stringify(documents));
}

export type ReaderDocument = {
  id: string;
  title: string;
  text: string;
  updatedAt: string;
};

const READER_KEY = "caderno-guarani-reader-v1";

const STARTER_DOCUMENTS: ReaderDocument[] = [
  {
    id: "reader-starter-1",
    title: "Nível 1 · Primeira conversa",
    text: "Revy porã pa?\nAvy porã. Ha'vy ndee?\nXee avy porã avei.",
    updatedAt: "2026-12-24T00:00:00.000Z",
  },
  {
    id: "reader-starter-2",
    title: "Nível 2 · Casa e modo de viver",
    text: "Xeru hekony xeryvy ro py.\nAike opy.\nTeko porã rupi ikuai va'e ovy'a 'rã.",
    updatedAt: "2026-12-24T00:00:00.000Z",
  },
  {
    id: "reader-starter-3",
    title: "Nível 3 · Movimento e convivência",
    text: "Ndee reo ta ramo aa ta avei.\nTereo eme a katy.\nTeko porã rupi ikuai va'e ovy'a 'rã.",
    updatedAt: "2026-12-24T00:00:00.000Z",
  },
];

export function loadReaderDocuments(): ReaderDocument[] {
  try {
    const raw = localStorage.getItem(READER_KEY);
    if (!raw) return STARTER_DOCUMENTS;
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

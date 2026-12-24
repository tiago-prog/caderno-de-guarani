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

const ADVANCED_DOCUMENTS: ReaderDocument[] = [
  {
    id: "reader-advanced-4",
    title: "Nível 4 · Aspecto e caminho",
    text: "Ndee reo ta ramo aa ta avei.\nTereo eme a katy.\nXeru hekony xeryvy ro py.",
    updatedAt: "2026-12-24T00:00:00.000Z",
  },
  {
    id: "reader-advanced-5",
    title: "Nível 5 · Vida correta",
    text: "Teko porã rupi ikuai va'e ovy'a 'rã.\nGueko porã reve omano.\nTeko vai pejapove eme joupe.",
    updatedAt: "2026-12-24T00:00:00.000Z",
  },
  {
    id: "reader-advanced-6",
    title: "Nível 6 · Milho e comunidade",
    text: "Avaxi ty.\nAvaxi ku'i mbaipy.\nTeko porã rupi ikuai va'e ovy'a 'rã.\nNdee reo ta ramo aa ta avei.",
    updatedAt: "2026-12-24T00:00:00.000Z",
  },
];

export function loadReaderDocuments(): ReaderDocument[] {
  try {
    const raw = localStorage.getItem(READER_KEY);
    if (!raw) return STARTER_DOCUMENTS;
    const parsed = JSON.parse(raw) as ReaderDocument[];
    if (!Array.isArray(parsed)) return [];
    const valid = parsed.filter(document =>
      typeof document?.id === "string" &&
      typeof document?.title === "string" &&
      typeof document?.text === "string" &&
      typeof document?.updatedAt === "string",
    );
    const storedIds = new Set(valid.map(document => document.id));
    return [...valid, ...ADVANCED_DOCUMENTS.filter(document => !storedIds.has(document.id))];
  } catch {
    return [];
  }
}

export function saveReaderDocuments(documents: ReaderDocument[]): void {
  localStorage.setItem(READER_KEY, JSON.stringify(documents));
}

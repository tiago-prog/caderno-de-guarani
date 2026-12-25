export type VerificationState = "a-conferir" | "conferida";
export type PartsVerification = "não analisadas" | "a-conferir" | "conferidas";

export type PhrasePart = {
  surface: string;
  meaning?: string;
  role?: string;
  confidence: "segura" | "incerta";
  note?: string;
};

export type SourceReference = {
  label: string;
  url: string;
  timestamp?: string;
  note?: string;
};

export type PhraseVerification = {
  phrase: VerificationState;
  translation: VerificationState;
  parts: PartsVerification;
};

export type Phrase = {
  id: string;
  type?: "phrase" | "word";
  guarani: string;
  portuguese: string;
  situation: string;
  verification: PhraseVerification;
  parts: PhrasePart[];
  sources: SourceReference[];
  note: string;
};

export type PersonalWord = Phrase & {
  type: "word";
  origin: "pessoal";
};

export type ContentFile = {
  format: "caderno-guarani-content";
  formatVersion: 1;
  language: "gn";
  phrases: Phrase[];
  words: PersonalWord[];
};

export type CardState = "new" | "learning" | "review";

export type CardProgress = {
  cardId: string;
  state: CardState;
  level: number;
  dueDate: string | null;
  reviewCount: number;
  lapseCount: number;
  lastReviewedDate: string | null;
};

export type UsageState = {
  date: string;
  newCardsStarted: number;
};

export type AppState = {
  progress: Record<string, CardProgress>;
  usage: UsageState;
  savedAt: string;
};

export type SessionCardKind = "due" | "new" | "retry";

export type SessionCard = {
  cardId: string;
  kind: SessionCardKind;
};

export type StudySession = {
  today: string;
  queue: SessionCard[];
  completed: string[];
  retriedCardIds: string[];
};

export type BackupFile = {
  format: "caderno-guarani-backup";
  formatVersion: 1;
  exportedAt: string;
  language: "gn";
  content: ContentFile;
  appState: AppState;
  readerDocuments?: import("../storage/readerStore").ReaderDocument[];
};

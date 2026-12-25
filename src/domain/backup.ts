import type { BackupFile, ContentFile, AppState } from "./types";
import type { ReaderDocument } from "../storage/readerStore";

export function createBackup(content: ContentFile, appState: AppState, readerDocuments: ReaderDocument[] = []): BackupFile {
  return {
    format: "caderno-guarani-backup",
    formatVersion: 1,
    exportedAt: new Date().toISOString(),
    language: "gn",
    content,
    appState,
    readerDocuments,
  };
}

export function parseBackup(value: unknown): BackupFile {
  if (!value || typeof value !== "object") throw new Error("O arquivo não contém um objeto válido.");
  const candidate = value as Partial<BackupFile>;
  if (candidate.format !== "caderno-guarani-backup" || candidate.formatVersion !== 1) {
    throw new Error("Este arquivo não é um backup compatível do Caderno de Guarani.");
  }
  if (candidate.language !== "gn" || !candidate.content || !candidate.appState) {
    throw new Error("O backup está incompleto ou pertence a outro aplicativo.");
  }
  if (!Array.isArray(candidate.content.phrases) || !Array.isArray(candidate.content.words ?? [])) throw new Error("O conteúdo do backup é inválido.");
  if (typeof candidate.appState.progress !== "object" || candidate.appState.progress === null) {
    throw new Error("O progresso do backup é inválido.");
  }
  if (candidate.readerDocuments !== undefined && !Array.isArray(candidate.readerDocuments)) {
    throw new Error("Os textos do leitor no backup são inválidos.");
  }
  return candidate as BackupFile;
}

import { describe, expect, it } from "vitest";
import { createBackup, parseBackup } from "./backup";
import type { AppState, ContentFile } from "./types";

const content: ContentFile = {
  format: "caderno-guarani-content",
  formatVersion: 1,
  language: "gn",
  phrases: [],
  words: [],
};

const appState: AppState = {
  progress: {},
  usage: { date: "2026-12-25", newCardsStarted: 0 },
  savedAt: "2026-12-25T00:00:00.000Z",
};

describe("backup local", () => {
  it("preserva textos do leitor no exportar e importar", () => {
    const readerDocuments = [{
      id: "reader-1",
      title: "Primeiro texto",
      text: "Revy porã pa?",
      updatedAt: "2026-12-25T00:00:00.000Z",
    }];

    const restored = parseBackup(createBackup(content, appState, readerDocuments));

    expect(restored.readerDocuments).toEqual(readerDocuments);
  });

  it("aceita backups antigos que ainda não tinham textos do leitor", () => {
    const oldBackup = createBackup(content, appState);
    delete oldBackup.readerDocuments;

    const restored = parseBackup(oldBackup);

    expect(restored.readerDocuments).toBeUndefined();
  });
});

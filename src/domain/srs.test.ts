import { describe, expect, it } from "vitest";
import { addDays, scheduleForgotten, scheduleRemembered } from "./srs";
import { applySessionAnswer, buildSession, createProgress, initialSession } from "./session";
import type { Phrase } from "./types";

const phrase = (id: string): Phrase => ({
  id,
  guarani: id,
  portuguese: id,
  situation: "teste",
  verification: { phrase: "a-conferir", translation: "a-conferir", parts: "não analisadas" },
  parts: [],
  sources: [],
  note: "",
});

describe("agenda SRS", () => {
  it("soma dias sem depender do fuso do navegador", () => {
    expect(addDays("2026-12-21", 1)).toBe("2026-12-22");
    expect(addDays("2026-12-31", 1)).toBe("2027-01-01");
  });

  it("avança 1, 3, 7, 14 e 30 dias", () => {
    let card = createProgress("gn-001");
    card = scheduleRemembered(card, "2026-12-21");
    expect(card.dueDate).toBe("2026-12-22");
    card = scheduleRemembered(card, "2026-12-22");
    expect(card.dueDate).toBe("2026-12-25");
    card = scheduleRemembered(card, "2026-12-25");
    expect(card.dueDate).toBe("2027-01-01");
    card = scheduleRemembered(card, "2027-01-01");
    expect(card.dueDate).toBe("2027-01-15");
    card = scheduleRemembered(card, "2027-01-15");
    expect(card.dueDate).toBe("2027-02-14");
  });

  it("reinicia o ciclo ao travar", () => {
    const card = scheduleForgotten({ ...createProgress("gn-001"), level: 3, state: "review" }, "2026-12-21");
    expect(card.level).toBe(0);
    expect(card.dueDate).toBe("2026-12-22");
    expect(card.lapseCount).toBe(1);
  });
});

describe("sessão", () => {
  it("prioriza vencidos e respeita cinco novos", () => {
    const phrases = Array.from({ length: 7 }, (_, index) => phrase(`gn-${index}`));
    const progress = Object.fromEntries(phrases.map(item => [item.id, createProgress(item.id)]));
    progress["gn-0"] = { ...progress["gn-0"], state: "review", dueDate: "2026-12-20" };
    const session = buildSession(phrases, progress, "2026-12-21", 5);
    expect(session.map(item => item.cardId)).toEqual(["gn-0", "gn-1", "gn-2", "gn-3", "gn-4", "gn-5"]);
  });

  it("recoloca o cartão travado uma vez e encerra após a segunda falha", () => {
    const progress = createProgress("gn-001");
    const first = applySessionAnswer(initialSession("2026-12-21", [{ cardId: "gn-001", kind: "new" }]), progress, "forgotten", "2026-12-21");
    expect(first.session.queue).toEqual([{ cardId: "gn-001", kind: "retry" }]);
    const second = applySessionAnswer(first.session, first.progress, "forgotten", "2026-12-21");
    expect(second.session.queue).toEqual([]);
    expect(second.progress.dueDate).toBe("2026-12-22");
  });
});

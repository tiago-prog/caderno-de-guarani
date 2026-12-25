import { useEffect, useMemo, useRef, useState } from "react";
import defaultContent from "./data/phrases.json";
import { createBackup, parseBackup } from "./domain/backup";
import { applySessionAnswer, buildSession, countNewCards, ensureProgress, initialSession } from "./domain/session";
import { isDue } from "./domain/srs";
import type { AppState, CardProgress, ContentFile, PersonalWord, Phrase, StudySession } from "./domain/types";
import { loadContent, loadState, saveApp, todayKey } from "./storage/localStore";
import { loadReaderDocuments, saveReaderDocuments, type ReaderDocument } from "./storage/readerStore";

const DEFAULT_CONTENT = defaultContent as ContentFile;
const NEW_DAILY_LIMIT = 5;

type Route = "today" | "review" | "phrases" | "reader" | "backup";

function routeFromPath(): Route {
  const path = window.location.pathname;
  if (path === "/review") return "review";
  if (path === "/phrases") return "phrases";
  if (path === "/reader") return "reader";
  if (path === "/backup") return "backup";
  return "today";
}

function navigate(route: Route) {
  const path = route === "today" ? "/" : `/${route}`;
  window.history.pushState({}, "", path);
  window.dispatchEvent(new PopStateEvent("popstate"));
}

function useRoute() {
  const [route, setRoute] = useState<Route>(routeFromPath);
  useEffect(() => {
    const onPopState = () => setRoute(routeFromPath());
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);
  return route;
}

function App() {
  const route = useRoute();
  const [content, setContent] = useState<ContentFile>(() => loadContent(DEFAULT_CONTENT));
  const [appState, setAppState] = useState<AppState>(() => loadState(loadContent(DEFAULT_CONTENT)));
  const [session, setSession] = useState<StudySession | null>(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const [pendingChoice, setPendingChoice] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [readerDocuments, setReaderDocuments] = useState<ReaderDocument[]>(loadReaderDocuments);

  const today = todayKey();
  const progress = appState.progress;
  const studyItems: Phrase[] = useMemo(() => [...content.phrases, ...content.words], [content.phrases, content.words]);
  const dueCount = useMemo(
    () => studyItems.filter(phrase => isDue(progress[phrase.id], today)).length,
    [studyItems, progress, today],
  );
  const newCount = useMemo(
    () => studyItems.filter(phrase => progress[phrase.id]?.state === "new").length,
    [studyItems, progress],
  );
  const newRemaining = Math.max(0, NEW_DAILY_LIMIT - appState.usage.newCardsStarted);

  useEffect(() => {
    const nextProgress = ensureProgress(studyItems, appState.progress);
    if (Object.keys(nextProgress).length !== Object.keys(appState.progress).length) {
      commit({ ...appState, progress: nextProgress });
    }
    // O aviso é temporário e não deve competir com a leitura do cartão.
    if (notice) {
      const timer = window.setTimeout(() => setNotice(null), 3600);
      return () => window.clearTimeout(timer);
    }
  }, [studyItems, appState, notice]);

  function commit(next: AppState) {
    const saved = saveApp(content, next);
    setAppState(saved);
  }

  function startSession(dueLimit?: number) {
    const queue = buildSession(
      studyItems,
      progress,
      today,
      Math.min(newRemaining, NEW_DAILY_LIMIT),
      dueLimit,
    );
    if (!queue.length) {
      setNotice("Não há cartões disponíveis agora.");
      return;
    }
    const nextUsage = {
      date: today,
      newCardsStarted: appState.usage.newCardsStarted + countNewCards(queue),
    };
    commit({ ...appState, usage: nextUsage });
    setSession(initialSession(today, queue));
    setShowAnswer(false);
    setPendingChoice(false);
    navigate("review");
  }

  function requestSession() {
    if (dueCount > 15) setPendingChoice(true);
    else startSession();
  }

  function answerCurrent(answer: "remembered" | "forgotten") {
    if (!session?.queue[0]) return;
    const cardId = session.queue[0].cardId;
    const result = applySessionAnswer(session, progress[cardId], answer, today);
    commit({ ...appState, progress: { ...progress, [cardId]: result.progress } });
    setShowAnswer(false);
    setSession(result.session);
    if (!result.session.queue.length) setNotice("Sessão concluída. Bom estudo.");
  }

  function resetSession() {
    setSession(null);
    setShowAnswer(false);
    navigate("today");
  }

  const currentPhrase = session?.queue[0]
    ? studyItems.find(phrase => phrase.id === session.queue[0].cardId) ?? null
    : null;

  function addPersonalWord(word: PersonalWord) {
    if (studyItems.some(item => item.guarani.trim().toLowerCase() === word.guarani.trim().toLowerCase())) {
      setNotice("Essa forma já está no caderno.");
      return;
    }
    const nextContent = { ...content, words: [...content.words, word] };
    const nextState = { ...appState, progress: ensureProgress([...nextContent.phrases, ...nextContent.words], appState.progress) };
    setContent(nextContent);
    setAppState(saveApp(nextContent, nextState));
    setNotice("Palavra pessoal adicionada ao caderno.");
  }

  function updateReaderDocuments(next: ReaderDocument[]) {
    setReaderDocuments(next);
    saveReaderDocuments(next);
  }

  return (
    <div className="learning-app">
      <Sidebar route={route} dueCount={dueCount} />
      <main className="learning-main">
        <MobileTopbar route={route} />
        {route === "today" && (
          <TodayScreen
            phrases={studyItems}
            progress={progress}
            dueCount={dueCount}
            newCount={newCount}
            newRemaining={newRemaining}
            requestSession={requestSession}
            pendingChoice={pendingChoice}
            closeChoice={() => setPendingChoice(false)}
            startLimited={() => startSession(15)}
            startAll={() => startSession()}
          />
        )}
        {route === "review" && currentPhrase && session && (
          <ReviewScreen
            phrase={currentPhrase}
            session={session}
            showAnswer={showAnswer}
            onReveal={() => setShowAnswer(true)}
            onAnswer={answerCurrent}
            onExit={resetSession}
          />
        )}
        {route === "review" && (!currentPhrase || !session) && (
          <ReviewLobby dueCount={dueCount} newCount={newCount} canStart={dueCount > 0 || (newCount > 0 && newRemaining > 0)} onStart={requestSession} />
        )}
        {route === "phrases" && <PhrasesScreen phrases={content.phrases} words={content.words} onAddWord={addPersonalWord} />}
        {route === "reader" && <ReaderScreen documents={readerDocuments} vocabulary={studyItems} onChange={updateReaderDocuments} onAddWord={addPersonalWord} />}
        {route === "backup" && (
          <BackupScreen
            content={content}
            appState={appState}
            readerDocuments={readerDocuments}
            onRestore={(nextContent, nextState, nextReaderDocuments) => {
              setContent(nextContent);
              const saved = saveApp(nextContent, nextState);
              setAppState(saved);
              setReaderDocuments(nextReaderDocuments);
              saveReaderDocuments(nextReaderDocuments);
              setSession(null);
              setNotice("Backup restaurado no dispositivo.");
            }}
          />
        )}
      </main>
      <MobileNav route={route} dueCount={dueCount} />
      {notice && <div className="toast" role="status">{notice}</div>}
    </div>
  );
}

function Brand() {
  return (
    <div className="brand-wordmark">
      <span className="brand-seal">瓜</span>
      <span><strong>Caderno</strong><small>DE GUARANI</small></span>
    </div>
  );
}

function navItems(dueCount: number) {
  return [
    { route: "today" as Route, label: "Hoje", glyph: "今", count: dueCount },
    { route: "review" as Route, label: "Revisão", glyph: "學", count: 0 },
    { route: "phrases" as Route, label: "Frases", glyph: "文", count: 0 },
    { route: "reader" as Route, label: "Leitor", glyph: "▤", count: 0 },
    { route: "backup" as Route, label: "Backup", glyph: "↗", count: 0 },
  ];
}

function Sidebar({ route, dueCount }: { route: Route; dueCount: number }) {
  return (
    <aside className="learning-sidebar">
      <button className="brand-button" onClick={() => navigate("today")} aria-label="Ir para Hoje"><Brand /></button>
      <nav className="side-nav" aria-label="Navegação principal">
        {navItems(dueCount).map(item => (
          <button key={item.route} className={`side-nav-item ${route === item.route ? "active" : ""}`} onClick={() => navigate(item.route)}>
            <span className="nav-glyph">{item.glyph}</span><span>{item.label}</span>{item.count > 0 && <b>{item.count}</b>}
          </button>
        ))}
      </nav>
      <div className="sidebar-note"><span className="status-dot confirmed" /> Conteúdo local<br />e sem conta</div>
    </aside>
  );
}

function MobileTopbar({ route }: { route: Route }) {
  const label = navItems(0).find(item => item.route === route)?.label ?? "Hoje";
  return <header className="mobile-topbar"><Brand /><span>{label}</span></header>;
}

function MobileNav({ route, dueCount }: { route: Route; dueCount: number }) {
  return <nav className="mobile-nav" aria-label="Navegação móvel">
    {navItems(dueCount).map(item => <button key={item.route} className={route === item.route ? "active" : ""} onClick={() => navigate(item.route)}>
      <span className="mobile-nav-glyph">{item.glyph}</span><span>{item.label}</span>{item.count > 0 && <b>{item.count}</b>}
    </button>)}
  </nav>;
}

function PageHeader({ eyebrow, title, description, action }: { eyebrow: string; title: string; description: string; action?: React.ReactNode }) {
  return <header className="page-header"><div><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p>{description}</p></div>{action && <div className="page-action">{action}</div>}</header>;
}

function TodayScreen({
  phrases, progress, dueCount, newCount, newRemaining, requestSession, pendingChoice, closeChoice, startLimited, startAll,
}: {
  phrases: Phrase[];
  progress: Record<string, CardProgress>;
  dueCount: number;
  newCount: number;
  newRemaining: number;
  requestSession: () => void;
  pendingChoice: boolean;
  closeChoice: () => void;
  startLimited: () => void;
  startAll: () => void;
}) {
  const canStudy = dueCount > 0 || (newCount > 0 && newRemaining > 0);
  const nextPhrase = phrases.find(phrase => isDue(progress[phrase.id], todayKey()));
  return <div className="page-wrap">
    <PageHeader eyebrow="CADERNO LOCAL · ESTUDO DE HOJE" title="Hoje" description="Uma frase por vez. Tente lembrar o sentido antes de revelar a resposta." action={<button className="button-seal" onClick={requestSession} disabled={!canStudy}>Começar sessão <span>→</span></button>} />
    <section className="dashboard-grid today-grid">
      <article className="editorial-card review-card"><p className="card-kicker">PARA REVISAR</p><strong>{dueCount}</strong><p>{dueCount === 1 ? "frase espera sua lembrança" : "frases esperam sua lembrança"}</p><button className="text-link light" onClick={requestSession} disabled={!canStudy}>Abrir revisão <span>→</span></button></article>
      <article className="editorial-card stat-card"><p className="card-kicker">NOVAS HOJE</p><strong>{Math.min(newCount, newRemaining)}</strong><p>{newRemaining === 0 ? "limite diário alcançado" : "até 5 frases podem entrar"}</p><div className="stat-rule"><span style={{ width: `${Math.min(100, ((NEW_DAILY_LIMIT - newRemaining) / NEW_DAILY_LIMIT) * 100)}%` }} /></div><small>{NEW_DAILY_LIMIT - newRemaining}/{NEW_DAILY_LIMIT} iniciadas hoje</small></article>
      <article className="editorial-card stat-card"><p className="card-kicker">NO CADERNO</p><strong>{phrases.length}</strong><p>itens locais cadastrados</p><button className="text-link" onClick={() => navigate("phrases")}>Ver conteúdo <span>→</span></button></article>
    </section>
    <section className="content-section today-lower">
      <article className="editorial-card reading-card"><div className="section-title"><div><p className="card-kicker">PRÓXIMO ITEM</p><h2>{nextPhrase ? "Continue de onde parou" : "O caderno está em dia"}</h2></div><span className="status-dot" /></div>{nextPhrase ? <><p className="guarani-preview">{nextPhrase.guarani}</p><p className="muted-copy">A tradução aparece somente dentro da revisão.</p><div className="verification-line"><VerificationBadge state={nextPhrase.verification.phrase} label="frase" /><VerificationBadge state={nextPhrase.verification.translation} label="sentido" /></div></> : <p className="muted-copy empty-copy">Quando um item vencer, ele aparecerá aqui. Por enquanto, você pode conhecer o conteúdo do caderno.</p>}</article>
      <article className="editorial-card study-note"><p className="card-kicker">COMO ESTUDAR</p><h2>Primeiro tente. Depois confira.</h2><p className="muted-copy">Veja o Guarani, fale em voz alta se quiser e tente lembrar o sentido. Só então revele a tradução e escolha o resultado.</p><div className="study-steps"><span><b>01</b> lembrar</span><span><b>02</b> revelar</span><span><b>03</b> registrar</span></div></article>
    </section>
    {pendingChoice && <div className="modal-backdrop" role="presentation"><div className="choice-modal" role="dialog" aria-modal="true" aria-labelledby="session-choice-title"><button className="modal-close" onClick={closeChoice} aria-label="Fechar">×</button><p className="card-kicker">MUITOS ATRASADOS</p><h2 id="session-choice-title">Vamos por partes?</h2><p>Há {dueCount} frases pendentes. Você pode fazer uma sessão curta agora ou revisar tudo de uma vez.</p><div className="modal-actions"><button className="button-quiet" onClick={startLimited}>Fazer 15</button><button className="button-seal" onClick={startAll}>Revisar tudo</button></div></div></div>}
  </div>;
}

function ReviewLobby({ dueCount, newCount, canStart, onStart }: { dueCount: number; newCount: number; canStart: boolean; onStart: () => void }) {
  return <div className="page-wrap review-page"><PageHeader eyebrow="REVISÃO · SESSÃO" title="Revisar" description="Os cartões vencidos vêm primeiro. Frases novas entram depois, até o limite do dia." /><section className="review-lobby"><div className="review-lobby-stats"><article><p className="card-kicker">VENCIDAS</p><strong>{dueCount}</strong><p>aguardando revisão</p></article><article><p className="card-kicker">NOVAS</p><strong>{Math.min(newCount, NEW_DAILY_LIMIT)}</strong><p>disponíveis hoje</p></article><article><p className="card-kicker">RITMO</p><strong>5</strong><p>novas por dia</p></article></div><div className="review-choice"><p className="card-kicker">PRÓXIMO PASSO</p><h2>Uma frase por vez.</h2><p>Não há pressão para acertar tudo. O importante é tentar lembrar antes de olhar a resposta.</p><button className="button-seal" onClick={onStart} disabled={!canStart}>Começar sessão <span>→</span></button></div></section></div>;
}

function ReviewScreen({ phrase, session, showAnswer, onReveal, onAnswer, onExit }: { phrase: Phrase; session: StudySession; showAnswer: boolean; onReveal: () => void; onAnswer: (answer: "remembered" | "forgotten") => void; onExit: () => void }) {
  const total = session.completed.length + session.queue.length;
  const progress = total ? Math.round((session.completed.length / total) * 100) : 0;
  return <div className="page-wrap review-page"><div className="review-topline"><button className="text-link" onClick={onExit}>← Hoje</button><span>{session.queue.length + session.completed.length} cartões na sessão</span></div><div className="review-progress"><span>{session.completed.length + 1}/{total}</span><i><b style={{ width: `${progress}%` }} /></i><small>{session.queue[0]?.kind === "new" ? "nova" : session.queue[0]?.kind === "retry" ? "de novo" : "revisão"}</small></div><section className={`flashcard ${showAnswer ? "flipped" : ""}`} aria-live="polite"><p className="card-kicker">{showAnswer ? "SENTIDO EM PORTUGUÊS" : "TENTE LEMBRAR"}</p>{showAnswer ? <><strong className="answer-text">{phrase.portuguese}</strong>{phrase.parts.length > 0 && <div className="parts-list">{phrase.parts.map(part => <span key={`${part.surface}-${part.meaning}`}>{part.surface}{part.meaning ? ` · ${part.meaning}` : ""}</span>)}</div>}<VerificationLine phrase={phrase} /></> : <><strong className="phrase-text">{phrase.guarani}</strong><button className="button-quiet reveal-button" onClick={onReveal}>Mostrar resposta</button><small>fale em voz alta se quiser</small></>}</section>{showAnswer ? <div className="rating-row"><button className="rating-forgot" onClick={() => onAnswer("forgotten")}><span>Travei</span><small>volta para o fim</small></button><button className="rating-remembered" onClick={() => onAnswer("remembered")}><span>Lembrei</span><small>agendar próxima</small></button></div> : <p className="review-hint">A resposta só aparece depois da sua tentativa.</p>}</div>;
}

function PhrasesScreen({ phrases, words, onAddWord }: { phrases: Phrase[]; words: PersonalWord[]; onAddWord: (word: PersonalWord) => void }) {
  const [search, setSearch] = useState("");
  const [situation, setSituation] = useState("todas");
  const [showAdd, setShowAdd] = useState(false);
  const situations = ["todas", ...Array.from(new Set(phrases.map(phrase => phrase.situation)))];
  const filtered = phrases.filter(phrase => {
    const matchesSearch = `${phrase.guarani} ${phrase.portuguese}`.toLowerCase().includes(search.toLowerCase());
    return matchesSearch && (situation === "todas" || phrase.situation === situation);
  });
  const filteredWords = words.filter(word => `${word.guarani} ${word.portuguese}`.toLowerCase().includes(search.toLowerCase()));
  return <div className="page-wrap"><PageHeader eyebrow="CONTEÚDO LOCAL" title="Frases" description="Frases guiadas para começar e palavras pessoais para quem quer guardar mais." action={<button className="button-seal" onClick={() => setShowAdd(true)}>Adicionar palavra <span>＋</span></button>} /><div className="toolbar"><label className="search-field"><span>⌕</span><input value={search} onChange={event => setSearch(event.target.value)} placeholder="Buscar frase ou palavra" /></label><select value={situation} onChange={event => setSituation(event.target.value)} aria-label="Filtrar situação">{situations.map(item => <option key={item} value={item}>{item === "todas" ? "Todas as situações" : item}</option>)}</select><span className="toolbar-count">{filtered.length + filteredWords.length} itens</span></div><div className="phrase-list">{filtered.map(phrase => <article className="phrase-row" key={phrase.id}><div className="phrase-main"><span className="phrase-id">{phrase.id} · FRASE GUIADA</span><strong>{phrase.guarani}</strong><p>{phrase.portuguese}</p></div><span className="situation-tag">{phrase.situation}</span><div className="verification-stack"><VerificationBadge state={phrase.verification.phrase} label="frase" /><VerificationBadge state={phrase.verification.translation} label="tradução" /><VerificationBadge state={phrase.verification.parts === "conferidas" ? "conferida" : "a-conferir"} label="partes" /></div></article>)}{filteredWords.map(word => <article className="phrase-row personal-row" key={word.id}><div className="phrase-main"><span className="phrase-id">{word.id} · PALAVRA PESSOAL</span><strong>{word.guarani}</strong><p>{word.portuguese}</p></div><span className="situation-tag">pessoal</span><div className="verification-stack"><VerificationBadge state={word.verification.translation} label="sentido" /><span className="verification-badge"><i />adicionada por você</span></div></article>)}{filtered.length === 0 && filteredWords.length === 0 && <div className="empty-note">Nenhum item encontrado.</div>}</div>{showAdd && <AddWordModal onClose={() => setShowAdd(false)} onSave={word => { onAddWord(word); setShowAdd(false); }} />}</div>;
}

function AddWordModal({ onClose, onSave }: { onClose: () => void; onSave: (word: PersonalWord) => void }) {
  const [guarani, setGuarani] = useState("");
  const [portuguese, setPortuguese] = useState("");
  const [note, setNote] = useState("");
  const canSave = guarani.trim().length > 0 && portuguese.trim().length > 0;
  function save() {
    if (!canSave) return;
    onSave({ id: `personal-${Date.now()}`, type: "word", origin: "pessoal", guarani: guarani.trim(), portuguese: portuguese.trim(), situation: "pessoal", verification: { phrase: "conferida", translation: "a-conferir", parts: "não analisadas" }, parts: [], sources: [], note: note.trim() });
  }
  return <div className="modal-backdrop"><div className="choice-modal add-word-modal" role="dialog" aria-modal="true" aria-labelledby="add-word-title"><button className="modal-close" onClick={onClose} aria-label="Fechar">×</button><p className="card-kicker">ADIÇÃO PESSOAL</p><h2 id="add-word-title">Guardar uma palavra</h2><p>A palavra entra no seu caderno como <strong>a conferir</strong>. Você pode estudá-la sem alterar a base oficial.</p><label>Guarani<input autoFocus value={guarani} onChange={event => setGuarani(event.target.value)} placeholder="Forma ou expressão" /></label><label>Sentido em Português<input value={portuguese} onChange={event => setPortuguese(event.target.value)} placeholder="O que você acha que significa" /></label><label>Anotação opcional<textarea value={note} onChange={event => setNote(event.target.value)} placeholder="Fonte, contexto ou dúvida" rows={3} /></label><div className="modal-actions"><button className="button-quiet" onClick={onClose}>Cancelar</button><button className="button-seal" onClick={save} disabled={!canSave}>Adicionar</button></div></div></div>;
}

function normalizeReaderToken(value: string) {
  return value.toLocaleLowerCase("pt-BR").replace(/[.,!?;:()[\]"“”]/g, "").trim();
}

function readerTokens(text: string) {
  return text.split(/(\s+|[.,!?;:()[\]"“”]+)/).filter(Boolean);
}

function ReaderScreen({ documents, vocabulary, onChange, onAddWord }: { documents: ReaderDocument[]; vocabulary: Phrase[]; onChange: (documents: ReaderDocument[]) => void; onAddWord: (word: PersonalWord) => void }) {
  const [selectedId, setSelectedId] = useState<string | null>(documents[0]?.id ?? null);
  const [selectedText, setSelectedText] = useState("");
  const [selectedToken, setSelectedToken] = useState("");
  const [mode, setMode] = useState<"read" | "edit">("read");
  const current = documents.find(document => document.id === selectedId) ?? null;
  const tokens = current ? readerTokens(current.text) : [];
  const uniqueTokens = Array.from(new Set(tokens.filter(token => /\p{L}/u.test(token)).map(normalizeReaderToken))).filter(Boolean);
  function matchForToken(token: string) {
    const exact = vocabulary.find(item => normalizeReaderToken(item.guarani) === token);
    if (exact || token.length < 2) return exact ? { entry: exact, related: false } : undefined;
    const related = vocabulary.find(item => {
      const form = normalizeReaderToken(item.guarani);
      return form.includes(" ") && form.split(/\s+/).includes(token);
    });
    return related ? { entry: related, related: true } : undefined;
  }
  const selectedMatch = matchForToken(selectedToken);
  const selectedEntry = selectedMatch?.entry;
  const knownEntries = uniqueTokens.map(token => ({ token, match: matchForToken(token) })).filter(item => item.match || item.token === selectedToken);

  function createDocument() {
    const document: ReaderDocument = { id: `reader-${Date.now()}`, title: "Novo texto", text: "", updatedAt: new Date().toISOString() };
    onChange([document, ...documents]);
    setSelectedId(document.id);
    setSelectedText("");
    setSelectedToken("");
    setMode("edit");
  }

  function updateCurrent(changes: Partial<ReaderDocument>) {
    if (!current) return;
    onChange(documents.map(document => document.id === current.id ? { ...document, ...changes, updatedAt: new Date().toISOString() } : document));
  }

  function selectDocument(id: string) {
    setSelectedId(id);
    setSelectedText("");
    setSelectedToken("");
    setMode("read");
  }

  function deleteCurrent() {
    if (!current || !window.confirm("Apagar este texto do dispositivo?")) return;
    const remaining = documents.filter(document => document.id !== current.id);
    onChange(remaining);
    setSelectedId(remaining[0]?.id ?? null);
    setSelectedText("");
    setSelectedToken("");
  }

  function addSelectedToNotebook() {
    const value = (selectedText || selectedToken).trim();
    if (!value) return;
    const portuguese = window.prompt("Qual é o sentido deste trecho em português?");
    if (!portuguese?.trim()) return;
    onAddWord({
      id: `personal-${Date.now()}`,
      type: "word",
      origin: "pessoal",
      guarani: value,
      portuguese: portuguese.trim(),
      situation: "leitor",
      verification: { phrase: "conferida", translation: "a-conferir", parts: "não analisadas" },
      parts: [],
      sources: [],
      note: `Trecho selecionado no leitor: ${current?.title ?? "texto sem título"}`,
    });
    setSelectedText("");
  }

  return <div className="page-wrap reader-page">
    <PageHeader eyebrow="LEITURA LOCAL · SEM DIÁRIO ONLINE" title="Leitor" description="Leia com calma, toque nas palavras e veja o vocabulário conhecido ao lado. Textos e seleções ficam no dispositivo." action={<button className="button-seal" onClick={createDocument}>Novo texto <span>＋</span></button>} />
    <div className="reader-layout">
      <aside className="reader-library editorial-card">
        <div className="section-title"><div><p className="card-kicker">MEUS TEXTOS</p><h2>{documents.length}</h2></div></div>
        {documents.length === 0 && <p className="muted-copy">Ainda não há textos salvos. Comece colando um trecho que você ouviu fora do app.</p>}
        <div className="reader-document-list">{documents.map(document => <button key={document.id} className={`reader-document ${document.id === selectedId ? "active" : ""}`} onClick={() => selectDocument(document.id)}><strong>{document.title || "Sem título"}</strong><small>{document.text.trim() ? `${document.text.trim().split(/\s+/).length} palavras` : "vazio"}</small></button>)}</div>
      </aside>
      <section className="reader-editor editorial-card">
        {!current ? <div className="reader-empty"><p className="card-kicker">PRIMEIRO TEXTO</p><h2>Comece por um trecho que você ouviu.</h2><p className="muted-copy">O leitor não corrige nem traduz. Ele serve para guardar, reler e selecionar partes para seu caderno pessoal.</p><button className="button-seal" onClick={createDocument}>Criar texto <span>→</span></button></div> : <>
          <div className="reader-editor-head"><label className="reader-title-label">Título<input value={current.title} onChange={event => updateCurrent({ title: event.target.value })} /></label><div className="reader-mode-actions"><button className={mode === "read" ? "button-seal" : "button-quiet"} onClick={() => setMode("read")}>Ler</button><button className={mode === "edit" ? "button-seal" : "button-quiet"} onClick={() => setMode("edit")}>Editar</button><button className="text-link" onClick={deleteCurrent}>Apagar</button></div></div>
          {mode === "edit" ? <textarea className="reader-textarea" value={current.text} onChange={event => updateCurrent({ text: event.target.value })} placeholder="Cole aqui uma frase, transcrição ou trecho de estudo..." /> : <div className="reader-reading-surface" aria-label="Texto para leitura">{tokens.length ? tokens.map((token, index) => /\p{L}/u.test(token) ? <button key={`${token}-${index}`} className={`reader-token ${normalizeReaderToken(token) === selectedToken ? "selected" : ""}`} onClick={() => { setSelectedToken(normalizeReaderToken(token)); setSelectedText(""); }}>{token}</button> : <span key={`${token}-${index}`}>{token}</span>) : <span className="reader-placeholder">O texto aparecerá aqui depois que você colar um trecho no modo Editar.</span>}</div>}
          <div className="reader-tools"><span>{selectedText || selectedToken ? `Selecionado: ${selectedText || selectedToken}` : "Toque em uma palavra para consultar"}</span><button className="button-quiet" onClick={addSelectedToNotebook} disabled={!selectedText.trim() && !selectedToken}>Guardar seleção no caderno</button></div>
        </>}
      </section>
      <aside className="reader-vocabulary editorial-card">
        <p className="card-kicker">VOCABULÁRIO DO TEXTO</p><h2>{knownEntries.length}</h2><p className="muted-copy">Palavras que já têm uma entrada no caderno aparecem com sentido.</p>
        <div className="vocabulary-list">{knownEntries.length ? knownEntries.map(({ token, match }) => <button key={token} className={`vocabulary-item ${token === selectedToken ? "active" : ""}`} onClick={() => setSelectedToken(token)}><strong>{token}</strong><span>{match?.related ? `expressão: ${match.entry.portuguese}` : match?.entry.portuguese ?? "a conferir"}</span></button>) : <p className="muted-copy">Toque em uma palavra ou adicione o texto ao caderno para começar.</p>}</div>
        {selectedToken && <div className="vocabulary-detail"><span className="card-kicker">PALAVRA SELECIONADA</span><strong>{selectedToken}</strong><p>{selectedMatch?.related ? `Aparece em uma expressão: ${selectedEntry?.portuguese}` : selectedEntry?.portuguese ?? "Ainda não há sentido registrado para esta forma."}</p><button className="button-quiet" onClick={addSelectedToNotebook}>Guardar no caderno</button></div>}
      </aside>
    </div>
  </div>;
}

function BackupScreen({ content, appState, readerDocuments, onRestore }: { content: ContentFile; appState: AppState; readerDocuments: ReaderDocument[]; onRestore: (content: ContentFile, state: AppState, readerDocuments: ReaderDocument[]) => void }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState<{ content: ContentFile; state: AppState; readerDocuments: ReaderDocument[] } | null>(null);
  function exportBackup() {
    const backup = createBackup(content, appState, readerDocuments);
    const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `caderno-guarani-backup-${todayKey()}.json`;
    link.click();
    URL.revokeObjectURL(url);
  }
  async function readFile(file: File) {
    setError(null);
    try {
      const value = parseBackup(JSON.parse(await file.text()));
      setPending({ content: value.content, state: value.appState, readerDocuments: value.readerDocuments ?? readerDocuments });
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Não foi possível ler este backup.");
    }
  }
  return <div className="page-wrap"><PageHeader eyebrow="DADOS NO DISPOSITIVO" title="Backup" description="Leve suas frases, textos do leitor e progresso com você. Nenhum dado precisa sair deste aparelho." /><section className="backup-grid"><article className="editorial-card backup-card"><p className="card-kicker">EXPORTAR</p><h2>Guardar uma cópia</h2><p className="muted-copy">Inclui conteúdo local, palavras pessoais, textos do leitor, progresso e anotações.</p><button className="button-seal" onClick={exportBackup}>Baixar backup <span>↓</span></button></article><article className="editorial-card backup-card"><p className="card-kicker">RESTAURAR</p><h2>Trazer um backup</h2><p className="muted-copy">O arquivo será validado antes de qualquer alteração. Seus dados atuais só serão substituídos depois da confirmação.</p><input ref={inputRef} type="file" accept="application/json,.json" hidden onChange={event => { const file = event.target.files?.[0]; if (file) void readFile(file); event.currentTarget.value = ""; }} /><button className="button-quiet" onClick={() => inputRef.current?.click()}>Escolher arquivo <span>→</span></button>{error && <p className="error-copy" role="alert">{error}</p>}</article></section>{pending && <div className="modal-backdrop"><div className="choice-modal" role="dialog" aria-modal="true"><button className="modal-close" onClick={() => setPending(null)} aria-label="Fechar">×</button><p className="card-kicker">BACKUP VALIDADO</p><h2>Restaurar este arquivo?</h2><p>{pending.content.phrases.length + pending.content.words.length} itens, {pending.readerDocuments?.length ?? 0} textos do leitor e o progresso salvo em {new Date(pending.state.savedAt).toLocaleDateString("pt-BR")} serão colocados neste dispositivo.</p><div className="modal-actions"><button className="button-quiet" onClick={() => setPending(null)}>Cancelar</button><button className="button-seal" onClick={() => { onRestore(pending.content, pending.state, pending.readerDocuments ?? []); setPending(null); }}>Restaurar</button></div></div></div>}</div>;
}

function VerificationBadge({ state, label }: { state: "a-conferir" | "conferida"; label: string }) {
  return <span className={`verification-badge ${state === "conferida" ? "is-confirmed" : ""}`}><i />{label}: {state}</span>;
}

function VerificationLine({ phrase }: { phrase: Phrase }) {
  return <div className="verification-line"><VerificationBadge state={phrase.verification.phrase} label="frase" /><VerificationBadge state={phrase.verification.translation} label="tradução" /></div>;
}

export default App;

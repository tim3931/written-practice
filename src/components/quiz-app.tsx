"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { QUESTION_BY_ID, QUESTIONS, type Question } from "@/lib/questions";
import {
  applyAnswer,
  emptyResults,
  markSeen,
  markUnansweredWrong,
  parseResults,
  progressOf,
  summarize,
  type QuizMode,
  type QuizSession,
  type ResultsFile,
  type SessionAnswer,
} from "@/lib/results";
import { isStaticHost, withBasePath } from "@/lib/asset-path";
import { shuffle } from "@/lib/shuffle";

type View = "home" | "quiz" | "summary" | "history";

type ActiveQuiz = {
  mode: QuizMode;
  questionIds: string[];
  index: number;
  order: number[];
  picked: number | null;
  revealed: boolean;
  retrying: boolean;
  answers: SessionAnswer[];
  startedAt: string;
  deadline: number | null;
};

const STORAGE_KEY = "written-test-results";

const MODE_LABEL: Record<QuizMode, string> = {
  all: "全部題目",
  unreviewed: "全部未溫習錯題",
  unseen20: "隨機 20 題未見過",
  revise: "溫習錯題",
  images: "全部圖像題",
  texts: "全部文字題",
};

const EXAM_SECONDS = 20 * 60;
const PASS_MARK = 16;

function readLocalResults(): ResultsFile | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return parseResults(JSON.parse(raw) as unknown);
  } catch {
    return null;
  }
}

function writeLocalResults(results: ResultsFile) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(results));
  } catch {
    // The results file remains the main copy when browser storage is unavailable.
  }
}

function newerResults(fileResults: ResultsFile, local: ResultsFile | null) {
  if (!local) return fileResults;
  if (!fileResults.updatedAt) return local.updatedAt ? local : fileResults;
  if (!local.updatedAt) return fileResults;
  return local.updatedAt > fileResults.updatedAt ? local : fileResults;
}

function formatTime(total: number) {
  const minutes = Math.floor(total / 60);
  const seconds = total % 60;
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

function modeQuestionIds(results: ResultsFile, mode: QuizMode): string[] {
  if (mode === "all") return QUESTIONS.map((question) => question.id);
  if (mode === "images") return QUESTIONS.filter((question) => question.image).map((question) => question.id);
  if (mode === "texts") return QUESTIONS.filter((question) => !question.image).map((question) => question.id);
  if (mode === "unseen20") {
    const unseen = QUESTIONS.filter((question) => !progressOf(results, question.id).seen).map(
      (question) => question.id,
    );
    return shuffle(unseen).slice(0, 20);
  }
  return QUESTIONS.filter((question) => progressOf(results, question.id).needsReview).map(
    (question) => question.id,
  );
}

export function QuizApp() {
  const [results, setResults] = useState<ResultsFile>(emptyResults);
  const [fileLabel, setFileLabel] = useState("data/quiz-results.json");
  const [loadState, setLoadState] = useState<"loading" | "ready" | "error">("loading");
  const [saveState, setSaveState] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [saveError, setSaveError] = useState("");
  const [view, setView] = useState<View>("home");
  const [quiz, setQuiz] = useState<ActiveQuiz | null>(null);
  const [summary, setSummary] = useState<QuizSession | null>(null);
  const [now, setNow] = useState(0);
  const [notice, setNotice] = useState("");
  const fileInput = useRef<HTMLInputElement>(null);
  const finishing = useRef(false);

  const stats = useMemo(() => summarize(results), [results]);

  useEffect(() => {
    let cancelled = false;
    const local = readLocalResults();
    if (isStaticHost()) {
      setResults(local ?? emptyResults());
      setFileLabel("這個瀏覽器");
      setLoadState("ready");
      return () => {
        cancelled = true;
      };
    }
    fetch("/api/results")
      .then(async (response) => {
        if (!response.ok) throw new Error("load failed");
        return response.json() as Promise<{ results: ResultsFile; file: string }>;
      })
      .then((payload) => {
        if (cancelled) return;
        const chosen = newerResults(payload.results, local);
        setResults(chosen);
        setFileLabel(payload.file);
        writeLocalResults(chosen);
        setLoadState("ready");
        if (local && chosen === local && local.updatedAt !== payload.results.updatedAt) {
          void persist(local);
        }
      })
      .catch(() => {
        if (cancelled) return;
        if (local) {
          setResults(local);
          setLoadState("ready");
          setSaveState("error");
          setSaveError("未能讀取本機結果檔，已改用這個瀏覽器保存的進度。");
          return;
        }
        setLoadState("error");
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!quiz?.deadline) return;
    const timer = window.setInterval(() => setNow(Date.now()), 250);
    return () => window.clearInterval(timer);
  }, [quiz?.deadline]);

  const remaining =
    quiz?.deadline && now > 0 ? Math.max(0, Math.ceil((quiz.deadline - now) / 1000)) : quiz?.deadline ? EXAM_SECONDS : null;

  useEffect(() => {
    if (remaining === 0 && quiz && view === "quiz" && !finishing.current) {
      void finishQuiz(quiz, true);
    }
    // finishQuiz closes over latest results; timer expiry is the trigger.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [remaining, view]);

  async function persist(next: ResultsFile) {
    setResults(next);
    writeLocalResults(next);
    setSaveState("saving");
    setSaveError("");
    if (isStaticHost()) {
      setFileLabel("這個瀏覽器");
      setSaveState("saved");
      return;
    }
    try {
      const response = await fetch("/api/results", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ results: next }),
      });
      const payload = (await response.json()) as { results?: ResultsFile; file?: string; error?: string };
      if (!response.ok || !payload.results) throw new Error(payload.error || "save failed");
      setResults(payload.results);
      if (payload.file) setFileLabel(payload.file);
      setSaveState("saved");
    } catch (error) {
      setSaveState("error");
      setSaveError(error instanceof Error ? error.message : "未能寫入本機結果檔。");
    }
  }

  function startMode(mode: QuizMode, onlyIds?: string[]) {
    const source = onlyIds ?? modeQuestionIds(results, mode);
    const ids = mode === "unseen20" && !onlyIds ? source : shuffle(source);
    if (ids.length === 0) {
      setNotice(
        mode === "unseen20"
          ? "題庫裏已經沒有未見過的題目。"
          : mode === "images" || mode === "texts" || mode === "all"
            ? "這個練習暫時沒有題目。"
            : "目前沒有未溫習的錯題。",
      );
      return;
    }
    setNotice("");
    finishing.current = false;
    const exam = mode === "unseen20";
    setQuiz({
      mode,
      questionIds: ids,
      index: 0,
      order: shuffle([0, 1, 2]),
      picked: null,
      revealed: false,
      retrying: false,
      answers: ids.map((questionId) => ({ questionId, selected: null, correct: false })),
      startedAt: new Date().toISOString(),
      deadline: exam ? Date.now() + EXAM_SECONDS * 1000 : null,
    });
    setView("quiz");
    if (exam) void persist(markSeen(results, ids));
  }

  function currentQuestion(active: ActiveQuiz): Question {
    return QUESTION_BY_ID.get(active.questionIds[active.index])!;
  }

  async function choose(optionIndex: number) {
    if (!quiz || quiz.revealed) return;
    const question = currentQuestion(quiz);
    const selected = quiz.order[optionIndex];
    const correct = selected === question.answer;
    const exam = quiz.mode === "unseen20";

    if (exam) {
      const answers = quiz.answers.map((answer, index) =>
        index === quiz.index ? { questionId: question.id, selected, correct } : answer,
      );
      setQuiz({ ...quiz, picked: optionIndex, answers });
      return;
    }

    const revise = quiz.mode === "revise" || quiz.mode === "unreviewed" || quiz.retrying;
    const nextResults = applyAnswer(results, question.id, selected, { revise });
    await persist(nextResults);

    const answers = quiz.answers.map((answer, index) =>
      index === quiz.index ? { questionId: question.id, selected, correct } : answer,
    );
    setQuiz({ ...quiz, picked: optionIndex, revealed: true, answers });
  }

  function retryWrong() {
    if (!quiz) return;
    setQuiz({
      ...quiz,
      picked: null,
      revealed: false,
      retrying: true,
      order: shuffle([0, 1, 2]),
    });
  }

  async function goNext() {
    if (!quiz) return;
    if (quiz.index + 1 >= quiz.questionIds.length) {
      await finishQuiz(quiz, false);
      return;
    }
    setQuiz({
      ...quiz,
      index: quiz.index + 1,
      order: shuffle([0, 1, 2]),
      picked: null,
      revealed: false,
      retrying: false,
    });
  }

  async function finishQuiz(active: ActiveQuiz, timedOut: boolean) {
    if (finishing.current) return;
    finishing.current = true;
    let nextResults = results;
    const answers = active.answers.map((answer) => {
      const question = QUESTION_BY_ID.get(answer.questionId);
      if (!question) return answer;
      if (active.mode === "unseen20") {
        const selected = answer.selected;
        const correct = selected !== null && selected === question.answer;
        if (selected !== null) nextResults = applyAnswer(nextResults, question.id, selected);
        else nextResults = markUnansweredWrong(nextResults, question.id);
        return { ...answer, correct };
      }
      return answer;
    });

    const score = answers.filter((answer) => answer.correct).length;
    const session: QuizSession = {
      id: `${Date.now()}`,
      mode: active.mode,
      startedAt: active.startedAt,
      finishedAt: new Date().toISOString(),
      questionIds: active.questionIds,
      answers,
      score,
      total: answers.length,
      timedOut,
    };
    nextResults = {
      ...nextResults,
      updatedAt: session.finishedAt,
      sessions: [...nextResults.sessions, session].slice(-40),
    };
    await persist(nextResults);
    setSummary(session);
    setQuiz(null);
    setView("summary");
  }

  function downloadResults() {
    const blob = new Blob([`${JSON.stringify(results, null, 2)}\n`], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "quiz-results.json";
    link.click();
    URL.revokeObjectURL(url);
  }

  async function importResults(file: File) {
    try {
      const parsed = parseResults(JSON.parse(await file.text()) as unknown);
      if (!parsed) {
        setNotice("這個檔案不是可用的練習結果。");
        return;
      }
      await persist(parsed);
      setNotice("已匯入結果，並寫回本機檔案。");
    } catch {
      setNotice("無法讀取這個檔案。");
    }
  }

  async function resetResults() {
    if (!window.confirm("清除全部練習紀錄？本機結果檔會一併重設。")) return;
    await persist(emptyResults());
    setNotice("練習紀錄已清除。");
    setView("home");
  }

  if (loadState === "loading") {
    return <main className="mx-auto flex min-h-full w-full max-w-3xl items-center px-4 py-16 text-muted-foreground">正在讀取本機結果檔…</main>;
  }

  if (loadState === "error") {
    return (
      <main className="mx-auto flex min-h-full w-full max-w-3xl flex-col gap-4 px-4 py-16">
        <h1 className="text-2xl font-semibold">未能讀取練習結果</h1>
        <p className="text-muted-foreground">請確認網站正在執行，然後重新整理。</p>
        <Button onClick={() => window.location.reload()}>重新整理</Button>
      </main>
    );
  }

  return (
    <div className="min-h-full bg-[linear-gradient(180deg,#f4f7f2_0%,#eef3ea_42%,#f7f6f1_100%)]">
      <header className="border-b border-emerald-900/10 bg-[#12352c] text-white">
        <div className="mx-auto flex w-full max-w-3xl flex-col gap-3 px-4 py-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs tracking-[0.18em] text-emerald-100/80">香港私家車筆試練習</p>
            <h1 className="mt-1 text-2xl font-semibold">甲部試模擬題</h1>
          </div>
          <p className="text-sm text-emerald-50/80">
            結果檔：{fileLabel}
            {saveState === "saving" ? " · 儲存中" : null}
            {saveState === "saved" ? " · 已寫入" : null}
            {saveState === "error" ? " · 寫入失敗" : null}
          </p>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-3xl flex-col gap-4 px-4 py-6">
        {saveState === "error" ? (
          <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-800">{saveError} 你仍可下載結果檔作備份。</p>
        ) : null}
        {notice ? <p className="rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-950">{notice}</p> : null}

        {view === "home" ? (
          <HomeView
            stats={stats}
            results={results}
            onStart={startMode}
            onHistory={() => setView("history")}
            onDownload={downloadResults}
            onImport={() => fileInput.current?.click()}
            onReset={() => void resetResults()}
          />
        ) : null}

        {view === "quiz" && quiz ? (
          <QuizView
            quiz={quiz}
            question={currentQuestion(quiz)}
            remaining={remaining}
            onChoose={(index) => void choose(index)}
            onRetry={retryWrong}
            onNext={() => void goNext()}
            onSubmit={() => void finishQuiz(quiz, false)}
            onJump={(index) => {
              const order = shuffle([0, 1, 2]);
              const selected = quiz.answers[index]?.selected ?? null;
              setQuiz({
                ...quiz,
                index,
                order,
                picked: selected === null ? null : order.indexOf(selected),
                revealed: false,
              });
            }}
            onLeave={() => {
              if (window.confirm("離開這次練習？已作答的題目會保留在結果檔。")) {
                setQuiz(null);
                setView("home");
              }
            }}
          />
        ) : null}

        {view === "summary" && summary ? (
          <SummaryView
            session={summary}
            onHome={() => setView("home")}
            onRevise={() =>
              startMode(
                "revise",
                summary.answers.filter((answer) => !answer.correct).map((answer) => answer.questionId),
              )
            }
          />
        ) : null}

        {view === "history" ? (
          <HistoryView sessions={results.sessions} onHome={() => setView("home")} />
        ) : null}

        <input
          ref={fileInput}
          type="file"
          accept="application/json"
          className="hidden"
          onChange={(event) => {
            const file = event.target.files?.[0];
            if (file) void importResults(file);
            event.target.value = "";
          }}
        />
      </main>
    </div>
  );
}

function HomeView({
  stats,
  results,
  onStart,
  onHistory,
  onDownload,
  onImport,
  onReset,
}: {
  stats: ReturnType<typeof summarize>;
  results: ResultsFile;
  onStart: (mode: QuizMode) => void;
  onHistory: () => void;
  onDownload: () => void;
  onImport: () => void;
  onReset: () => void;
}) {
  const seenPercent = stats.total === 0 ? 0 : Math.round((stats.seen / stats.total) * 100);
  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>練習進度</CardTitle>
          <CardDescription>
            題庫包括文字題，以及交通標誌、燈號、道路標記和停車距離等圖像題。內容按《道路使用者守則》2020年6月版和其後的筆試補充頁編寫，並加入2026年10月九號幹線里程標誌更新。這不是運輸署官方試題。做完全部題目，是為了熟習筆試範圍；正式筆試仍是20題，答對16題或以上合格。
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <Progress value={seenPercent}>
            <span className="text-sm">已見過 {stats.seen} / {stats.total}</span>
          </Progress>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            <Stat label="題庫" value={stats.total} />
            <Stat label="圖像題" value={stats.imageTotal} />
            <Stat label="文字題" value={stats.textTotal} />
            <Stat label="未見過" value={stats.unseen} />
            <Stat label="未溫習錯題" value={stats.unreviewed} />
            <Stat label="已溫習" value={stats.revised} />
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-3">
        <ModeButton
          title="回答全部題目"
          detail={`按題庫順序以外的隨機次序，完成全部 ${stats.total} 題。答錯會即時顯示正確答案和解釋。`}
          onClick={() => onStart("all")}
        />
        <ModeButton
          title="回答全部未溫習錯題"
          detail={
            stats.unreviewed === 0
              ? "暫時沒有未溫習的錯題。答錯的題目會留在這裏，直到你溫習並答對。"
              : `尚有 ${stats.unreviewed} 題答錯而未溫習。`
          }
          disabled={stats.unreviewed === 0}
          onClick={() => onStart("unreviewed")}
        />
        <ModeButton
          title="隨機選 20 題未見過的題目"
          detail={
            stats.unseen === 0
              ? "所有題目都已見過。"
              : stats.unseen < 20
                ? `未見過的題目只剩 ${stats.unseen} 題，會全部抽出。限時 20 分鐘，交卷後才顯示答案。`
                : "模擬正式筆試：20 題、每題三個選擇、限時 20 分鐘。16 題或以上為合格。"
          }
          disabled={stats.unseen === 0}
          onClick={() => onStart("unseen20")}
        />
        <ModeButton
          title="回答全部圖像題"
          detail={`練習全部 ${stats.imageTotal} 題圖像題，包括限制標誌、警告標誌、臨時標誌、方向標誌、提示標誌、燈號、道路標記和圖表。`}
          onClick={() => onStart("images")}
        />
        <ModeButton
          title="回答全部文字題"
          detail={`練習全部 ${stats.textTotal} 題文字題，涵蓋駕駛規則、補充頁更新和道路使用規定。`}
          onClick={() => onStart("texts")}
        />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>結果檔</CardTitle>
          <CardDescription>本機執行時，每次作答都會寫入 data/quiz-results.json，並保存在這個瀏覽器。在網上開啟時，進度保存在這個瀏覽器。你也可以下載或匯入同一份檔案。</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2">
          <Button variant="outline" onClick={onDownload}>下載結果檔</Button>
          <Button variant="outline" onClick={onImport}>匯入結果檔</Button>
          <Button variant="outline" onClick={onHistory} disabled={results.sessions.length === 0}>
            查看練習紀錄
          </Button>
          <Button variant="destructive" onClick={onReset}>清除紀錄</Button>
        </CardContent>
      </Card>
    </>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-lg bg-muted/70 px-3 py-2">
      <div className="text-xs text-muted-foreground">{label}</div>
      <div className="text-lg font-semibold">{value}</div>
    </div>
  );
}

function ModeButton({
  title,
  detail,
  onClick,
  disabled,
}: {
  title: string;
  detail: string;
  onClick: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className="rounded-xl bg-white px-4 py-4 text-left ring-1 ring-emerald-950/10 transition hover:ring-emerald-800/30 disabled:cursor-not-allowed disabled:opacity-60"
    >
      <div className="font-medium text-emerald-950">{title}</div>
      <p className="mt-1 text-sm leading-6 text-muted-foreground">{detail}</p>
    </button>
  );
}

function QuizView({
  quiz,
  question,
  remaining,
  onChoose,
  onRetry,
  onNext,
  onSubmit,
  onJump,
  onLeave,
}: {
  quiz: ActiveQuiz;
  question: Question;
  remaining: number | null;
  onChoose: (index: number) => void;
  onRetry: () => void;
  onNext: () => void;
  onSubmit: () => void;
  onJump: (index: number) => void;
  onLeave: () => void;
}) {
  const exam = quiz.mode === "unseen20";
  const selectedOriginal = quiz.picked === null ? null : quiz.order[quiz.picked];
  const correct = selectedOriginal === question.answer;
  const answeredCount = quiz.answers.filter((answer) => answer.selected !== null).length;

  return (
    <Card>
      <CardHeader className="gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-2">
            <Badge variant="secondary">{MODE_LABEL[quiz.mode]}</Badge>
            <Badge variant="outline">{question.image ? "圖像題" : "文字題"}</Badge>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>
              第 {quiz.index + 1} / {quiz.questionIds.length} 題
            </span>
            {remaining !== null ? (
              <span className={remaining <= 60 ? "font-medium text-red-700" : ""}>剩餘 {formatTime(remaining)}</span>
            ) : null}
          </div>
        </div>
        <Progress value={((quiz.index + (quiz.revealed || quiz.picked !== null ? 1 : 0)) / quiz.questionIds.length) * 100} />
        <CardTitle className="text-lg leading-7">{question.prompt}</CardTitle>
        <CardDescription>{question.topic}</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        {question.image ? (
          // Sign images are small official-sheet extracts used as question figures.
          question.image.includes("chart-") || question.image.includes("info-002") ? (
            <div className="flex flex-col gap-2">
              <div className="overflow-x-auto rounded-md bg-white ring-1 ring-foreground/10">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={withBasePath(question.image)}
                  alt="題目附圖"
                  className="h-auto w-full min-w-[42rem] max-w-none p-2"
                />
                <p className="px-2 pb-2 text-xs text-muted-foreground sm:hidden">圖較闊，可左右滑動查看。</p>
              </div>
              {question.image === "/signs/chart-stopping-distance.png" ? (
                <p className="text-sm leading-6">
                  圖中乾爽路面的最短停車距離：每小時40公里為20米，每小時60公里為35米，每小時80公里為60米。如果路面濕滑，剎車距離要作兩倍計算。
                </p>
              ) : null}
            </div>
          ) : (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={withBasePath(question.image)}
                alt="題目附圖"
                className="max-h-72 w-auto max-w-full self-start rounded-md bg-white p-2 ring-1 ring-foreground/10"
              />
            </>
          )
        ) : null}

        <div className="flex flex-col gap-2">
          {quiz.order.map((originalIndex, displayIndex) => {
            const chosen = quiz.picked === displayIndex;
            const showCorrect = quiz.revealed && originalIndex === question.answer;
            const showWrong = quiz.revealed && chosen && originalIndex !== question.answer;
            return (
              <button
                key={`${question.id}-${originalIndex}-${quiz.retrying ? "r" : "a"}`}
                type="button"
                onClick={() => onChoose(displayIndex)}
                disabled={quiz.revealed}
                className={`rounded-lg px-3 py-3 text-left ring-1 transition ${
                  showCorrect
                    ? "bg-emerald-50 ring-emerald-700"
                    : showWrong
                      ? "bg-red-50 ring-red-700"
                      : chosen
                        ? "bg-emerald-50 ring-emerald-800"
                        : "bg-white ring-foreground/10 hover:ring-emerald-800/40"
                }`}
              >
                <span className="mr-2 font-medium">{String.fromCharCode(65 + displayIndex)}.</span>
                {question.options[originalIndex]}
              </button>
            );
          })}
        </div>

        {quiz.revealed ? (
          <div className={`rounded-lg px-3 py-3 text-sm leading-6 ${correct ? "bg-emerald-50 text-emerald-950" : "bg-amber-50 text-amber-950"}`}>
            <p className="font-medium">{correct ? "答對了。" : "答錯了。請先看正確答案，再重新作答以完成溫習。"}</p>
            {!correct ? (
              <p className="mt-1">
                正確答案：{String.fromCharCode(65 + quiz.order.indexOf(question.answer))}. {question.options[question.answer]}
              </p>
            ) : null}
            <p className="mt-1">{question.explanation}</p>
            <p className="mt-1 text-xs opacity-80">資料來源：{question.source}</p>
          </div>
        ) : null}

        {exam ? (
          <div className="flex flex-wrap gap-1">
            {quiz.answers.map((answer, index) => (
              <button
                key={answer.questionId}
                type="button"
                onClick={() => onJump(index)}
                className={`size-8 rounded-md text-xs ring-1 ${
                  index === quiz.index
                    ? "bg-emerald-900 text-white ring-emerald-900"
                    : answer.selected !== null
                      ? "bg-emerald-50 ring-emerald-800/30"
                      : "bg-white ring-foreground/10"
                }`}
              >
                {index + 1}
              </button>
            ))}
          </div>
        ) : null}

        <div className="flex flex-wrap gap-2">
          <Button variant="outline" onClick={onLeave}>返回</Button>
          {quiz.revealed && !correct ? <Button onClick={onRetry}>重新作答</Button> : null}
          {quiz.revealed && correct ? (
            <Button onClick={onNext}>{quiz.index + 1 >= quiz.questionIds.length ? "完成" : "下一題"}</Button>
          ) : null}
          {exam ? (
            <Button onClick={onSubmit} disabled={answeredCount === 0}>
              交卷（已答 {answeredCount}/{quiz.questionIds.length}）
            </Button>
          ) : null}
          {exam && quiz.index + 1 < quiz.questionIds.length ? (
            <Button variant="secondary" onClick={onNext}>下一題</Button>
          ) : null}
        </div>
      </CardContent>
    </Card>
  );
}

function SummaryView({
  session,
  onHome,
  onRevise,
}: {
  session: QuizSession;
  onHome: () => void;
  onRevise: () => void;
}) {
  const wrong = session.answers.filter((answer) => !answer.correct);
  const exam = session.mode === "unseen20";
  const passed = exam && session.total === 20 ? session.score >= PASS_MARK : null;
  return (
    <Card>
      <CardHeader>
        <CardTitle>這次結果</CardTitle>
        <CardDescription>
          {MODE_LABEL[session.mode]}
          {session.timedOut ? " · 時間已到，自動交卷" : ""}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <p className="text-3xl font-semibold">
          {session.score} / {session.total}
        </p>
        {passed !== null ? (
          <p className={passed ? "text-emerald-800" : "text-red-800"}>
            {passed ? "達到正式筆試的合格分數（16/20）。" : "未達正式筆試合格分數（16/20）。"}
          </p>
        ) : null}
        {wrong.length === 0 ? (
          <p className="text-sm text-muted-foreground">這次沒有錯題。</p>
        ) : (
          <div className="flex flex-col gap-3">
            <p className="text-sm">錯題可以立即溫習。答對後，該題會從未溫習名單移除。</p>
            {wrong.map((answer) => {
              const question = QUESTION_BY_ID.get(answer.questionId);
              if (!question) return null;
              return (
                <div key={answer.questionId} className="rounded-lg bg-muted/60 px-3 py-3 text-sm leading-6">
                  <p className="font-medium">{question.prompt}</p>
                  <p className="mt-1">正確答案：{question.options[question.answer]}</p>
                  <p className="text-muted-foreground">{question.explanation}</p>
                </div>
              );
            })}
          </div>
        )}
        <div className="flex flex-wrap gap-2">
          {wrong.length > 0 ? <Button onClick={onRevise}>溫習這次錯題</Button> : null}
          <Button variant="outline" onClick={onHome}>回到首頁</Button>
        </div>
      </CardContent>
    </Card>
  );
}

function HistoryView({ sessions, onHome }: { sessions: QuizSession[]; onHome: () => void }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>練習紀錄</CardTitle>
        <CardDescription>最近的練習會保存在本機結果檔。</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        {sessions.length === 0 ? <p className="text-sm text-muted-foreground">還沒有完成的練習。</p> : null}
        {[...sessions].reverse().map((session) => (
          <div key={session.id} className="flex items-center justify-between rounded-lg bg-muted/60 px-3 py-2 text-sm">
            <div>
              <div className="font-medium">{MODE_LABEL[session.mode]}</div>
              <div className="text-muted-foreground">{new Date(session.finishedAt).toLocaleString("zh-HK")}</div>
            </div>
            <div className="font-semibold">
              {session.score}/{session.total}
            </div>
          </div>
        ))}
        <Button variant="outline" onClick={onHome} className="self-start">回到首頁</Button>
      </CardContent>
    </Card>
  );
}

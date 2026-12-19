import { QUESTION_BY_ID, QUESTIONS } from "@/lib/questions";

export type QuizMode = "all" | "unreviewed" | "unseen20" | "revise" | "images" | "texts";

export type QuestionProgress = {
  seen: boolean;
  needsReview: boolean;
  correctCount: number;
  wrongCount: number;
  lastSelected: number | null;
  lastCorrect: boolean | null;
  lastAnsweredAt: string | null;
  reviewedAt: string | null;
};

export type SessionAnswer = {
  questionId: string;
  selected: number | null;
  correct: boolean;
};

export type QuizSession = {
  id: string;
  mode: QuizMode;
  startedAt: string;
  finishedAt: string;
  questionIds: string[];
  answers: SessionAnswer[];
  score: number;
  total: number;
  timedOut: boolean;
};

export type ResultsFile = {
  version: 1;
  updatedAt: string;
  progress: Record<string, QuestionProgress>;
  sessions: QuizSession[];
};

export function emptyProgress(): QuestionProgress {
  return {
    seen: false,
    needsReview: false,
    correctCount: 0,
    wrongCount: 0,
    lastSelected: null,
    lastCorrect: null,
    lastAnsweredAt: null,
    reviewedAt: null,
  };
}

export function emptyResults(): ResultsFile {
  return {
    version: 1,
    updatedAt: "",
    progress: {},
    sessions: [],
  };
}

export function progressOf(results: ResultsFile, questionId: string): QuestionProgress {
  return results.progress[questionId] ?? emptyProgress();
}

export function summarize(results: ResultsFile) {
  let seen = 0;
  let unseen = 0;
  let unreviewed = 0;
  let revised = 0;
  for (const question of QUESTIONS) {
    const item = progressOf(results, question.id);
    if (item.seen) seen += 1;
    else unseen += 1;
    if (item.needsReview) unreviewed += 1;
    if (item.reviewedAt) revised += 1;
  }
  const imageTotal = QUESTIONS.filter((question) => Boolean(question.image)).length;
  return {
    total: QUESTIONS.length,
    imageTotal,
    textTotal: QUESTIONS.length - imageTotal,
    seen,
    unseen,
    unreviewed,
    revised,
  };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function asCount(value: unknown): number | null {
  return typeof value === "number" && Number.isInteger(value) && value >= 0 ? value : null;
}

export function parseResults(value: unknown): ResultsFile | null {
  if (!isRecord(value) || value.version !== 1 || !isRecord(value.progress) || !Array.isArray(value.sessions)) {
    return null;
  }
  const progress: Record<string, QuestionProgress> = {};
  for (const [id, raw] of Object.entries(value.progress)) {
    if (!QUESTION_BY_ID.has(id) || !isRecord(raw)) return null;
    const correctCount = asCount(raw.correctCount);
    const wrongCount = asCount(raw.wrongCount);
    if (correctCount === null || wrongCount === null) return null;
    if (typeof raw.seen !== "boolean" || typeof raw.needsReview !== "boolean") return null;
    const lastSelected =
      raw.lastSelected === null
        ? null
        : typeof raw.lastSelected === "number" && [0, 1, 2].includes(raw.lastSelected)
          ? raw.lastSelected
          : undefined;
    if (lastSelected === undefined) return null;
    progress[id] = {
      seen: raw.seen,
      needsReview: raw.needsReview,
      correctCount,
      wrongCount,
      lastSelected,
      lastCorrect: raw.lastCorrect === null ? null : raw.lastCorrect === true ? true : raw.lastCorrect === false ? false : null,
      lastAnsweredAt: typeof raw.lastAnsweredAt === "string" ? raw.lastAnsweredAt : null,
      reviewedAt: typeof raw.reviewedAt === "string" ? raw.reviewedAt : null,
    };
    if (raw.lastCorrect !== null && raw.lastCorrect !== true && raw.lastCorrect !== false) return null;
  }

  const sessions: QuizSession[] = [];
  for (const raw of value.sessions.slice(-80)) {
    if (!isRecord(raw)) return null;
    if (typeof raw.id !== "string" || typeof raw.startedAt !== "string" || typeof raw.finishedAt !== "string") return null;
    if (
      raw.mode !== "all" &&
      raw.mode !== "unreviewed" &&
      raw.mode !== "unseen20" &&
      raw.mode !== "revise" &&
      raw.mode !== "images" &&
      raw.mode !== "texts"
    ) {
      return null;
    }
    if (!Array.isArray(raw.questionIds) || !Array.isArray(raw.answers)) return null;
    const score = asCount(raw.score);
    const total = asCount(raw.total);
    if (score === null || total === null) return null;
    const answers: SessionAnswer[] = [];
    for (const item of raw.answers) {
      if (!isRecord(item) || typeof item.questionId !== "string" || !QUESTION_BY_ID.has(item.questionId)) return null;
      const selected =
        item.selected === null
          ? null
          : typeof item.selected === "number" && [0, 1, 2].includes(item.selected)
            ? item.selected
            : undefined;
      if (selected === undefined || (item.correct !== true && item.correct !== false)) return null;
      answers.push({ questionId: item.questionId, selected, correct: item.correct });
    }
    sessions.push({
      id: raw.id,
      mode: raw.mode,
      startedAt: raw.startedAt,
      finishedAt: raw.finishedAt,
      questionIds: raw.questionIds.filter((id): id is string => typeof id === "string" && QUESTION_BY_ID.has(id)),
      answers,
      score,
      total,
      timedOut: raw.timedOut === true,
    });
  }

  return {
    version: 1,
    updatedAt: typeof value.updatedAt === "string" ? value.updatedAt : new Date().toISOString(),
    progress,
    sessions,
  };
}

export function applyAnswer(
  results: ResultsFile,
  questionId: string,
  selected: number,
  options?: { revise?: boolean },
): ResultsFile {
  const question = QUESTION_BY_ID.get(questionId);
  if (!question) return results;
  const correct = selected === question.answer;
  const previous = progressOf(results, questionId);
  const now = new Date().toISOString();
  const clearedReview = correct && (previous.needsReview || options?.revise === true);
  const next: QuestionProgress = {
    seen: true,
    needsReview: !correct,
    correctCount: previous.correctCount + (correct ? 1 : 0),
    wrongCount: previous.wrongCount + (correct ? 0 : 1),
    lastSelected: selected,
    lastCorrect: correct,
    lastAnsweredAt: now,
    reviewedAt: clearedReview ? now : previous.reviewedAt,
  };
  return {
    ...results,
    updatedAt: now,
    progress: { ...results.progress, [questionId]: next },
  };
}

export function markUnansweredWrong(results: ResultsFile, questionId: string): ResultsFile {
  if (!QUESTION_BY_ID.has(questionId)) return results;
  const previous = progressOf(results, questionId);
  const now = new Date().toISOString();
  return {
    ...results,
    updatedAt: now,
    progress: {
      ...results.progress,
      [questionId]: {
        ...previous,
        seen: true,
        needsReview: true,
        wrongCount: previous.wrongCount + 1,
        lastSelected: null,
        lastCorrect: false,
        lastAnsweredAt: now,
      },
    },
  };
}

export function markSeen(results: ResultsFile, questionIds: string[]): ResultsFile {
  const now = new Date().toISOString();
  const progress = { ...results.progress };
  for (const id of questionIds) {
    if (!QUESTION_BY_ID.has(id)) continue;
    const previous = progressOf(results, id);
    progress[id] = { ...previous, seen: true };
  }
  return { ...results, updatedAt: now, progress };
}

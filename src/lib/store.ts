import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import { emptyResults, parseResults, type ResultsFile } from "@/lib/results";

const DATA_DIR = path.join(process.cwd(), "data");
const RESULTS_PATH = path.join(DATA_DIR, "quiz-results.json");

export function resultsFileLabel() {
  return "data/quiz-results.json";
}

export async function readResultsFile(): Promise<ResultsFile> {
  try {
    const raw = await readFile(RESULTS_PATH, "utf8");
    const parsed = parseResults(JSON.parse(raw) as unknown);
    return parsed ?? emptyResults();
  } catch (error) {
    const code = (error as NodeJS.ErrnoException).code;
    if (code === "ENOENT") return emptyResults();
    throw error;
  }
}

export function canWriteResultsFile() {
  return (process.env.CURSOR_APP_ID?.trim() ?? "") === "";
}

export async function writeResultsFile(results: ResultsFile): Promise<void> {
  await mkdir(DATA_DIR, { recursive: true });
  const tempPath = `${RESULTS_PATH}.tmp`;
  await writeFile(tempPath, `${JSON.stringify(results, null, 2)}\n`, "utf8");
  await rename(tempPath, RESULTS_PATH);
}

import { emptyResults, parseResults, type ResultsFile } from "@/lib/results";
import { canWriteResultsFile, readResultsFile, resultsFileLabel, writeResultsFile } from "@/lib/store";

const BROWSER_LABEL = "這個瀏覽器";

function crossSiteWrite(request: Request) {
  const site = request.headers.get("sec-fetch-site");
  return site !== null && site !== "same-origin" && site !== "none";
}

export async function GET() {
  if (!canWriteResultsFile()) {
    return Response.json({ results: emptyResults(), file: BROWSER_LABEL });
  }
  try {
    const results = await readResultsFile();
    return Response.json({ results, file: resultsFileLabel() });
  } catch {
    return Response.json({ error: "未能讀取本機結果檔。" }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  if (crossSiteWrite(request)) {
    return Response.json({ error: "拒絕跨站寫入。" }, { status: 403 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "結果格式不正確。" }, { status: 400 });
  }

  const results = parseResults(
    typeof body === "object" && body !== null && "results" in body
      ? (body as { results: unknown }).results
      : body,
  );
  if (!results) {
    return Response.json({ error: "結果檔內容無法辨識。" }, { status: 400 });
  }

  const next: ResultsFile = { ...results, updatedAt: new Date().toISOString() };
  if (!canWriteResultsFile()) {
    return Response.json({ results: next, file: BROWSER_LABEL });
  }
  try {
    await writeResultsFile(next);
    return Response.json({ results: next, file: resultsFileLabel() });
  } catch {
    return Response.json({ error: "未能寫入本機結果檔。" }, { status: 500 });
  }
}

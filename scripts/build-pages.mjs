import { cpSync, existsSync, mkdirSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import path from "node:path";

const root = process.cwd();
const apiDir = path.join(root, "src", "app", "api");
const parkedApi = path.join(root, ".pages-api");

function parkApi() {
  if (!existsSync(apiDir)) return;
  rmSync(parkedApi, { recursive: true, force: true });
  renameSync(apiDir, parkedApi);
}

function restoreApi() {
  if (!existsSync(parkedApi)) return;
  rmSync(apiDir, { recursive: true, force: true });
  mkdirSync(path.dirname(apiDir), { recursive: true });
  renameSync(parkedApi, apiDir);
}

parkApi();
let status = 1;
try {
  const result = spawnSync("npx", ["next", "build"], {
    cwd: root,
    stdio: "inherit",
    env: {
      ...process.env,
      GITHUB_PAGES: "1",
      NEXT_PUBLIC_BASE_PATH: "/written-practice",
      NEXT_PUBLIC_STATIC_HOST: "1",
    },
  });
  status = result.status ?? 1;
  if (status === 0) {
    writeFileSync(path.join(root, "out", ".nojekyll"), "");
    if (existsSync(path.join(root, "public", "signs"))) {
      cpSync(path.join(root, "public", "signs"), path.join(root, "out", "signs"), { recursive: true });
    }
  }
} finally {
  restoreApi();
}

process.exit(status);

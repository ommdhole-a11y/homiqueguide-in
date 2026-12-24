// Production build that does not disturb the running site. On the server the new
// build goes to its own folder and replaces .next only when it is finished, so
// visitors keep the old version until the restart. On Windows it builds in place.
import { spawnSync } from "node:child_process";
import fs from "node:fs";

const swap = process.platform !== "win32";
const NEW = ".next-build", LIVE = ".next", OLD = ".next-old";
if (swap) fs.rmSync(NEW, { recursive: true, force: true });

const run = spawnSync("npx", ["next", "build"], {
  stdio: "inherit",
  shell: !swap,
  env: { ...process.env, ...(swap ? { NEXT_DIST: NEW } : {}) },
});
if (run.status !== 0) process.exit(run.status || 1);

if (swap) {
  fs.rmSync(OLD, { recursive: true, force: true });
  if (fs.existsSync(`${LIVE}/static`)) {
    // Pages people already have open still ask for the previous scripts and styles.
    fs.cpSync(`${LIVE}/static`, `${NEW}/static`, { recursive: true, force: false, preserveTimestamps: true });
    const week = Date.now() - 7 * 864e5;
    for (const f of fs.readdirSync(`${NEW}/static`, { recursive: true })) {
      const p = `${NEW}/static/${f}`, s = fs.statSync(p);
      if (s.isFile() && s.mtimeMs < week) fs.rmSync(p);
    }
    fs.renameSync(LIVE, OLD);
  }
  fs.renameSync(NEW, LIVE);
}

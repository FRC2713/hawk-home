#!/usr/bin/env node
import { cpSync, existsSync, readdirSync, readFileSync, rmSync, mkdirSync, statSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
const srcDir = join(root, "plugins", "frc2713-skills", "skills");
const dstDir = join(root, ".agents", "skills");
const checkOnly = process.argv.includes("--check");

function walk(dir, baseDir = dir) {
  if (!existsSync(dir)) return [];
  const results = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const st = statSync(full);
    if (st.isDirectory()) {
      results.push(...walk(full, baseDir));
    } else {
      results.push(relative(baseDir, full));
    }
  }
  return results.sort();
}

if (checkOnly) {
  const srcFiles = walk(srcDir);
  const dstFiles = walk(dstDir);
  const diffs = [];

  for (const rel of new Set([...srcFiles, ...dstFiles])) {
    const srcPath = join(srcDir, rel);
    const dstPath = join(dstDir, rel);
    if (!existsSync(srcPath)) {
      diffs.push(`extra in .agents/skills: ${rel}`);
    } else if (!existsSync(dstPath)) {
      diffs.push(`missing in .agents/skills: ${rel}`);
    } else if (!readFileSync(srcPath).equals(readFileSync(dstPath))) {
      diffs.push(`out of sync: ${rel}`);
    }
  }

  if (diffs.length > 0) {
    console.error("Skills are out of sync. Run: node scripts/sync-skills.mjs");
    for (const d of diffs) console.error(`  - ${d}`);
    process.exit(1);
  }

  console.log(`OK: .agents/skills matches plugins/frc2713-skills/skills (${srcFiles.length} files).`);
  process.exit(0);
}

rmSync(dstDir, { recursive: true, force: true });
mkdirSync(dstDir, { recursive: true });
cpSync(srcDir, dstDir, { recursive: true });
console.log(`Synced ${walk(srcDir).length} files to .agents/skills.`);

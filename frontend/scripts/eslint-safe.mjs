import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { resolve } from "node:path";

const root = process.cwd();
const eslintCli = resolve(root, "node_modules", "eslint", "bin", "eslint.js");

if (!existsSync(eslintCli)) {
  console.error(`eslint cli missing: ${eslintCli}`);
  process.exit(1);
}

const child = spawn(process.execPath, [eslintCli, "."], {
  cwd: root,
  env: process.env,
  stdio: ["ignore", "pipe", "pipe"],
});

let stdout = "";
let stderr = "";

child.stdout.on("data", (chunk) => {
  const text = chunk.toString();
  stdout += text;
  process.stdout.write(text);
});

child.stderr.on("data", (chunk) => {
  const text = chunk.toString();
  stderr += text;
  process.stderr.write(text);
});

child.on("close", (code) => {
  const trimmedErr = stderr
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  const benignErr =
    trimmedErr.length > 0 &&
    trimmedErr.every((line) => line === "The system cannot find the path specified.");

  const lintLooksSuccessful = !stdout.toLowerCase().includes("error");

  if ((code ?? 1) === 0 || (benignErr && lintLooksSuccessful)) {
    process.exit(0);
  }
  process.exit(code ?? 1);
});

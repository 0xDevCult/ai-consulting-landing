// Runs `astro build` and fails on a non-zero exit or on any warning in the output.
import { spawn } from "node:child_process";
import { writeFileSync } from "node:fs";

const child = spawn("npx", ["astro", "build"], { env: process.env });
let log = "";
for (const stream of [child.stdout, child.stderr]) {
  stream.on("data", (chunk) => {
    log += chunk;
    process.stdout.write(chunk);
  });
}

child.on("close", (code) => {
  writeFileSync("build.log", log);
  const warnings = log
    .split("\n")
    .map((line, index) => ({ line, number: index + 1 }))
    .filter(({ line }) => /\[WARN\]|\bwarning\b/i.test(line));
  if (code !== 0) {
    console.error(`build-strict: astro build exited with code ${code}. See build.log.`);
    process.exit(1);
  }
  if (warnings.length > 0) {
    console.error("build-strict: the build printed warnings. Fix them, do not ignore them:");
    for (const { line, number } of warnings) console.error(`  build.log:${number}: ${line}`);
    process.exit(1);
  }
  console.log("build-strict: OK (0 warnings)");
});

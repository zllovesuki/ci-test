import pc from "picocolors";
import { fetch } from "undici";

const divider = "=".repeat(72);

function section(title) {
  console.log(pc.bold(pc.cyan(`\n${title}`)));
  console.log(pc.dim(divider));
}

section("CI Runner Probe");
console.log(`Timestamp=${new Date().toISOString()}`);
console.log(`Node=${process.version}`);
console.log(`Platform=${process.platform}`);
console.log(`Arch=${process.arch}`);
console.log(`WorkingDirectory=${process.cwd()}`);

section("Environment Variables");
for (const [key, value] of Object.entries(process.env).sort(([a], [b]) => a.localeCompare(b))) {
  console.log(`${key}=${value}`);
}

section("Internet Reachability");
const response = await fetch("https://registry.npmjs.org/vitest/latest", {
  signal: AbortSignal.timeout(10_000)
});

if (!response.ok) {
  throw new Error(`Registry probe failed with status ${response.status}`);
}

const latest = await response.json();
console.log(
  pc.green(
    `Registry probe succeeded: ${latest.name}@${latest.version} is reachable from this runner.`
  )
);

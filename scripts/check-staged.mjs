import { execFileSync } from "node:child_process";
import { ESLint } from "eslint";
import * as prettier from "prettier";

const files = execFileSync("git", [
  "diff",
  "--cached",
  "--name-only",
  "--diff-filter=ACMR",
  "-z",
  "--",
])
  .toString("utf8")
  .split("\0")
  .filter(Boolean);

const eslint = new ESLint();
const lintResults = [];
const unformatted = [];

for (const file of files) {
  const info = await prettier.getFileInfo(file, {
    ignorePath: ".prettierignore",
    resolveConfig: true,
  });
  const lintable = /\.(?:[cm]?[jt]s|[jt]sx|astro)$/.test(file);
  const lintIgnored = !lintable || (await eslint.isPathIgnored(file));
  if (lintIgnored && (info.ignored || !info.inferredParser)) continue;

  const content = execFileSync("git", ["show", `:${file}`], {
    encoding: "utf8",
  });
  if (!lintIgnored) {
    lintResults.push(...(await eslint.lintText(content, { filePath: file })));
  }
  if (!info.ignored && info.inferredParser) {
    const options = await prettier.resolveConfig(file);
    if (!(await prettier.check(content, { ...options, filepath: file }))) {
      unformatted.push(file);
    }
  }
}

const formatter = await eslint.loadFormatter();
const output = formatter.format(lintResults);
if (output) process.stdout.write(output);
if (unformatted.length) {
  console.error("Archivos preparados con formato incorrecto:");
  for (const file of unformatted) console.error(`  ${file}`);
}
if (
  unformatted.length ||
  lintResults.some((result) => result.errorCount || result.fatalErrorCount)
) {
  process.exitCode = 1;
}

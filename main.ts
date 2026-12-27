import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

// Final entry text; preserve it exactly.
const sentence = "I'm out for New Year's Day and back on January 4 — this auto-reply is the only version of me working today, and unlike the 'new me' I ordered at midnight, it actually showed up.";

function validateEntry(text: string): void {
  if (text.trim().length === 0 || /[\r\n\u0085\u2028\u2029]/u.test(text)) {
    throw new Error("The entry must be a single non-empty line.");
  }
  if (Array.from(text).length > 280) {
    throw new Error("The entry must contain at most 280 characters.");
  }
}

async function main(): Promise<void> {
  validateEntry(sentence);
  const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  await mkdir(outputDirectory, { recursive: true });
  await writeFile(join(outputDirectory, "entry.txt"), `${sentence}\n`, "utf8");
}

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});

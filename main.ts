// One sentence that makes a stranger smile.
//
// A tiny program that hands a stranger a compliment smuggled in
// through their dog. The sentence is fixed, the program just
// assembles it, checks it against the gate, and writes it out.
// Deterministic: same bytes on every run, no network, no clock.

import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

// The whole entry lives here as two clauses that meet in the middle.
const SMILE_PARTS = {
  opener: "Your dog told me to tell you that you're doing great",
  closer: "and honestly, the dog has never lied to me.",
};

const GATE = { min: 1, max: 280 };

class SentenceSmith {
  private readonly parts: typeof SMILE_PARTS;

  constructor(parts: typeof SMILE_PARTS) {
    this.parts = parts;
  }

  build(): string {
    return `${this.parts.opener}, ${this.parts.closer}`;
  }

  check(sentence: string): void {
    if (sentence.length < GATE.min || sentence.length > GATE.max) {
      throw new Error(
        `sentence is ${sentence.length} chars, outside ${GATE.min}-${GATE.max}`,
      );
    }
    if (sentence.trim().length === 0) {
      throw new Error("sentence must not be only whitespace");
    }
    if (/https?:\/\//.test(sentence) || /0x[0-9a-fA-F]{4,}/.test(sentence)) {
      throw new Error("sentence must not contain a link or wallet address");
    }
    // Two spaces in a row would make the dog sound hesitant.
    if (/\s{2,}/.test(sentence)) {
      throw new Error("sentence must not contain consecutive spaces");
    }
    const terminators = (sentence.match(/[.!?]/g) ?? []).length;
    if (terminators !== 1 || !/[.!?]$/.test(sentence)) {
      throw new Error("entry must be exactly one sentence");
    }
  }
}

async function run(): Promise<void> {
  const smith = new SentenceSmith(SMILE_PARTS);
  const sentence = smith.build();
  smith.check(sentence);
  await mkdir("/output", { recursive: true });
  const target = join("/output", "entry.txt");
  await writeFile(target, sentence, "utf8");
  console.log(`wrote ${sentence.length} characters to ${target}`);
}

run().catch((err: unknown) => {
  console.error(err instanceof Error ? err.message : String(err));
  process.exit(1);
});

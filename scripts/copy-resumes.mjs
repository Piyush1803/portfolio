// Copies the PDFs named in src/content/profile.ts from ./resumes to
// ./public/resume. Runs before every build. On Vercel ./resumes is absent, so
// the committed copies in public/resume are used as they are.
import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const from = "resumes";
const to = join("public", "resume");

const profile = readFileSync(join("src", "content", "profile.ts"), "utf8");
const files = [...profile.matchAll(/file: "([^"]+\.pdf)"/g)].map((match) => match[1]);

mkdirSync(to, { recursive: true });

for (const file of files) {
  if (existsSync(join(from, file))) {
    copyFileSync(join(from, file), join(to, file));
    console.log(`resume: copied ${file}`);
  } else if (!existsSync(join(to, file))) {
    console.warn(`resume: ${file} is missing, so it stays out of the menu`);
  }
}

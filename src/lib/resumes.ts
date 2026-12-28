import "server-only";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { resumes } from "@/content/profile";

/** Only the resumes whose PDF is really there, so the menu never links to a 404. */
export const availableResumes = resumes
  .filter(({ file }) => existsSync(join(process.cwd(), "public", "resume", file)))
  .map(({ label, file }) => ({ label, href: `/resume/${file}` }));

export type ResumeLink = (typeof availableResumes)[number];

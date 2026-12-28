/**
 * Kept apart from profile.ts so browser code can use it without pulling in
 * the whole profile, hidden projects included.
 */

/** Stands in for a link you don't have yet. The site hides it. */
export const TODO = "TODO" as const;

export type Url = `https://${string}` | typeof TODO;

export const isReady = (url: Url | undefined): url is `https://${string}` =>
  url !== undefined && url !== TODO;

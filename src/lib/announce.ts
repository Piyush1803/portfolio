/** Sends a short message to the page's one polite live region. */
export const announce = (message: string) =>
  window.dispatchEvent(new CustomEvent("announce", { detail: message }));

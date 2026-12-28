/** One OCPP message and its reply, as shown in the log console. */
export type Message = {
  /** Position in the session. */
  order: number;
  step: string;
  request: object;
  response: object;
};

/** Replaced with the visitor's current time when the line is written. */
export const NOW = "$now";

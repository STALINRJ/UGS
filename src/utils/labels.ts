/** Presentation only; catalogue keys and event payloads retain their original casing. */
export const sentence = (value: string) =>
  value.charAt(0).toUpperCase() + value.slice(1).toLowerCase();

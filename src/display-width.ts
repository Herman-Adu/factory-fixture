import stringWidth from "string-width";

/** Returns how many terminal columns `text` takes up: wide characters count as two, combining marks as none. */
export function displayWidth(text: string): number {
  return stringWidth(text);
}

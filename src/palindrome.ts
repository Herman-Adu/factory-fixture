import { reverse } from "./greet.ts";

/** Whether `text` reads the same forwards and backwards, ignoring case. */
export function isPalindrome(text: string): boolean {
  const lower = text.toLowerCase();
  return lower === reverse(lower);
}

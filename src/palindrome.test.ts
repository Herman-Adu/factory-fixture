import assert from "node:assert/strict";
import { it } from "node:test";

import { isPalindrome } from "./palindrome.ts";

it("accepts a palindrome, ignoring case", () => {
  assert.equal(isPalindrome("Level"), true);
});

it("rejects text that is not a palindrome", () => {
  assert.equal(isPalindrome("Abc"), false);
});

it("accepts empty text as a palindrome", () => {
  assert.equal(isPalindrome(""), true);
});

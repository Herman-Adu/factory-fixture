import assert from "node:assert/strict";
import { it } from "node:test";

import { capitalize, count, exclaim, greet, lowercaseAll, repeat, reverse, shout, shoutAll, truncate, wrap } from "./greet.ts";

it("greets by name", () => {
  assert.equal(greet("Ada"), "Hello, Ada");
});

it("shouts", () => {
  assert.equal(shout("Ada"), "HELLO, ADA");
});

it("shouts every name", () => {
  assert.deepEqual(shoutAll(["Ada", "Bo"]), ["HELLO, ADA", "HELLO, BO"]);
});

it("repeats the text, joined by a single space", () => {
  assert.equal(repeat("hi", 3), "hi hi hi");
});

it("repeats zero times as an empty string", () => {
  assert.equal(repeat("hi", 0), "");
});

it("leaves text that fits unchanged", () => {
  assert.equal(truncate("hello", 10), "hello");
});

it("truncates longer text with an ellipsis", () => {
  assert.equal(truncate("hello world", 6), "hello…");
});

it("reverses the text", () => {
  assert.equal(reverse("abc"), "cba");
});

it("reverses empty text as an empty string", () => {
  assert.equal(reverse(""), "");
});

it("wraps text at spaces", () => {
  assert.equal(wrap("aa bb cc", 5), "aa bb\ncc");
});

it("keeps a word longer than the width whole on its own line", () => {
  assert.equal(wrap("abcdefgh ij", 4), "abcdefgh\nij");
  assert.equal(wrap("ij abcdefgh kl", 4), "ij\nabcdefgh\nkl");
});

it("collapses runs of spaces when wrapping", () => {
  assert.equal(wrap("a    b", 10), "a b");
  assert.equal(wrap("  a  b  ", 3), "a b");
});

it("wraps empty text as an empty string", () => {
  assert.equal(wrap("", 5), "");
});

it("counts the occurrences of a character", () => {
  assert.equal(count("banana", "a"), 3);
});

it("counts an absent character as zero", () => {
  assert.equal(count("banana", "z"), 0);
});

it("exclaims the text", () => {
  assert.equal(exclaim("hi"), "hi!");
});

it("exclaims empty text as an empty string", () => {
  assert.equal(exclaim(""), "");
});

it("capitalizes the first character", () => {
  assert.equal(capitalize("ada"), "Ada");
});

it("leaves the rest unchanged when capitalizing", () => {
  assert.equal(capitalize("aDA"), "ADA");
});

it("capitalizes empty text as an empty string", () => {
  assert.equal(capitalize(""), "");
});

it("lower-cases every name in order", () => {
  assert.deepEqual(lowercaseAll(["Ada", "BO"]), ["ada", "bo"]);
});

it("lower-cases an empty list as an empty list", () => {
  assert.deepEqual(lowercaseAll([]), []);
});

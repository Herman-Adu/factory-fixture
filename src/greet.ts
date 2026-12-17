export function greet(name: string): string {
  return `Hello, ${name}`;
}

export function shout(name: string): string {
  return greet(name).toUpperCase();
}

/** Shouts each name in order, using {@link shout}. */
export function shoutAll(names: string[]): string[] {
  return names.map(shout);
}

/** Repeats `text` `times` times, joined by a single space. */
export function repeat(text: string, times: number): string {
  return Array(times).fill(text).join(" ");
}

/** Returns `text` unchanged when it fits in `max` characters, otherwise cuts it to `max - 1` plus `…`. */
export function truncate(text: string, max: number): string {
  return text.length <= max ? text : `${text.slice(0, max - 1)}…`;
}

/** Returns the characters of `text` in reverse order. */
export function reverse(text: string): string {
  return [...text].reverse().join("");
}

/** Breaks `text` at spaces into lines of at most `width`, collapsing runs of spaces; a longer word keeps its own line. */
export function wrap(text: string, width: number): string {
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(" ").filter(Boolean)) {
    if (line && line.length + 1 + word.length > width) {
      lines.push(line);
      line = word;
    } else {
      line = line ? `${line} ${word}` : word;
    }
  }
  return [...lines, line].join("\n");
}

/** Counts how many times the single character `char` occurs in `text`. */
export function count(text: string, char: string): number {
  return text.split(char).length - 1;
}

/** Adds a single `!` to the end of `text`; empty text stays empty. */
export function exclaim(text: string): string {
  return text ? `${text}!` : "";
}

/** Upper-cases the first character of `text` and leaves the rest unchanged. */
export function capitalize(text: string): string {
  const [first = ""] = text;
  return first.toUpperCase() + text.slice(first.length);
}

/** Lower-cases each name, keeping the order. */
export function lowercaseAll(names: string[]): string[] {
  return names.map((name) => name.toLowerCase());
}

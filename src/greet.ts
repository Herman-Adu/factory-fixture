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

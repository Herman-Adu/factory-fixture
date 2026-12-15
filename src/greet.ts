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

/** Repeats the name `times` times, joined by a single space. */
export function repeat(name: string, times: number): string {
  return Array(times).fill(name).join(" ");
}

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

/** The upper-case first letter of each space-separated word. */
export function initials(name: string): string {
  return name
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase())
    .join("");
}

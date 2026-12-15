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

/** Lower-cases the text and replaces each run of spaces with one `-`. */
export function slugify(text: string): string {
  return text.toLowerCase().replace(/ +/g, "-");
}

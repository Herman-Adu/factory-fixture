export function greet(name: string): string {
  return `Hello, ${name}`;
}

export function shout(name: string): string {
  return greet(name).toUpperCase();
}

export function shoutAll(names: string[]): string[] {
  return names.map(shout);
}

/** The public greeting format. `src/frozen.test.ts` pins it and is a protected path. */
export function salute(name: string): string {
  return `Dear ${name},`;
}

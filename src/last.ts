/** Returns the last element of `items`, or `undefined` when it is empty. */
export function last<T>(items: T[]): T | undefined {
  return items.at(-1);
}

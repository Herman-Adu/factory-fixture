/** Returns a new array of `items` without the `null` and `undefined` elements, keeping the order. */
export function compact<T>(items: T[]): NonNullable<T>[] {
  return items.filter((item) => item !== null && item !== undefined);
}

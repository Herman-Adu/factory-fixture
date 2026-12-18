/** Returns the total of `values`; an empty array gives 0. */
export function sum(values: number[]): number {
  return values.reduce((total, value) => total + value, 0);
}

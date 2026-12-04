/**
 * Counts from the starting point to the ending point recursively.
 *
 * @param start The number to start at.
 * @param end The number to stop at.
 * @param interval An optional interval to count by, default 1.
 */
const countFromTo = (start: number, end: number, interval: number = 1): void => {
  if (start > end) return;
  console.log(start);
  countFromTo(start + interval, end, interval);
};

/** Invokes the program. */
const main = (): void => {
  countFromTo(1, 10);
};

void main();

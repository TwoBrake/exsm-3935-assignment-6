/**
 * Counts from the starting point to the ending point recursively.
 *
 * @param start The number to start at.
 * @param end The number to stop at.
 */
const countFromTo = (start: number, end: number, interval: number = 1): void => {
  for (let currentNumber = start; currentNumber <= end; currentNumber += interval) {
    console.log(currentNumber);
  }
};

/** Invokes the program. */
const main = (): void => {
  countFromTo(1, 10, 2);
};

void main();

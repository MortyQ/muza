const MIN_DELAY_MS = 400;
const MAX_DELAY_MS = 700;

/** Resolves after a random 400–700 ms: long enough for a loading state to be seen. */
export const mockDelay = (): Promise<void> => new Promise((resolve) => {
  setTimeout(resolve, MIN_DELAY_MS + Math.random() * (MAX_DELAY_MS - MIN_DELAY_MS));
});

// Closure for tracking attempts + timestamp

const createTracker = () => {
  let attempts = 0;
  let lastFetched = null;

  return () => {
    attempts += 1;
    lastFetched = new Date().toLocaleString();

    return {
      attempts,
      lastFetched,
    };
  };
};

export const trackFetch = createTracker();
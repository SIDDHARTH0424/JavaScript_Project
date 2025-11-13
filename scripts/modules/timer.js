// Practical 11: Timer utility demonstrating interval-based modules
export function startFocusTimer(durationSeconds, onTick, onComplete) {
  let remaining = durationSeconds;
  onTick(remaining);

  const intervalId = setInterval(() => {
    remaining -= 1;
    onTick(Math.max(remaining, 0));

    if (remaining <= 0) {
      clearInterval(intervalId);
      if (typeof onComplete === "function") {
        onComplete();
      }
    }
  }, 1000);

  return () => clearInterval(intervalId);
}


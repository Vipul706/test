import { useEffect, useState } from "react";

/**
 * Returns true for a short window each time `value` changes, so a container
 * can fade out and back in when filters change.
 */
export function useFadeOnChange(value, duration = 150) {
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    setIsFading(true);
    const timer = setTimeout(() => setIsFading(false), duration);
    return () => clearTimeout(timer);
  }, [value, duration]);

  return isFading;
}

export default useFadeOnChange;
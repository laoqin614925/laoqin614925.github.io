import { useEffect, useState } from "react";

type CountUpOptions = {
  target: number;
  suffix?: string;
  duration?: number;
  formatK?: boolean;
  enabled: boolean;
};

export function useCountUp({
  target,
  suffix = "",
  duration = 2000,
  formatK = false,
  enabled,
}: CountUpOptions) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!enabled) return;

    let start: number | null = null;
    let frame: number;

    const step = (timestamp: number) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = progress * (2 - progress);
      const current = Math.floor(eased * target);

      setValue(
        formatK && target >= 1000 ? Math.floor(current / 1000) : current
      );

      if (progress < 1) {
        frame = requestAnimationFrame(step);
      } else {
        setValue(formatK && target >= 1000 ? target / 1000 : target);
      }
    };

    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [target, duration, formatK, enabled]);

  const display =
    formatK && target >= 1000 ? `${value}k+` : `${value}${suffix}`;

  return display;
}

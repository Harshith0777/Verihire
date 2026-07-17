import { useState, useEffect, useCallback, useRef } from 'react';



export function useProctoring(maxTabSwitches: number = 3) {
  const [tabSwitches, setTabSwitches] = useState(0);
  const [isLocked, setIsLocked] = useState(false);
  const [pastingDetected, setPastingDetected] = useState(false);
  
  // For keystroke dynamics
  const lastKeyTime = useRef<number | null>(null);
  const intervals = useRef<number[]>([]);
  const [keystrokeVariance, setKeystrokeVariance] = useState(0);

  // Tab switching detection
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) {
        setTabSwitches((prev) => {
          const newCount = prev + 1;
          if (newCount > maxTabSwitches) {
            setIsLocked(true);
          }
          return newCount;
        });
      }
    };

    const handleBlur = () => {
      setTabSwitches((prev) => {
        const newCount = prev + 1;
        if (newCount > maxTabSwitches) {
          setIsLocked(true);
        }
        return newCount;
      });
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("blur", handleBlur);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("blur", handleBlur);
    };
  }, [maxTabSwitches]);

  // Keystroke handlers for inputs/textareas
  const handleKeyDown = useCallback(() => {
    const now = performance.now();
    if (lastKeyTime.current !== null) {
      const diff = now - lastKeyTime.current;
      intervals.current.push(diff);
      
      // Calculate variance (simple variance metric for MVP)
      if (intervals.current.length > 5) {
        const mean = intervals.current.reduce((a, b) => a + b, 0) / intervals.current.length;
        const variance = intervals.current.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / intervals.current.length;
        setKeystrokeVariance(variance);
      }
    }
    lastKeyTime.current = now;
  }, []);

  const handlePaste = useCallback((e: React.ClipboardEvent) => {
    e.preventDefault(); // Block pasting
    setPastingDetected(true);
  }, []);

  return {
    telemetry: {
      tabSwitches,
      isLocked,
      pastingDetected,
      keystrokeVariance
    },
    inputProps: {
      onKeyDown: handleKeyDown,
      onPaste: handlePaste,
    }
  };
}

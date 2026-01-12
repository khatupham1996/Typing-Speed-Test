import { useState, useEffect } from "react";

export function usePersonalBest(currentWpm, isTestComplete) {
  // Add isTestComplete parameter
  const [personalBest, setPersonalBest] = useState(0);

  // Load personal best from localStorage on mount
  useEffect(() => {
    const savedBest = localStorage.getItem("personalBest");
    if (savedBest) {
      setPersonalBest(parseInt(savedBest));
    }
  }, []);

  // Update personal best ONLY when test is complete
  useEffect(() => {
    if (isTestComplete && currentWpm > personalBest && currentWpm > 0) {
      setPersonalBest(currentWpm);
      localStorage.setItem("personalBest", currentWpm.toString());
    }
  }, [isTestComplete, currentWpm, personalBest]);

  return personalBest;
}

import { useState, useCallback } from "react";

// Límite hardcodeado de swipes por día
const DAILY_SWIPE_LIMIT = 50;

interface UseSwipeLimitReturn {
  remainingSwipes: number;
  canSwipe: boolean;
  consumeSwipe: () => boolean;
  resetSwipes: () => void;
}

const useSwipeLimit = (): UseSwipeLimitReturn => {
  const [remainingSwipes, setRemainingSwipes] = useState(DAILY_SWIPE_LIMIT);

  const canSwipe = remainingSwipes > 0;

  const consumeSwipe = useCallback((): boolean => {
    if (remainingSwipes <= 0) {
      return false;
    }
    
    setRemainingSwipes(prev => prev - 1);
    return true;
  }, [remainingSwipes]);

  const resetSwipes = useCallback(() => {
    setRemainingSwipes(DAILY_SWIPE_LIMIT);
  }, []);

  return {
    remainingSwipes,
    canSwipe,
    consumeSwipe,
    resetSwipes,
  };
};

export default useSwipeLimit;

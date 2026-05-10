import { useState, useRef, useCallback, useEffect } from 'react';

interface TypingStats {
  wpm: number;
  accuracy: number;
  errors: number;
  errorKeys: Record<string, number>;
}

interface UseTypingReturn {
  text: string;
  userInput: string;
  currentIndex: number;
  isActive: boolean;
  isFinished: boolean;
  timeElapsed: number;
  stats: TypingStats;
  startTyping: () => void;
  handleInput: (char: string) => void;
  handleBackspace: () => void;
  reset: () => void;
}

export function useTyping(targetText: string, forceCorrect: boolean = true): UseTypingReturn {
  const [userInput, setUserInput] = useState('');
  const [isActive, setIsActive] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [errors, setErrors] = useState(0);
  const [errorKeys, setErrorKeys] = useState<Record<string, number>>({});

  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef<number | null>(null);
  const prevTextRef = useRef<string>(targetText);

  const currentIndex = userInput.length;

  useEffect(() => {
    if (prevTextRef.current !== targetText) {
      setUserInput('');
      setIsActive(false);
      setIsFinished(false);
      setTimeElapsed(0);
      setErrors(0);
      setErrorKeys({});
      startTimeRef.current = null;
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
      prevTextRef.current = targetText;
    }
  }, [targetText]);

  useEffect(() => {
    if (isActive && !isFinished) {
      timerRef.current = setInterval(() => {
        setTimeElapsed(prev => prev + 1);
      }, 1000);
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    }
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [isActive, isFinished]);

  const startTyping = useCallback(() => {
    if (!isActive && !isFinished) {
      setIsActive(true);
      startTimeRef.current = Date.now();
    }
  }, [isActive, isFinished]);

  const handleInput = useCallback((char: string) => {
    if (!isActive && !isFinished) {
      startTyping();
    }
    if (isFinished) return;

    const expectedChar = targetText[currentIndex];
    const isCorrect = char === expectedChar;

    if (!isCorrect) {
      setErrors(prev => prev + 1);
      setErrorKeys(prev => ({
        ...prev,
        [expectedChar]: (prev[expectedChar] || 0) + 1
      }));
      if (forceCorrect) {
        return;
      }
    }

    const newInput = userInput + char;
    setUserInput(newInput);

    if (newInput.length >= targetText.length) {
      setIsFinished(true);
      setIsActive(false);
    }
  }, [targetText, userInput, currentIndex, isActive, isFinished, startTyping, forceCorrect]);

  const handleBackspace = useCallback(() => {
    if (userInput.length > 0) {
      setUserInput(prev => prev.slice(0, -1));
    }
  }, [userInput.length]);

  const reset = useCallback(() => {
    setUserInput('');
    setIsActive(false);
    setIsFinished(false);
    setTimeElapsed(0);
    setErrors(0);
    setErrorKeys({});
    startTimeRef.current = null;
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const minutes = timeElapsed / 60;
  const wordsTyped = userInput.length / 5;
  const wpm = minutes > 0 ? Math.round((wordsTyped - errors) / minutes) : 0;
  const totalTyped = userInput.length + errors;
  const accuracy = totalTyped > 0 ? Math.round((userInput.length / totalTyped) * 100) : 100;

  return {
    text: targetText,
    userInput,
    currentIndex,
    isActive,
    isFinished,
    timeElapsed,
    stats: {
      wpm: Math.max(0, wpm),
      accuracy,
      errors,
      errorKeys
    },
    startTyping,
    handleInput,
    handleBackspace,
    reset
  };
}

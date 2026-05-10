import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';

interface TypingAreaProps {
  code: string;
  onProgress: (progress: number) => void;
  onComplete: (stats: { wpm: number; accuracy: number; errors: number }) => void;
  isActive: boolean;
  onStart: () => void;
  forceCorrect: boolean;
}

export const TypingArea: React.FC<TypingAreaProps> = ({
  code,
  onProgress,
  onComplete,
  isActive,
  onStart,
  forceCorrect
}) => {
  const [input, setInput] = useState('');
  const [errors, setErrors] = useState(0);
  const [startTime, setStartTime] = useState<number | null>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isActive && !startTime) {
      setStartTime(Date.now());
    }
  }, [isActive, startTime]);

  useEffect(() => {
    const progress = Math.min(100, (input.length / code.length) * 100);
    onProgress(progress);

    if (input.length === code.length && input === code) {
      const endTime = Date.now();
      const duration = (endTime - (startTime || endTime)) / 60000;
      const words = code.length / 5;
      const wpm = Math.round(words / Math.max(duration, 0.01));
      const accuracy = Math.round(((code.length - errors) / code.length) * 100);
      onComplete({ wpm, accuracy, errors });
    }
  }, [input, code, errors, startTime, onProgress, onComplete]);

  const handleInput = useCallback((e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newValue = e.target.value;
    const currentIndex = input.length;

    if (!isActive) {
      onStart();
    }

    if (newValue.length > input.length) {
      const newChar = newValue[newValue.length - 1];
      const expectedChar = code[currentIndex];

      if (newChar !== expectedChar) {
        setErrors(prev => prev + 1);
        if (forceCorrect) {
          return;
        }
      }
    }

    setInput(newValue);
  }, [input, code, isActive, forceCorrect, onStart]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Backspace') return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;

    const currentIndex = input.length;
    const expectedChar = code[currentIndex];

    if (e.key !== expectedChar && forceCorrect) {
      e.preventDefault();
    }
  }, [input, code, forceCorrect]);

  const renderCode = () => {
    return code.split('').map((char, index) => {
      let status = 'pending';
      let displayChar = char;

      if (index < input.length) {
        status = input[index] === char ? 'correct' : 'incorrect';
        if (char === ' ' && status === 'incorrect') {
          displayChar = '·';
        }
      } else if (index === input.length) {
        status = 'current';
      }

      return (
        <motion.span
          key={index}
          className={`inline-block font-mono text-lg leading-relaxed ${
            status === 'correct'
              ? 'text-green-500'
              : status === 'incorrect'
              ? 'text-red-500 bg-red-500/10'
              : status === 'current'
              ? 'text-yellow-400 bg-yellow-400/20'
              : 'text-gray-500'
          }`}
          initial={status === 'current' ? { opacity: 0, y: -5 } : false}
          animate={status === 'current' ? { opacity: 1, y: 0 } : {}}
        >
          {displayChar === '\n' ? (
            <span className="inline-block w-full">↵</span>
          ) : displayChar}
        </motion.span>
      );
    });
  };

  return (
    <div
      ref={containerRef}
      className="relative bg-slate-800/50 rounded-xl p-6 min-h-[300px] cursor-text"
      onClick={() => inputRef.current?.focus()}
    >
      <div className="absolute top-4 right-4 flex gap-4 text-sm text-gray-400">
        <span>错误: {errors}</span>
        <span>进度: {Math.round((input.length / code.length) * 100)}%</span>
      </div>

      <div className="whitespace-pre-wrap break-all select-none pt-8">
        {renderCode()}
      </div>

      <textarea
        ref={inputRef}
        value={input}
        onChange={handleInput}
        onKeyDown={handleKeyDown}
        className="absolute inset-0 w-full h-full opacity-0 cursor-text resize-none"
        spellCheck={false}
        autoComplete="off"
        autoCapitalize="off"
        autoCorrect="off"
      />
    </div>
  );
};

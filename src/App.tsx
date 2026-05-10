import React, { useState, useCallback, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw, HelpCircle, Keyboard, Target, Clock, Zap, AlertCircle, CheckCircle, XCircle } from 'lucide-react';
import VirtualKeyboard from './components/VirtualKeyboard';
import { DraggableVirtualKeyboard } from './components/DraggableVirtualKeyboard';
import { StatsPanel } from './components/StatsPanel';
import { codeSnippets, CodeSnippet } from './data/codeSnippets';
import { useTyping } from './hooks/useTyping';

function App() {
  const [currentSnippetId, setCurrentSnippetId] = useState(0);
  const [showStats, setShowStats] = useState(false);
  const [forceCorrect, setForceCorrect] = useState(true);
  const [showHelp, setShowHelp] = useState(false);
  const [selectedDifficulty, setSelectedDifficulty] = useState<'all' | 'easy' | 'medium' | 'hard'>('all');
  const [showKeyboard, setShowKeyboard] = useState(true);
  const [statsDismissed, setStatsDismissed] = useState(false);
  
  const codeContainerRef = useRef<HTMLDivElement>(null);
  const currentCharRef = useRef<HTMLSpanElement>(null);
  const hiddenInputRef = useRef<HTMLInputElement>(null);
  const prevIndexRef = useRef<number>(0);
  const scrollAnimationRef = useRef<number | null>(null);

  const currentSnippet = codeSnippets.find(s => s.id === currentSnippetId) || codeSnippets[0];
  const { code } = currentSnippet;

  const {
    userInput,
    currentIndex,
    isActive,
    isFinished,
    timeElapsed,
    stats,
    startTyping,
    handleInput,
    handleBackspace,
    reset
  } = useTyping(code, forceCorrect);

  // Enhanced auto-scroll with continuous cursor tracking
  useEffect(() => {
    if (currentIndex === prevIndexRef.current) return;
    prevIndexRef.current = currentIndex;

    if (scrollAnimationRef.current) {
      cancelAnimationFrame(scrollAnimationRef.current);
    }

    const scrollToCursor = () => {
      if (!currentCharRef.current || !codeContainerRef.current) return;

      const container = codeContainerRef.current;
      const currentElement = currentCharRef.current;
      const containerRect = container.getBoundingClientRect();
      const elementRect = currentElement.getBoundingClientRect();

      const containerPadding = 60;
      const bottomBuffer = 120;

      const isAbove = elementRect.top < containerRect.top + containerPadding;
      const isBelow = elementRect.bottom > containerRect.bottom - bottomBuffer;

      if (isAbove || isBelow) {
        const targetScrollTop = currentElement.offsetTop - container.clientHeight / 3 + 40;
        container.scrollTo({
          top: Math.max(0, Math.min(targetScrollTop, container.scrollHeight - container.clientHeight)),
          behavior: 'smooth'
        });
      }
    };

    scrollAnimationRef.current = requestAnimationFrame(scrollToCursor);

    return () => {
      if (scrollAnimationRef.current) {
        cancelAnimationFrame(scrollAnimationRef.current);
      }
    };
  }, [currentIndex]);

  // Persistent focus management - ensure input always has focus during typing
  useEffect(() => {
    const handleFocusLoss = () => {
      if (hiddenInputRef.current && !isActive && !isFinished) {
        const timer = setTimeout(() => {
          hiddenInputRef.current?.focus({ preventScroll: true });
        }, 50);
        return () => clearTimeout(timer);
      }
    };

    const container = codeContainerRef.current;
    if (container) {
      container.addEventListener('blur', handleFocusLoss, true);
    }

    return () => {
      if (container) {
        container.removeEventListener('blur', handleFocusLoss, true);
      }
    };
  }, [isActive, isFinished]);

  // Initial focus on mount
  useEffect(() => {
    const timer = setTimeout(() => {
      hiddenInputRef.current?.focus({ preventScroll: true });
    }, 200);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      hiddenInputRef.current?.focus({ preventScroll: true });
    }, 150);
    return () => clearTimeout(timer);
  }, [currentSnippetId]);

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (!event.data || typeof event.data !== 'object') return;

      if (event.data.type === 'snippet-select') {
        const snippetId = event.data.snippetId;
        if (typeof snippetId === 'number') {
          handleSnippetSelect(snippetId);
        }
      }

      if (event.data.type === 'reset-typing') {
        handleReset();
      }

      if (event.data.type === 'focus-input') {
        hiddenInputRef.current?.focus({ preventScroll: true });
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [handleSnippetSelect, handleReset]);

  useEffect(() => {
    if (window.self !== window.top) {
      window.parent.postMessage({
        type: 'typing-state',
        snippetId: currentSnippetId,
        currentIndex,
        userInputLength: userInput.length,
        codeLength: code.length,
        isActive,
        isFinished,
        timeElapsed,
        stats: {
          wpm: stats.wpm,
          accuracy: stats.accuracy,
          errors: stats.errors,
        },
      }, '*');
    }
  }, [currentIndex, currentSnippetId, userInput.length, code.length, isActive, isFinished, timeElapsed, stats]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Backspace') {
      handleBackspace();
      e.preventDefault();
      return;
    }
    if (e.key === 'Enter') {
      e.preventDefault();
      handleInput('\n');
      return;
    }
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key.length === 1) {
      handleInput(e.key);
    }
  }, [handleInput, handleBackspace]);

  const handleReset = useCallback(() => {
    reset();
    setShowStats(false);
    setStatsDismissed(false);
    prevIndexRef.current = 0;
    if (codeContainerRef.current) {
      codeContainerRef.current.scrollTop = 0;
    }
    setTimeout(() => {
      hiddenInputRef.current?.focus({ preventScroll: true });
    }, 100);
  }, [reset]);

  const handleNext = () => {
    const nextId = (currentSnippetId + 1) % codeSnippets.length;
    setCurrentSnippetId(nextId);
    reset();
    setShowStats(false);
    setStatsDismissed(false);
    if (codeContainerRef.current) {
      codeContainerRef.current.scrollTop = 0;
    }
    setTimeout(() => {
      hiddenInputRef.current?.focus({ preventScroll: true });
    }, 100);
  };

  const handleSnippetSelect = useCallback((id: number) => {
    setCurrentSnippetId(id);
    reset();
    setShowStats(false);
    setStatsDismissed(false);
    if (codeContainerRef.current) {
      codeContainerRef.current.scrollTop = 0;
    }
    setTimeout(() => {
      hiddenInputRef.current?.focus({ preventScroll: true });
    }, 100);
  }, [reset]);

  useEffect(() => {
    if (isFinished && !showStats && !statsDismissed) {
      setShowStats(true);
    }
  }, [isFinished, showStats, statsDismissed]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const filteredSnippets = selectedDifficulty === 'all' 
    ? codeSnippets 
    : codeSnippets.filter(s => s.difficulty === selectedDifficulty);

  const renderCode = () => {
    return code.split('').map((char, index) => {
      let status = 'pending';

      if (index < userInput.length) {
        status = userInput[index] === char ? 'correct' : 'incorrect';
      } else if (index === currentIndex) {
        status = 'current';
      }

      const isCurrent = index === currentIndex;
      const baseClass = `font-mono text-lg leading-relaxed ${
        status === 'correct'
          ? 'text-emerald-600'
          : status === 'incorrect'
          ? 'text-rose-500 bg-rose-100'
          : status === 'current'
          ? 'text-blue-600 bg-blue-100 animate-pulse'
          : 'text-slate-400'
      }`;

      if (char === '\n') {
        return (
          <span key={index} className="inline">
            <span
              ref={isCurrent ? currentCharRef : null}
              className={`inline ${baseClass}`}
            >
              ↵
            </span>
            {'\n'}
          </span>
        );
      }

      let displayChar = char;
      if (char === ' ' && status === 'incorrect') {
        displayChar = '·';
      }

      if (isCurrent) {
        return (
          <span
            key={index}
            ref={currentCharRef}
            className={`inline relative ${baseClass}`}
          >
            <span className="absolute -left-0.5 top-0 bottom-0 w-0.5 bg-blue-500 animate-pulse rounded-full" />
            {displayChar}
          </span>
        );
      }

      return (
        <span
          key={index}
          className={`inline ${baseClass}`}
        >
          {displayChar}
        </span>
      );
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 text-slate-800">
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-50 rounded-lg">
              <Keyboard className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900">打字练习</h1>
              <p className="text-xs text-slate-500">Practice typing C++ code</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setShowHelp(true)}
              className="flex items-center gap-2 px-3 py-1.5 text-sm text-slate-600 hover:text-blue-600 transition-colors"
            >
              <HelpCircle className="w-4 h-4" />
              帮助
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-3 space-y-4">
            <div className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm">
              <h3 className="text-sm font-bold text-slate-700 mb-3 flex items-center gap-2">
                <Target className="w-4 h-4 text-blue-500" />
                选择题目
              </h3>
              
              <div className="flex gap-2 mb-3">
                {(['all', 'easy', 'medium', 'hard'] as const).map(diff => (
                  <button
                    key={diff}
                    onClick={() => setSelectedDifficulty(diff)}
                    className={`px-2 py-1 text-xs rounded-md transition-colors ${
                      selectedDifficulty === diff
                        ? 'bg-blue-100 text-blue-700 font-medium'
                        : 'bg-gray-100 text-slate-600 hover:bg-gray-200'
                    }`}
                  >
                    {diff === 'all' ? '全部' : diff === 'easy' ? '简单' : diff === 'medium' ? '中等' : '困难'}
                  </button>
                ))}
              </div>

              <div className="space-y-1 max-h-[400px] overflow-y-auto scrollbar-thin">
                {filteredSnippets.map((snippet) => (
                  <button
                    key={snippet.id}
                    onClick={() => handleSnippetSelect(snippet.id)}
                    className={`w-full text-left px-3 py-2 rounded-lg transition-all text-sm ${
                      currentSnippetId === snippet.id
                        ? 'bg-blue-50 text-blue-700 border border-blue-200 shadow-sm'
                        : 'hover:bg-gray-50 text-slate-600 border border-transparent'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium truncate">{snippet.title}</span>
                      <span className={`text-[10px] px-1.5 py-0.5 rounded ${
                        snippet.difficulty === 'easy' ? 'bg-emerald-100 text-emerald-700' :
                        snippet.difficulty === 'medium' ? 'bg-amber-100 text-amber-700' :
                        'bg-rose-100 text-rose-700'
                      }`}>
                        {snippet.difficulty === 'easy' ? '易' : snippet.difficulty === 'medium' ? '中' : '难'}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-9 space-y-4">
            <div className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2">
                    <Clock className="w-5 h-5 text-slate-400" />
                    <span className="text-2xl font-mono font-bold text-slate-700">
                      {formatTime(timeElapsed)}
                    </span>
                  </div>
                  <div className="h-8 w-px bg-gray-200"></div>
                  <div>
                    <h2 className="text-lg font-bold text-slate-900">{currentSnippet.title}</h2>
                    <p className="text-xs text-slate-500">进度: {Math.round((currentIndex / code.length) * 100)}%</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2 px-3 py-2 bg-emerald-50 rounded-lg">
                    <Zap className="w-4 h-4 text-emerald-600" />
                    <div>
                      <div className="text-xs text-emerald-600">WPM</div>
                      <div className="text-lg font-bold text-emerald-700">{stats.wpm}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 px-3 py-2 bg-blue-50 rounded-lg">
                    <Target className="w-4 h-4 text-blue-600" />
                    <div>
                      <div className="text-xs text-blue-600">准确度</div>
                      <div className="text-lg font-bold text-blue-700">{stats.accuracy}%</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 px-3 py-2 bg-rose-50 rounded-lg">
                    <AlertCircle className="w-4 h-4 text-rose-600" />
                    <div>
                      <div className="text-xs text-rose-600">错误数</div>
                      <div className="text-lg font-bold text-rose-700">{stats.errors}</div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <label className="flex items-center gap-2 text-sm text-slate-600 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={forceCorrect}
                      onChange={(e) => setForceCorrect(e.target.checked)}
                      className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    强制纠错
                  </label>
                  <div className="h-6 w-px bg-gray-200"></div>
                  <button
                    onClick={handleReset}
                    className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-slate-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                  >
                    <RotateCcw className="w-4 h-4" />
                    重置
                  </button>
                </div>
              </div>
            </div>

            <div className="relative">
              <div
                ref={codeContainerRef}
                className="relative bg-white rounded-xl p-6 h-[400px] overflow-auto cursor-text border border-gray-200 shadow-sm scroll-smooth"
                onClick={() => hiddenInputRef.current?.focus({ preventScroll: true })}
              >
                <div className="whitespace-pre break-all select-none font-mono text-base leading-relaxed pb-20">
                  {renderCode()}
                </div>

                <input
                  ref={hiddenInputRef}
                  type="text"
                  value={userInput}
                  onChange={() => {}}
                  onKeyDown={handleKeyDown}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-text"
                  autoComplete="off"
                  autoCapitalize="off"
                  autoCorrect="off"
                  spellCheck={false}
                />
              </div>
            </div>

            <AnimatePresence>
              {showKeyboard && (
                <DraggableVirtualKeyboard
                  onClose={() => setShowKeyboard(false)}
                >
                  <VirtualKeyboard targetKey={code[currentIndex]} />
                </DraggableVirtualKeyboard>
              )}
            </AnimatePresence>

            {!showKeyboard && (
              <motion.button
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                onClick={() => setShowKeyboard(true)}
                className="fixed bottom-6 right-6 p-3 bg-white rounded-xl border border-gray-200 shadow-lg hover:bg-gray-50 hover:shadow-xl transition-all z-[9998]"
              >
                <Keyboard className="w-6 h-6 text-slate-600" />
              </motion.button>
            )}
          </div>
        </div>
      </main>

      <StatsPanel
        isOpen={showStats}
        onClose={() => {
          setShowStats(false);
          setStatsDismissed(true);
        }}
        wpm={stats.wpm}
        accuracy={stats.accuracy}
        timeElapsed={timeElapsed}
        errorKeys={stats.errorKeys}
        totalChars={code.length}
        correctChars={currentIndex - stats.errors}
      />

      <AnimatePresence>
        {showHelp && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            onClick={() => setShowHelp(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl p-6 max-w-lg w-full shadow-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                  <HelpCircle className="w-5 h-5 text-blue-500" />
                  使用说明
                </h2>
                <button
                  onClick={() => setShowHelp(false)}
                  className="text-slate-400 hover:text-slate-600 transition-colors text-xl"
                >
                  ×
                </button>
              </div>

              <div className="space-y-4 text-slate-600 text-sm">
                <div className="p-3 bg-blue-50 rounded-lg">
                  <h4 className="font-bold text-blue-900 mb-2">如何使用？</h4>
                  <ul className="list-disc list-inside space-y-1 text-blue-800">
                    <li>查看程序并开始输入相同的代码</li>
                    <li>屏幕上的键盘显示您的手指应该放置的位置</li>
                    <li>完成此程序后，您可以看到 WPM、准确度和错误最多的键</li>
                  </ul>
                </div>

                <div className="p-3 bg-amber-50 rounded-lg">
                  <h4 className="font-bold text-amber-900 mb-2">什么是强制纠错？</h4>
                  <p className="text-amber-800">
                    如果您输入了错误的当前字符，强制纠错不会让您继续。只有改正错误才能继续。
                  </p>
                </div>

                <div className="p-3 bg-gray-50 rounded-lg">
                  <h4 className="font-bold text-slate-900 mb-2">WPM 计算公式</h4>
                  <p className="text-slate-600 font-mono bg-white rounded p-2 border border-gray-200">
                    WPM = (正确字符数 / 5) / (用时分钟) - 错误数
                  </p>
                  <p className="text-slate-500 mt-1 text-xs">每分钟一个未纠正的错误会使您的 WPM 降低 1</p>
                </div>
              </div>

              <button
                onClick={() => setShowHelp(false)}
                className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-xl transition-colors"
              >
                开始练习
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;

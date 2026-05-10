import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Clock, Target, Zap, AlertCircle } from 'lucide-react';

interface StatsPanelProps {
  isOpen: boolean;
  onClose: () => void;
  wpm: number;
  accuracy: number;
  timeElapsed: number;
  errorKeys: Record<string, number>;
  totalChars: number;
  correctChars: number;
}

export const StatsPanel: React.FC<StatsPanelProps> = ({
  isOpen,
  onClose,
  wpm,
  accuracy,
  timeElapsed,
  errorKeys,
  totalChars,
  correctChars
}) => {
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const topErrorKeys = Object.entries(errorKeys)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-2"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-white rounded-xl p-3 max-w-sm w-full shadow-2xl border border-gray-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-1.5">
                <Target className="w-3.5 h-3.5 text-emerald-500" />
                练习总结
              </h2>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onClose();
                }}
                className="text-slate-400 hover:text-slate-600 transition-colors"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2 mb-3">
              <div className="bg-gray-50 rounded-lg p-2 text-center border border-gray-100">
                <div className="flex items-center justify-center gap-1 text-slate-500 mb-0.5">
                  <Zap className="w-3 h-3" />
                  <span className="text-xs">WPM</span>
                </div>
                <div className="text-xl font-bold text-emerald-600">{wpm}</div>
                <div className="text-[10px] text-slate-400 mt-0.5">每分钟字数</div>
              </div>

              <div className="bg-gray-50 rounded-lg p-2 text-center border border-gray-100">
                <div className="flex items-center justify-center gap-1 text-slate-500 mb-0.5">
                  <Target className="w-3 h-3" />
                  <span className="text-xs">准确度</span>
                </div>
                <div className="text-xl font-bold text-blue-600">{accuracy}%</div>
                <div className="text-[10px] text-slate-400 mt-0.5">
                  {correctChars}/{totalChars} 字符
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-2 text-center border border-gray-100">
                <div className="flex items-center justify-center gap-1 text-slate-500 mb-0.5">
                  <Clock className="w-3 h-3" />
                  <span className="text-xs">用时</span>
                </div>
                <div className="text-lg font-bold text-amber-600">{formatTime(timeElapsed)}</div>
              </div>

              <div className="bg-gray-50 rounded-lg p-2 text-center border border-gray-100">
                <div className="flex items-center justify-center gap-1 text-slate-500 mb-0.5">
                  <AlertCircle className="w-3 h-3" />
                  <span className="text-xs">错误</span>
                </div>
                <div className="text-lg font-bold text-rose-600">
                  {totalChars - correctChars}
                </div>
              </div>
            </div>

            {topErrorKeys.length > 0 && (
              <div className="mb-3">
                <h3 className="text-xs font-medium text-slate-700 mb-1.5">错误最多的键</h3>
                <div className="flex gap-1.5">
                  {topErrorKeys.map(([key, count]) => (
                    <div
                      key={key}
                      className="bg-rose-50 border border-rose-200 rounded-md px-2 py-1 text-center"
                    >
                      <div className="text-sm font-bold text-rose-600 font-mono">{key}</div>
                      <div className="text-[10px] text-rose-500">{count}次</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="bg-gray-50 rounded-md p-2 text-xs text-slate-600 border border-gray-100">
              <p className="mb-1">
                <strong className="text-slate-900">WPM 计算公式：</strong>
              </p>
              <p className="font-mono text-[10px] bg-white rounded p-1 mb-1.5 border border-gray-200">
                WPM = (正确字符数 / 5) / (用时分钟) - 错误数
              </p>
              <p className="text-[10px]">
                每分钟一个未纠正的错误，会使您的 WPM 降低 1
              </p>
            </div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                onClose();
              }}
              className="w-full mt-3 bg-emerald-500 hover:bg-emerald-600 text-white font-medium py-2 rounded-lg transition-colors text-sm"
            >
              继续练习
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

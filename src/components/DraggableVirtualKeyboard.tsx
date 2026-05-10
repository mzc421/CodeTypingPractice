import React, { useState, useCallback, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { GripVertical, X, Minus, Plus } from 'lucide-react';

interface ScreenPosition {
  left: number;
  top: number;
}

interface KeyboardSettings {
  scale: number;
  scaleIndex: number;
  left: number;
  top: number;
}

interface DraggableVirtualKeyboardProps {
  children: React.ReactNode;
  onClose?: () => void;
}

const STORAGE_KEY = 'virtualKeyboardSettings';
const SCALE_LEVELS = [0.8, 0.9, 1.0];
const DEFAULT_SCALE_INDEX = 2;

export const DraggableVirtualKeyboard: React.FC<DraggableVirtualKeyboardProps> = ({
  children,
  onClose,
}) => {
  const [screenPosition, setScreenPosition] = useState<ScreenPosition>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed: KeyboardSettings = JSON.parse(saved);
        if (parsed && typeof parsed.left === 'number' && typeof parsed.top === 'number') {
          return { left: parsed.left, top: parsed.top };
        }
      }
    } catch {}
    return { left: 0, top: 0 };
  });

  const [scaleIndex, setScaleIndex] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed: KeyboardSettings = JSON.parse(saved);
        if (typeof parsed.scaleIndex === 'number' && parsed.scaleIndex >= 0 && parsed.scaleIndex < SCALE_LEVELS.length) {
          return parsed.scaleIndex;
        }
      }
    } catch {}
    return DEFAULT_SCALE_INDEX;
  });

  const scale = SCALE_LEVELS[scaleIndex];

  const keyboardRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const dragOffset = useRef<ScreenPosition>({ left: 0, top: 0 });

  const clampPosition = useCallback((pos: ScreenPosition): ScreenPosition => {
    const vw = document.documentElement.clientWidth;
    const vh = document.documentElement.clientHeight;

    const baseWidth = innerRef.current?.offsetWidth || 800;
    const baseHeight = innerRef.current?.offsetHeight || 200;

    const visualWidth = baseWidth * scale;
    const visualHeight = baseHeight * scale;

    const maxLeft = Math.max(0, vw - visualWidth);
    const maxTop = Math.max(0, vh - visualHeight);

    return {
      left: Math.max(0, Math.min(maxLeft, pos.left)),
      top: Math.max(0, Math.min(maxTop, pos.top)),
    };
  }, [scale]);

  useEffect(() => {
    const clamped = clampPosition(screenPosition);
    if (clamped.left !== screenPosition.left || clamped.top !== screenPosition.top) {
      setScreenPosition(clamped);
    }
  }, [scale]);

  useEffect(() => {
    if (isDragging) {
      const handleMouseMove = (e: MouseEvent) => {
        e.preventDefault();

        const newLeft = e.clientX - dragOffset.current.left;
        const newTop = e.clientY - dragOffset.current.top;

        const clamped = clampPosition({ left: newLeft, top: newTop });
        setScreenPosition(clamped);
      };

      const handleTouchMove = (e: TouchEvent) => {
        e.preventDefault();

        const clientX = e.touches[0].clientX;
        const clientY = e.touches[0].clientY;

        const newLeft = clientX - dragOffset.current.left;
        const newTop = clientY - dragOffset.current.top;

        const clamped = clampPosition({ left: newLeft, top: newTop });
        setScreenPosition(clamped);
      };

      const handleEnd = () => {
        setIsDragging(false);
        try {
          const currentPos = screenPosition;
          const currentScaleIndex = scaleIndex;
          const currentScale = SCALE_LEVELS[scaleIndex];
          const settings: KeyboardSettings = {
            scale: currentScale,
            scaleIndex: currentScaleIndex,
            left: currentPos.left,
            top: currentPos.top,
          };
          localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
        } catch {}
      };

      document.addEventListener('mousemove', handleMouseMove, { passive: false });
      document.addEventListener('touchmove', handleTouchMove, { passive: false });
      document.addEventListener('mouseup', handleEnd);
      document.addEventListener('touchend', handleEnd);

      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('touchmove', handleTouchMove);
        document.removeEventListener('mouseup', handleEnd);
        document.removeEventListener('touchend', handleEnd);
      };
    }
  }, [isDragging, screenPosition, scaleIndex, clampPosition]);

  const handleDragStart = useCallback((e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault();
    e.stopPropagation();

    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;

    dragOffset.current = {
      left: clientX - screenPosition.left,
      top: clientY - screenPosition.top,
    };

    setIsDragging(true);
  }, [screenPosition]);

  const applyZoom = useCallback((newScaleIndex: number) => {
    if (newScaleIndex < 0 || newScaleIndex >= SCALE_LEVELS.length) return;

    setScaleIndex(newScaleIndex);

    setTimeout(() => {
      const clamped = clampPosition(screenPosition);
      setScreenPosition(clamped);
    }, 250);

    try {
      const settings: KeyboardSettings = {
        scale: SCALE_LEVELS[newScaleIndex],
        scaleIndex: newScaleIndex,
        left: screenPosition.left,
        top: screenPosition.top,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {}
  }, [screenPosition, clampPosition]);

  const zoomIn = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    if (scaleIndex < SCALE_LEVELS.length - 1) {
      applyZoom(scaleIndex + 1);
    }
  }, [scaleIndex, applyZoom]);

  const zoomOut = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    if (scaleIndex > 0) {
      applyZoom(scaleIndex - 1);
    }
  }, [scaleIndex, applyZoom]);

  const resetPosition = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    const baseWidth = innerRef.current?.offsetWidth || 800;
    const baseHeight = innerRef.current?.offsetHeight || 200;
    const visualWidth = baseWidth * scale;
    const visualHeight = baseHeight * scale;
    const defaultPos = {
      left: document.documentElement.clientWidth - visualWidth,
      top: document.documentElement.clientHeight - visualHeight,
    };
    setScreenPosition(defaultPos);
    try {
      const settings: KeyboardSettings = {
        scale: SCALE_LEVELS[scaleIndex],
        scaleIndex: scaleIndex,
        left: defaultPos.left,
        top: defaultPos.top,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {}
  }, [scale, scaleIndex]);

  const handleClose = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    onClose?.();
  }, [onClose]);

  return (
    <div
      ref={keyboardRef}
      className="fixed z-[9999]"
      style={{
        left: `${screenPosition.left}px`,
        top: `${screenPosition.top}px`,
        touchAction: 'none',
        userSelect: 'none',
      }}
    >
      <motion.div
        ref={innerRef}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale }}
        exit={{ opacity: 0, scale: 0.9 }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
        style={{
          transformOrigin: 'top left',
        }}
      >
        <div className={`bg-white/98 backdrop-blur-md rounded-xl border border-gray-300 shadow-2xl overflow-hidden transition-all duration-200 ${
          isDragging ? 'shadow-[0_20px_60px_-15px_rgba(0,0,0,0.3)] ring-2 ring-blue-400/60' : 'shadow-xl'
        }`}>
          <div
            className="flex items-center justify-between px-3 py-2 bg-gradient-to-r from-gray-50 to-gray-100 border-b border-gray-200 cursor-grab active:cursor-grabbing select-none"
            onMouseDown={handleDragStart}
            onTouchStart={handleDragStart}
          >
            <div className="flex items-center gap-2">
              <GripVertical className="w-4 h-4 text-gray-500" />
              <span className="text-xs font-semibold text-slate-700">虚拟键盘</span>
              <span className="text-[10px] px-1.5 py-0.5 bg-blue-100 text-blue-700 rounded-full">可拖拽</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="text-[10px] px-1 text-gray-500 w-8 text-center">
                {Math.round(scale * 100)}%
              </span>
              <button
                onClick={zoomOut}
                className="p-1 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors"
                title="缩小"
                disabled={scaleIndex === 0}
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={zoomIn}
                className="p-1 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors"
                title="放大"
                disabled={scaleIndex === SCALE_LEVELS.length - 1}
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={resetPosition}
                className="p-1 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors"
                title="重置位置"
              >
                <GripVertical className="w-3.5 h-3.5" />
              </button>
              {onClose && (
                <button
                  onClick={handleClose}
                  className="p-1 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded transition-colors"
                  title="关闭键盘"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
          {children}
        </div>
      </motion.div>
    </div>
  );
};

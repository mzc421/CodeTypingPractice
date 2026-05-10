import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useKeyboardMapping } from '../hooks/useKeyboardMapping';

interface VirtualKeyboardProps {
  targetKey?: string;
}

const VirtualKeyboard: React.FC<VirtualKeyboardProps> = ({ targetKey }) => {
  const {
    getPressedState,
    getActiveModifiers,
    modifierState,
    capsLockActive,
    mappingLatency,
  } = useKeyboardMapping();

  const normalizeKeyCode = useCallback((keyValue: string): string => {
    const map: Record<string, string> = {
      '`': 'backquote',
      '1': '1', '2': '2', '3': '3', '4': '4', '5': '5',
      '6': '6', '7': '7', '8': '8', '9': '9', '0': '0',
      '-': 'minus',
      '=': 'equal',
      'backspace': 'backspace',
      'tab': 'tab',
      'q': 'q', 'w': 'w', 'e': 'e', 'r': 'r', 't': 't',
      'y': 'y', 'u': 'u', 'i': 'i', 'o': 'o', 'p': 'p',
      '[': 'bracketleft',
      ']': 'bracketright',
      '\\': 'backslash',
      'capslock': 'capslock',
      'a': 'a', 's': 's', 'd': 'd', 'f': 'f', 'g': 'g',
      'h': 'h', 'j': 'j', 'k': 'k', 'l': 'l',
      ';': 'semicolon',
      "'": 'quote',
      'enter': 'enter',
      'shift': 'shift',
      'z': 'z', 'x': 'x', 'c': 'c', 'v': 'v', 'b': 'b',
      'n': 'n', 'm': 'm',
      ',': 'comma',
      '.': 'period',
      '/': 'slash',
      'ctrl': 'control',
      'meta': 'meta',
      'alt': 'alt',
      ' ': ' ',
      'escape': 'escape',
      'f1': 'f1', 'f2': 'f2', 'f3': 'f3', 'f4': 'f4', 'f5': 'f5',
      'f6': 'f6', 'f7': 'f7', 'f8': 'f8', 'f9': 'f9', 'f10': 'f10',
      'f11': 'f11', 'f12': 'f12',
    };
    return map[keyValue.toLowerCase()] || keyValue.toLowerCase();
  }, []);

  const getKeyClass = useCallback((keyValue: string, isModifier?: boolean) => {
    const normalized = normalizeKeyCode(keyValue);
    const isTarget = targetKey !== undefined && (
      targetKey.toLowerCase() === normalized ||
      (targetKey === '\n' && normalized === 'enter') ||
      (targetKey === ' ' && normalized === ' ') ||
      (targetKey === '\t' && normalized === 'tab')
    );
    const isPressed = getPressedState(normalized);

    const baseClass = 'flex items-center justify-center rounded-md font-medium transition-all duration-75 select-none cursor-default border shadow-sm';

    if (isModifier) {
      const modifierKey = normalized === 'shift' ? 'shift' :
        normalized === 'control' ? 'ctrl' :
        normalized === 'alt' ? 'alt' :
        normalized === 'meta' ? 'meta' : null;
      
      const isActive = modifierKey && modifierState[modifierKey as keyof typeof modifierState];

      if (isPressed || isActive) {
        return `${baseClass} bg-indigo-500 text-white border-indigo-600 scale-[0.98] shadow-inner`;
      }
      return `${baseClass} bg-gray-100 text-gray-600 border-gray-200 hover:bg-gray-150`;
    }

    if (isTarget) {
      return `${baseClass} bg-blue-500 text-white border-blue-600 ring-2 ring-blue-300 scale-105 z-10`;
    }
    if (isPressed) {
      return `${baseClass} bg-emerald-400 text-white border-emerald-500 scale-95 shadow-inner`;
    }
    return `${baseClass} bg-white text-gray-700 border-gray-200 hover:bg-gray-50`;
  }, [targetKey, getPressedState, modifierState, normalizeKeyCode]);

  const Key = useCallback(({ label, width = 'w-8', keyValue, isModifier }: { label: string; width?: string; keyValue: string; isModifier?: boolean }) => {
    const normalized = normalizeKeyCode(keyValue);
    const isPressed = getPressedState(normalized);

    return (
      <motion.div
        className={`${getKeyClass(keyValue, isModifier)} ${width} h-9 text-xs`}
        animate={isPressed ? { scale: 0.95, y: 2 } : { scale: 1, y: 0 }}
        transition={{ duration: 0.05, ease: 'easeOut' }}
        whileTap={isModifier ? {} : { scale: 0.95 }}
      >
        {label}
      </motion.div>
    );
  }, [getKeyClass, getPressedState, normalizeKeyCode]);

  const ModifierIndicator = useCallback(({ label, active, code }: { label: string; active: boolean; code: string }) => (
    <div className="flex items-center gap-2 px-2 py-1">
      <div className={`w-2 h-2 rounded-full transition-all duration-100 ${active ? 'bg-emerald-400 shadow-sm shadow-emerald-400' : 'bg-gray-300'}`} />
      <span className={`text-xs font-medium transition-colors duration-100 ${active ? 'text-emerald-600' : 'text-gray-400'}`}>
        {label}
      </span>
    </div>
  ), []);

  return (
    <div className="p-3 bg-gray-50/50">
      <div className="flex items-center justify-between px-2 py-1 mb-2">
        <div className="flex items-center gap-1">
          <ModifierIndicator label="Shift" active={modifierState.shift} code="shift" />
          <ModifierIndicator label="Ctrl" active={modifierState.ctrl} code="control" />
          <ModifierIndicator label="Alt" active={modifierState.alt} code="alt" />
          <ModifierIndicator label="Caps" active={capsLockActive} code="capslock" />
        </div>
        <div className="text-[10px] text-gray-400">
          {mappingLatency < 5 ? '⚡' : '⏱'} {mappingLatency.toFixed(1)}ms
        </div>
      </div>

      <div className="flex flex-col gap-1 p-2 rounded-lg bg-white shadow-sm border border-gray-100">
        <div className="flex gap-0.5">
          <Key label="Esc" width="w-10" keyValue="escape" />
          <div className="w-2" />
          <Key label="F1" width="w-8" keyValue="f1" />
          <Key label="F2" width="w-8" keyValue="f2" />
          <Key label="F3" width="w-8" keyValue="f3" />
          <Key label="F4" width="w-8" keyValue="f4" />
          <div className="w-1" />
          <Key label="F5" width="w-8" keyValue="f5" />
          <Key label="F6" width="w-8" keyValue="f6" />
          <Key label="F7" width="w-8" keyValue="f7" />
          <Key label="F8" width="w-8" keyValue="f8" />
          <div className="w-1" />
          <Key label="F9" width="w-8" keyValue="f9" />
          <Key label="F10" width="w-8" keyValue="f10" />
          <Key label="F11" width="w-8" keyValue="f11" />
          <Key label="F12" width="w-8" keyValue="f12" />
        </div>

        <div className="border-t border-gray-200 my-1" />

        <div className="flex gap-0.5">
          <Key label="~" width="w-8" keyValue="`" />
          <Key label="!" width="w-8" keyValue="1" />
          <Key label="@" width="w-8" keyValue="2" />
          <Key label="#" width="w-8" keyValue="3" />
          <Key label="$" width="w-8" keyValue="4" />
          <Key label="%" width="w-8" keyValue="5" />
          <Key label="^" width="w-8" keyValue="6" />
          <Key label="&" width="w-8" keyValue="7" />
          <Key label="*" width="w-8" keyValue="8" />
          <Key label="(" width="w-8" keyValue="9" />
          <Key label=")" width="w-8" keyValue="0" />
          <Key label="_" width="w-8" keyValue="-" />
          <Key label="+" width="w-8" keyValue="=" />
          <Key label="⌫" width="w-14" keyValue="backspace" />
        </div>

        <div className="flex gap-0.5">
          <Key label="Tab" width="w-12" keyValue="tab" />
          <Key label="Q" width="w-9" keyValue="q" />
          <Key label="W" width="w-9" keyValue="w" />
          <Key label="E" width="w-9" keyValue="e" />
          <Key label="R" width="w-9" keyValue="r" />
          <Key label="T" width="w-9" keyValue="t" />
          <Key label="Y" width="w-9" keyValue="y" />
          <Key label="U" width="w-9" keyValue="u" />
          <Key label="I" width="w-9" keyValue="i" />
          <Key label="O" width="w-9" keyValue="o" />
          <Key label="P" width="w-9" keyValue="p" />
          <Key label="{" width="w-9" keyValue="[" />
          <Key label="}" width="w-9" keyValue="]" />
          <Key label="|" width="w-10" keyValue="\\" />
        </div>

        <div className="flex gap-0.5">
          <Key label="Caps" width="w-14" keyValue="capslock" />
          <Key label="A" width="w-9" keyValue="a" />
          <Key label="S" width="w-9" keyValue="s" />
          <Key label="D" width="w-9" keyValue="d" />
          <Key label="F" width="w-9" keyValue="f" />
          <Key label="G" width="w-9" keyValue="g" />
          <Key label="H" width="w-9" keyValue="h" />
          <Key label="J" width="w-9" keyValue="j" />
          <Key label="K" width="w-9" keyValue="k" />
          <Key label="L" width="w-9" keyValue="l" />
          <Key label=":" width="w-9" keyValue=";" />
          <Key label='"' width="w-9" keyValue="'" />
          <Key label="Enter" width="w-14" keyValue="enter" />
        </div>

        <div className="flex gap-0.5">
          <Key label="Shift" width="w-16" keyValue="shift" isModifier />
          <Key label="Z" width="w-9" keyValue="z" />
          <Key label="X" width="w-9" keyValue="x" />
          <Key label="C" width="w-9" keyValue="c" />
          <Key label="V" width="w-9" keyValue="v" />
          <Key label="B" width="w-9" keyValue="b" />
          <Key label="N" width="w-9" keyValue="n" />
          <Key label="M" width="w-9" keyValue="m" />
          <Key label="<" width="w-9" keyValue="," />
          <Key label=">" width="w-9" keyValue="." />
          <Key label="?" width="w-9" keyValue="/" />
          <Key label="Shift" width="w-16" keyValue="shift" isModifier />
        </div>

        <div className="flex gap-0.5 justify-center">
          <Key label="Ctrl" width="w-12" keyValue="ctrl" isModifier />
          <Key label="Win" width="w-10" keyValue="meta" isModifier />
          <Key label="Alt" width="w-10" keyValue="alt" isModifier />
          <Key label="" width="w-48" keyValue=" " />
          <Key label="Alt" width="w-10" keyValue="alt" isModifier />
          <Key label="Ctrl" width="w-12" keyValue="ctrl" isModifier />
        </div>
      </div>
    </div>
  );
};

export default VirtualKeyboard;

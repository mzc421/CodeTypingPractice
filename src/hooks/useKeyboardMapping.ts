import { useState, useEffect, useCallback, useRef } from 'react';
import {
  ModifierState,
  DEFAULT_MODIFIER_STATE,
  getModifierStateFromEvent,
  getVirtualKeyCodeFromEvent,
  KEY_DEFINITIONS,
  FUNCTION_KEYS,
} from '../types/keyboard';

interface ActiveKey {
  code: string;
  displayValue: string;
  timestamp: number;
}

interface KeyMappingConfig {
  [key: string]: { physicalKey: string; displayValue: string; modifiers?: Partial<ModifierState> };
}

export function useKeyboardMapping() {
  const [pressedKeys, setPressedKeys] = useState<Set<string>>(new Set());
  const [modifierState, setModifierState] = useState<ModifierState>(DEFAULT_MODIFIER_STATE);
  const [activeKeys, setActiveKeys] = useState<Map<string, ActiveKey>>(new Map());
  const [customMappings, setCustomMappings] = useState<KeyMappingConfig>({});
  const [capsLockActive, setCapsLockActive] = useState(false);
  const [lastPhysicalEvent, setLastPhysicalEvent] = useState<{ key: string; type: 'down' | 'up'; time: number } | null>(null);
  const [mappingLatency, setMappingLatency] = useState<number>(0);

  const eventTimestamps = useRef<Map<string, number>>(new Map());

  const normalizeKeyCode = useCallback((code: string): string => {
    const normalized = code.toLowerCase()
      .replace('left', '')
      .replace('right', '')
      .replace('key', '')
      .replace('digit', '')
      .replace('numpad', 'numpad_');

    if (normalized.includes('shift')) return 'shift';
    if (normalized.includes('control')) return 'ctrl';
    if (normalized.includes('alt')) return 'alt';
    if (normalized.includes('meta')) return 'meta';
    if (normalized === ' ') return ' ';
    if (normalized === 'backspace') return 'backspace';
    if (normalized === 'enter') return 'enter';
    if (normalized === 'tab') return 'tab';
    if (normalized === 'capslock') return 'capslock';
    if (normalized === 'escape') return 'escape';
    if (normalized.startsWith('f') && normalized.length <= 3) return normalized;

    return normalized;
  }, []);

  const getDisplayValue = useCallback((code: string, modifiers: ModifierState): string => {
    const keyDef = [...KEY_DEFINITIONS, ...FUNCTION_KEYS].find(k => k.code.toLowerCase() === code.toLowerCase());

    if (!keyDef) return code;

    const hasShift = modifiers.shift || capsLockActive;

    if (hasShift && keyDef.displayLabel !== keyDef.label) {
      return keyDef.displayLabel;
    }

    return keyDef.label;
  }, [capsLockActive]);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    const startTime = performance.now();
    const code = e.code || e.key;
    const normalizedCode = normalizeKeyCode(code);
    const modifiers = getModifierStateFromEvent(e);

    if (e.key === 'CapsLock') {
      setCapsLockActive(prev => !prev);
      return;
    }

    setModifierState(modifiers);

    setPressedKeys(prev => {
      const newSet = new Set(prev);
      newSet.add(normalizedCode);
      return newSet;
    });

    const displayValue = getDisplayValue(code, modifiers);

    setActiveKeys(prev => {
      const newMap = new Map(prev);
      newMap.set(normalizedCode, {
        code: normalizedCode,
        displayValue,
        timestamp: Date.now(),
      });
      return newMap;
    });

    eventTimestamps.current.set(code, startTime);

    setLastPhysicalEvent({
      key: code,
      type: 'down',
      time: Date.now(),
    });

    setMappingLatency(performance.now() - startTime);
  }, [normalizeKeyCode, getDisplayValue]);

  const handleKeyUp = useCallback((e: KeyboardEvent) => {
    const code = e.code || e.key;
    const normalizedCode = normalizeKeyCode(code);
    const modifiers = getModifierStateFromEvent(e);

    setModifierState(modifiers);

    setPressedKeys(prev => {
      const newSet = new Set(prev);
      newSet.delete(normalizedCode);
      return newSet;
    });

    setActiveKeys(prev => {
      const newMap = new Map(prev);
      newMap.delete(normalizedCode);
      return newMap;
    });

    eventTimestamps.current.delete(code);

    setLastPhysicalEvent({
      key: code,
      type: 'up',
      time: Date.now(),
    });
  }, [normalizeKeyCode]);

  const handleKeyPress = useCallback((e: KeyboardEvent) => {
    setLastPhysicalEvent({
      key: e.key,
      type: 'down',
      time: Date.now(),
    });
  }, []);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    window.addEventListener('keypress', handleKeyPress);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('keypress', handleKeyPress);
    };
  }, [handleKeyDown, handleKeyUp, handleKeyPress]);

  const getPressedState = useCallback((keyValue: string): boolean => {
    const normalized = keyValue.toLowerCase();
    return pressedKeys.has(normalized);
  }, [pressedKeys]);

  const getActiveModifiers = useCallback((): ModifierState => {
    return modifierState;
  }, [modifierState]);

  const getActiveKeyDisplay = useCallback((keyValue: string): string | null => {
    const normalized = keyValue.toLowerCase();
    const activeKey = activeKeys.get(normalized);
    return activeKey?.displayValue || null;
  }, [activeKeys]);

  const addCustomMapping = useCallback((combination: string, virtualKey: string, displayValue: string) => {
    setCustomMappings(prev => ({
      ...prev,
      [combination]: {
        physicalKey: virtualKey,
        displayValue,
      },
    }));
  }, []);

  const removeCustomMapping = useCallback((combination: string) => {
    setCustomMappings(prev => {
      const newMappings = { ...prev };
      delete newMappings[combination];
      return newMappings;
    });
  }, []);

  const resetMappings = useCallback(() => {
    setCustomMappings({});
  }, []);

  return {
    pressedKeys,
    modifierState,
    activeKeys,
    customMappings,
    capsLockActive,
    lastPhysicalEvent,
    mappingLatency,
    getPressedState,
    getActiveModifiers,
    getActiveKeyDisplay,
    addCustomMapping,
    removeCustomMapping,
    resetMappings,
  };
}

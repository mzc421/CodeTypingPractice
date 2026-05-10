export interface KeyDefinition {
  code: string;
  label: string;
  displayLabel: string;
  width?: string;
  row: number;
}

export interface ModifierState {
  shift: boolean;
  ctrl: boolean;
  alt: boolean;
  meta: boolean;
}

export interface PhysicalToVirtualMapping {
  physicalKey: string;
  modifiers: ModifierState;
  virtualKeyCode: string;
  displayValue: string;
}

export interface VirtualToPhysicalMapping {
  virtualKeyCode: string;
  physicalKey: string;
  requiredModifiers: string[];
}

export interface KeyMappingConfig {
  mappings: Map<string, PhysicalToVirtualMapping>;
  reverseMappings: Map<string, VirtualToPhysicalMapping>;
}

export const DEFAULT_MODIFIER_STATE: ModifierState = {
  shift: false,
  ctrl: false,
  alt: false,
  meta: false,
};

export const KEY_DEFINITIONS: KeyDefinition[] = [
  // Row 0 - Number row
  { code: 'Backquote', label: '`', displayLabel: '~', width: 'w-8', row: 0 },
  { code: 'Digit1', label: '1', displayLabel: '!', width: 'w-8', row: 0 },
  { code: 'Digit2', label: '2', displayLabel: '@', width: 'w-8', row: 0 },
  { code: 'Digit3', label: '3', displayLabel: '#', width: 'w-8', row: 0 },
  { code: 'Digit4', label: '4', displayLabel: '$', width: 'w-8', row: 0 },
  { code: 'Digit5', label: '5', displayLabel: '%', width: 'w-8', row: 0 },
  { code: 'Digit6', label: '6', displayLabel: '^', width: 'w-8', row: 0 },
  { code: 'Digit7', label: '7', displayLabel: '&', width: 'w-8', row: 0 },
  { code: 'Digit8', label: '8', displayLabel: '*', width: 'w-8', row: 0 },
  { code: 'Digit9', label: '9', displayLabel: '(', width: 'w-8', row: 0 },
  { code: 'Digit0', label: '0', displayLabel: ')', width: 'w-8', row: 0 },
  { code: 'Minus', label: '-', displayLabel: '_', width: 'w-8', row: 0 },
  { code: 'Equal', label: '=', displayLabel: '+', width: 'w-8', row: 0 },
  { code: 'Backspace', label: 'Backspace', displayLabel: '⌫', width: 'w-14', row: 0 },

  // Row 1 - QWERTY row
  { code: 'Tab', label: 'Tab', displayLabel: 'Tab', width: 'w-10', row: 1 },
  { code: 'KeyQ', label: 'Q', displayLabel: 'Q', width: 'w-8', row: 1 },
  { code: 'KeyW', label: 'W', displayLabel: 'W', width: 'w-8', row: 1 },
  { code: 'KeyE', label: 'E', displayLabel: 'E', width: 'w-8', row: 1 },
  { code: 'KeyR', label: 'R', displayLabel: 'R', width: 'w-8', row: 1 },
  { code: 'KeyT', label: 'T', displayLabel: 'T', width: 'w-8', row: 1 },
  { code: 'KeyY', label: 'Y', displayLabel: 'Y', width: 'w-8', row: 1 },
  { code: 'KeyU', label: 'U', displayLabel: 'U', width: 'w-8', row: 1 },
  { code: 'KeyI', label: 'I', displayLabel: 'I', width: 'w-8', row: 1 },
  { code: 'KeyO', label: 'O', displayLabel: 'O', width: 'w-8', row: 1 },
  { code: 'KeyP', label: 'P', displayLabel: 'P', width: 'w-8', row: 1 },
  { code: 'BracketLeft', label: '[', displayLabel: '{', width: 'w-8', row: 1 },
  { code: 'BracketRight', label: ']', displayLabel: '}', width: 'w-8', row: 1 },
  { code: 'Backslash', label: '\\', displayLabel: '|', width: 'w-10', row: 1 },

  // Row 2 - ASDF row
  { code: 'CapsLock', label: 'Caps', displayLabel: 'Caps', width: 'w-12', row: 2 },
  { code: 'KeyA', label: 'A', displayLabel: 'A', width: 'w-8', row: 2 },
  { code: 'KeyS', label: 'S', displayLabel: 'S', width: 'w-8', row: 2 },
  { code: 'KeyD', label: 'D', displayLabel: 'D', width: 'w-8', row: 2 },
  { code: 'KeyF', label: 'F', displayLabel: 'F', width: 'w-8', row: 2 },
  { code: 'KeyG', label: 'G', displayLabel: 'G', width: 'w-8', row: 2 },
  { code: 'KeyH', label: 'H', displayLabel: 'H', width: 'w-8', row: 2 },
  { code: 'KeyJ', label: 'J', displayLabel: 'J', width: 'w-8', row: 2 },
  { code: 'KeyK', label: 'K', displayLabel: 'K', width: 'w-8', row: 2 },
  { code: 'KeyL', label: 'L', displayLabel: 'L', width: 'w-8', row: 2 },
  { code: 'Semicolon', label: ';', displayLabel: ':', width: 'w-8', row: 2 },
  { code: 'Quote', label: "'", displayLabel: '"', width: 'w-8', row: 2 },
  { code: 'Enter', label: 'Enter', displayLabel: 'Enter', width: 'w-14', row: 2 },

  // Row 3 - ZXCV row
  { code: 'ShiftLeft', label: 'Shift', displayLabel: 'Shift', width: 'w-14', row: 3 },
  { code: 'KeyZ', label: 'Z', displayLabel: 'Z', width: 'w-8', row: 3 },
  { code: 'KeyX', label: 'X', displayLabel: 'X', width: 'w-8', row: 3 },
  { code: 'KeyC', label: 'C', displayLabel: 'C', width: 'w-8', row: 3 },
  { code: 'KeyV', label: 'V', displayLabel: 'V', width: 'w-8', row: 3 },
  { code: 'KeyB', label: 'B', displayLabel: 'B', width: 'w-8', row: 3 },
  { code: 'KeyN', label: 'N', displayLabel: 'N', width: 'w-8', row: 3 },
  { code: 'KeyM', label: 'M', displayLabel: 'M', width: 'w-8', row: 3 },
  { code: 'Comma', label: ',', displayLabel: '<', width: 'w-8', row: 3 },
  { code: 'Period', label: '.', displayLabel: '>', width: 'w-8', row: 3 },
  { code: 'Slash', label: '/', displayLabel: '?', width: 'w-8', row: 3 },
  { code: 'ShiftRight', label: 'Shift', displayLabel: 'Shift', width: 'w-16', row: 3 },

  // Row 4 - Bottom row
  { code: 'ControlLeft', label: 'Ctrl', displayLabel: 'Ctrl', width: 'w-10', row: 4 },
  { code: 'MetaLeft', label: 'Win', displayLabel: 'Win', width: 'w-8', row: 4 },
  { code: 'AltLeft', label: 'Alt', displayLabel: 'Alt', width: 'w-8', row: 4 },
  { code: 'Space', label: 'Space', displayLabel: 'Space', width: 'w-32', row: 4 },
  { code: 'AltRight', label: 'Alt', displayLabel: 'Alt', width: 'w-8', row: 4 },
  { code: 'ControlRight', label: 'Ctrl', displayLabel: 'Ctrl', width: 'w-10', row: 4 },
];

export const FUNCTION_KEYS: KeyDefinition[] = [
  { code: 'Escape', label: 'Esc', displayLabel: 'Esc', width: 'w-8', row: -1 },
  { code: 'F1', label: 'F1', displayLabel: 'F1', width: 'w-10', row: -1 },
  { code: 'F2', label: 'F2', displayLabel: 'F2', width: 'w-10', row: -1 },
  { code: 'F3', label: 'F3', displayLabel: 'F3', width: 'w-10', row: -1 },
  { code: 'F4', label: 'F4', displayLabel: 'F4', width: 'w-10', row: -1 },
  { code: 'F5', label: 'F5', displayLabel: 'F5', width: 'w-10', row: -1 },
  { code: 'F6', label: 'F6', displayLabel: 'F6', width: 'w-10', row: -1 },
  { code: 'F7', label: 'F7', displayLabel: 'F7', width: 'w-10', row: -1 },
  { code: 'F8', label: 'F8', displayLabel: 'F8', width: 'w-10', row: -1 },
  { code: 'F9', label: 'F9', displayLabel: 'F9', width: 'w-10', row: -1 },
  { code: 'F10', label: 'F10', displayLabel: 'F10', width: 'w-10', row: -1 },
  { code: 'F11', label: 'F11', displayLabel: 'F11', width: 'w-10', row: -1 },
  { code: 'F12', label: 'F12', displayLabel: 'F12', width: 'w-10', row: -1 },
];

export const MODIFIER_CODES = ['ShiftLeft', 'ShiftRight', 'ControlLeft', 'ControlRight', 'AltLeft', 'AltRight', 'MetaLeft', 'MetaRight'];

export function getModifierStateFromEvent(e: KeyboardEvent): ModifierState {
  return {
    shift: e.shiftKey,
    ctrl: e.ctrlKey,
    alt: e.altKey,
    meta: e.metaKey,
  };
}

export function modifierStateToString(modifiers: ModifierState): string {
  const parts: string[] = [];
  if (modifiers.ctrl) parts.push('Ctrl');
  if (modifiers.alt) parts.push('Alt');
  if (modifiers.shift) parts.push('Shift');
  if (modifiers.meta) parts.push('Meta');
  return parts.join('+');
}

export function getVirtualKeyCodeFromEvent(e: KeyboardEvent): string {
  return e.code || e.key;
}

export type KeyRole = 'digit' | 'operator' | 'equals' | 'clear';

export type Key = {
  label: string;
  role: KeyRole;
  span?: number;
  value?: string;
};

export const BASIC_KEYSET: Key[][] = [
  [
    { label: 'AC', role: 'clear' },
    { label: '( )', role: 'operator' },
    { label: '%', role: 'operator' },
    { label: '÷', role: 'operator' },
  ],
  [
    { label: '7', role: 'digit' },
    { label: '8', role: 'digit' },
    { label: '9', role: 'digit' },
    { label: '×', role: 'operator' },
  ],
  [
    { label: '4', role: 'digit' },
    { label: '5', role: 'digit' },
    { label: '6', role: 'digit' },
    { label: '−', role: 'operator' },
  ],
  [
    { label: '1', role: 'digit' },
    { label: '2', role: 'digit' },
    { label: '3', role: 'digit' },
    { label: '+', role: 'operator' },
  ],
  [
    { label: '0', role: 'digit' },
    { label: ',', role: 'digit' },
    { label: '⌫', role: 'clear' },
    { label: '=', role: 'equals' },
  ],
];

export const EXTENDED_KEYSET: Key[][] = [
  [
    { label: '(', role: 'operator' },
    { label: ')', role: 'operator' },
  ],
  [
    { label: 'x²', role: 'operator', value: '^2' },
    { label: '√', role: 'operator', value: '√(' },
  ],
  [
    { label: 'xʸ', role: 'operator', value: '^' },
    { label: '1/x', role: 'operator', value: '1÷(' },
  ],
  [
    { label: 'π', role: 'digit' },
    { label: 'e', role: 'digit' },
  ],
];
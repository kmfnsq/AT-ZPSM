import { Pressable, StyleSheet, Text } from 'react-native';

import type { Key, KeyRole } from '../keys';

type CalculatorKeyProps = {
  item: Key;
  onPress: (label: string) => void;
};

export function CalculatorKey({ item, onPress }: CalculatorKeyProps) {
  return (
    <Pressable
      onPress={() => onPress(item.label)}
      style={({ pressed }) => [
        styles.key,
        ROLE_VIEW[item.role],
        { flex: item.span ?? 1 },
        pressed && styles.keyPressed,
      ]}
    >
      <Text style={[styles.keyText, ROLE_TEXT[item.role]]}>{item.label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  key: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
  },
  keyPressed: {
    opacity: 0.6,
  },
  keyText: {
    fontSize: 22,
  },
  digitKey: {
    backgroundColor: '#252c35',
  },
  digitText: {
    color: '#e6edf3',
  },
  operatorKey: {
    backgroundColor: '#17363b',
  },
  operatorText: {
    color: '#7fd6da',
    fontWeight: '600',
  },
  equalsKey: {
    backgroundColor: '#4fc3c8',
  },
  equalsText: {
    color: '#062a2c',
    fontWeight: '700',
  },
  clearKey: {
    backgroundColor: '#442523',
  },
  clearText: {
    color: '#ffb4a9',
    fontWeight: '600',
  },
});


const ROLE_VIEW: Record<KeyRole, object> = {
  digit: styles.digitKey,
  operator: styles.operatorKey,
  equals: styles.equalsKey,
  clear: styles.clearKey,
};

const ROLE_TEXT: Record<KeyRole, object> = {
  digit: styles.digitText,
  operator: styles.operatorText,
  equals: styles.equalsText,
  clear: styles.clearText,
};
import { StyleSheet, View } from 'react-native';

import type { Key } from '../keys';
import { CalculatorKey } from './CalculatorKey';

export const GAP = 10;

type KeypadProps = {
  keys: Key[][];
  onPress: (label: string) => void;
};

export function Keypad({ keys, onPress }: KeypadProps) {
  const columns = keys[0].reduce((sum, item) => sum + (item.span ?? 1), 0);

  return (
    <View style={[styles.keypad, { flex: columns }]}>
      {keys.map((row, rowIndex) => (
        <View key={rowIndex} style={styles.row}>
          {row.map((item) => (
            <CalculatorKey key={item.label} item={item} onPress={onPress} />
          ))}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  keypad: {
    gap: GAP,
  },
  row: {
    flex: 1,
    flexDirection: 'row',
    gap: GAP,
  },
});
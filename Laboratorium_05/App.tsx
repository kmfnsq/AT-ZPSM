import { type ComponentRef, useRef, useState } from 'react';
import { ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import { CalculatorKey } from './src/components/CalculatorKey';
import { BASIC_KEYSET, EXTENDED_KEYSET, type Key } from './src/keys';

const INSERTS: Record<string, string> = {
  'x²': '^2',
  '√': '√(',
  'xʸ': '^',
  '1/x': '1÷(',
};

const GAP = 10;

function nextParenthesis(expression: string): string {
  const openCount = expression.split('(').length - expression.split(')').length;
  const canClose = openCount > 0 && /[0-9)%]$/.test(expression);
  return canClose ? ')' : '(';
}

export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <CalculatorScreen />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

function CalculatorScreen() {
  const [expression, setExpression] = useState('');

  const { width, height } = useWindowDimensions();
  const landscape = width > height;

  function append(symbol: string): void {
    setExpression((previous) => previous + symbol);
  }

  function handlePress(label: string): void {
    switch (label) {
      case 'AC':
        setExpression('');
        break;
      case '⌫':
        setExpression((previous) => previous.slice(0, -1));
        break;
      case '( )':
        setExpression((previous) => previous + nextParenthesis(previous));
        break;
      default:
        append(INSERTS[label] ?? label);
    }
  }

  return (
    <View style={[styles.calculator, landscape && styles.calculatorLandscape]}>
      <Display value={expression || '0'} compact={landscape} />
 
      <View style={landscape ? styles.rowLayout : styles.columnLayout}>
        <Keypad rows={BASIC_KEYSET} onKeyPress={handlePress} />
        {landscape && <Keypad rows={EXTENDED_KEYSET} onKeyPress={handlePress} />}
      </View>
    </View>
  );
}

type KeypadProps = {
  rows: Key[][];
  onKeyPress: (label: string) => void;
};

// Jedna siatka dla obu bloków: dzieli listę klawiszy na rzędy po `columns` sztuk.
function Keypad({ rows, onKeyPress }: KeypadProps) {
  const columns = rows[0].reduce((sum, key) => sum + (key.span ?? 1), 0);
 
  return (
    <View style={[styles.keypad, { flex: columns }]}>
      {rows.map((row) => (
        <View key={row[0].label} style={styles.buttonRow}>
          {row.map((key) => (
            <CalculatorKey key={key.label} item={key} onPress={onKeyPress} />
          ))}
        </View>
      ))}
    </View>
  );
}

type DisplayProps = {
  value: string;
  compact: boolean;
};

function Display({ value, compact }: DisplayProps) {
  const scrollRef = useRef<ComponentRef<typeof ScrollView>>(null);
 
  return (
    <View style={[styles.display, compact && styles.displayCompact]}>
      <ScrollView
        ref={scrollRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.displayContent}
        
        onContentSizeChange={() => scrollRef.current?.scrollToEnd({ animated: false })}
      >
        <Text style={styles.displayText}>{value}</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  calculator: {
    flex: 1,
    paddingHorizontal: 23,
    paddingVertical: 16,
    gap: GAP,
  },
  calculatorLandscape: {
    paddingVertical: 8,
  },
  columnLayout: {
    flex: 1,
    gap: GAP,
  },
  rowLayout: {
    flex: 1,
    flexDirection: 'row',
    gap: GAP,
  },
  display: {
    minHeight: 82,
    justifyContent: 'center',
    backgroundColor: '#f4f5f7',
    borderRadius: 12,
    paddingHorizontal: 14,
  },
  displayCompact: {
    minHeight: 54,
  },
  displayContent: {
    flexGrow: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  displayText: {
    color: '#1a3a5c',
    fontSize: 36,
    textAlign: 'right',
  },
  keypad: {
    gap: GAP,
  },
  buttonRow: {
    flex: 1,
    flexDirection: 'row',
    gap: GAP,
  },
});
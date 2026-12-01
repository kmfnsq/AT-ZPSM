import { type ComponentRef, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

type Key = {
  label: string;
  value?: string;
};

const BASIC_KEYSET: Key[] = [
  { label: 'AC' }, { label: '( )' }, { label: '%' }, { label: '÷' },
  { label: '7' }, { label: '8' }, { label: '9' }, { label: '×' },
  { label: '4' }, { label: '5' }, { label: '6' }, { label: '−' },
  { label: '1' }, { label: '2' }, { label: '3' }, { label: '+' },
  { label: '0' }, { label: ',' }, { label: '⌫' }, { label: '=' },
];

const EXTENDED_KEYSET: Key[] = [
  { label: '(' }, { label: ')' },
  { label: 'x²', value: '^2' }, { label: '√', value: '√(' },
  { label: 'xʸ', value: '^' }, { label: '1/x', value: '1÷(' },
  { label: 'π' }, { label: 'e' },
];

// Jeden wspólny odstęp dla całego ekranu kalkulatora.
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

  function handlePress(key: Key): void {
    switch (key.label) {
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
        append(key.value ?? key.label);
    }
  }

  return (
    <View style={[styles.calculator, landscape && styles.calculatorLandscape]}>
      <Display value={expression || '0'} compact={landscape} />

      <View style={landscape ? styles.rowLayout : styles.columnLayout}>
        <Keypad keys={BASIC_KEYSET} columns={4} onKeyPress={handlePress} />
        {landscape && <Keypad keys={EXTENDED_KEYSET} columns={2} onKeyPress={handlePress} />}
      </View>
    </View>
  );
}

type KeypadProps = {
  keys: Key[];
  columns: number;
  onKeyPress: (key: Key) => void;
};

// Jedna siatka dla obu bloków: dzieli listę klawiszy na rzędy po `columns` sztuk.
function Keypad({ keys, columns, onKeyPress }: KeypadProps) {
  const rows: Key[][] = [];
  for (let i = 0; i < keys.length; i += columns) {
    rows.push(keys.slice(i, i + columns));
  }

  return (
    <View style={[styles.keypad, { flex: columns }]}>
      {rows.map((row) => (
        <View key={row[0].label} style={styles.buttonRow}>
          {row.map((key) => (
            <CalcButton key={key.label} label={key.label} onPress={() => onKeyPress(key)} />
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

type CalcButtonProps = {
  label: string;
  onPress: () => void;
};

function CalcButton({ label, onPress }: CalcButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.calcButton, pressed && styles.calcButtonPressed]}
    >
      <Text style={styles.calcButtonText}>{label}</Text>
    </Pressable>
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
  calcButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#eceff3',
    borderRadius: 12,
  },
  calcButtonPressed: {
    opacity: 0.6,
  },
  calcButtonText: {
    color: '#1a3a5c',
    fontSize: 22,
  },
});
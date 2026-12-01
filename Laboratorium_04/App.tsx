import { type ComponentRef, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

const KEY_ROWS = [
  ['AC', '( )', '%', '÷'],
  ['7', '8', '9', '×'],
  ['4', '5', '6', '−'],
  ['1', '2', '3', '+'],
  ['0', ',', '⌫', '='],
];

// Jeden wspólny odstęp dla całego ekranu kalkulatora.
const GAP = 10;

function whichParanthesisToUse(expression: string): string {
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

  function append(symbol: string): void {
    setExpression((previous) => previous + symbol);
  }

  function handlePress(key: string): void {
    switch (key) {
      case 'AC':
        setExpression('');
        break;
      case '⌫':
        setExpression((previous) => previous.slice(0, -1));
        break;
      case '( )':
        setExpression((previous) => previous + whichParanthesisToUse(previous));
        break;
      default:
        append(key);
    }
  }

  return (
    <View style={styles.calculator}>
      <Display value={expression || '0'} />

      <View style={styles.keypad}>
        {KEY_ROWS.map((row) => (
          <View key={row.join()} style={styles.buttonRow}>
            {row.map((key) => (
              <CalcButton key={key} label={key} onPress={() => handlePress(key)} />
            ))}
          </View>
        ))}
      </View>
    </View>
  );
}

type DisplayProps = {
  value: string;
};

function Display({ value }: DisplayProps) {
  const scrollRef = useRef<ComponentRef<typeof ScrollView>>(null);

  return (
    <View style={styles.display}>
      <ScrollView
        ref={scrollRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.displayContent}
        
        // Po dopisaniu znaku pokazujemy koniec wyrażenia.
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
  display: {
    minHeight: 82,
    justifyContent: 'center',
    backgroundColor: '#f4f5f7',
    borderRadius: 12,
    paddingHorizontal: 14,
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
    flex: 1,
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
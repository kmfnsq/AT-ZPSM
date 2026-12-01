import { type ComponentRef, useRef, useState } from 'react';
import { ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import { GAP, Keypad } from './src/components/Keypad';
import { BASIC_KEYSET, EXTENDED_KEYSET} from './src/keys';

import * as SplashScreen from 'expo-splash-screen';

import { evaluate } from './src/logic/evaluate';

SplashScreen.preventAutoHideAsync();
SplashScreen.setOptions({ duration: 400, fade: true });

const INSERTS: Record<string, string> = {
  'x²': '^2',
  '√': '√(',
  'xʸ': '^',
  '1/x': '1÷(',
};

function nextParenthesis(expression: string): string {
  const openCount = expression.split('(').length - expression.split(')').length;
  const canClose = openCount > 0 && /[0-9)%πe]$/.test(expression);
  return canClose ? ')' : '(';
}

function formatResult(result: number): string {
  return String(Number(result.toPrecision(15))).replace('.', ',').replace(/-/g, '−');
}

export default function App() {
  SplashScreen.hideAsync();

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

  function showResult(): void {
    try {
      const result = evaluate(expression);
      if (Number.isFinite(result)) {
        setExpression(formatResult(result));
      }
    } catch {}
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
      case '=':
        showResult();
        break;
      default:
        append(INSERTS[label] ?? label);
    }
  }

  return (
    <View style={[styles.calculator, landscape && styles.calculatorLandscape]}>
      <Display value={expression || '0'} compact={landscape} />
 
      <View style={landscape ? styles.rowLayout : styles.columnLayout}>
        <Keypad keys={BASIC_KEYSET} onPress={handlePress} />
        {landscape && <Keypad keys={EXTENDED_KEYSET} onPress={handlePress} />}
      </View>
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
});
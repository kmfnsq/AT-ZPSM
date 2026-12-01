import { type ComponentRef, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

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
    setExpression(expression + symbol);
  }

  return (
    <View style={styles.calculator}>
      <Display value={expression || '0'} />

      <View style={styles.buttonRow}>
        <CalcButton label="7" onPress={() => append('7')} />
        <CalcButton label="8" onPress={() => append('8')} />
        <CalcButton label="9" onPress={() => append('9')} />
        <CalcButton label="/" onPress={() => append('/')} />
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
    paddingTop: 16,
    gap: 10,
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
  buttonRow: {
    flexDirection: 'row',
    gap: 9,
  },
  calcButton: {
    flex: 1,
    aspectRatio: 1,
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
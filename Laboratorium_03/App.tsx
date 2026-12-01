import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

function NameCard() {
  return (
    <View style={styles.card}>
      <Text style={styles.cardText}>Miłosz Fedorczak</Text>
      <Text style={styles.cardSubtitle}>
        Zaawansowane programowanie systemów mobilnych
      </Text>
    </View>
  );
}

export default function App() {
  const [visible, setVisible] = useState(true);

  const toggleCard = () => {
    console.log('Naciśnięto przycisk');
    setVisible(!visible);
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
        <View style={styles.content}>

          <Pressable onPress={toggleCard} style={styles.button}>
            <Text style={styles.buttonLabel}>{visible ? 'Hide' : 'Show'}</Text>
          </Pressable>

          {visible && <NameCard/>}
        
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    flex: 1,
    backgroundColor: `#fff`,
    alignItems: `center`,
    paddingHorizontal: 17,
    gap: 10,
    justifyContent: `center`,
    flexDirection: `column`,
  },
  button: {
    alignSelf: 'center',
    backgroundColor: '#1a3a5c',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 24,
  },
  buttonLabel: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  card: {
    backgroundColor: '#e8f4f6',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  cardText: {
    color: '#00585c',
    fontSize: 18,
  },
  cardSubtitle: {
    color: '#6b7280',
    fontSize: 14,
    textAlign: 'center',
    marginTop: 4,
  },
});
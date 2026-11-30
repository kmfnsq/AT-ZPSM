import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text>Header</Text>
      </View>

      <View style={styles.content}>
        <Text>area</Text>
      </View>

      <View style={styles.footer}>
        <Text>Footer</Text>
      </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    height: 80,
    backgroundColor: `#90caf9`,
    alignItems: `center`,
    justifyContent: `center`,
  },
  content: {
    flex: 1,
    backgroundColor: `#fff`,
    alignItems: `center`,
    justifyContent: `center`,
  },
  footer: {
    height: 60,
    backgroundColor: `#a5d6a7`,
    alignItems: `center`,
    justifyContent: `center`,
  },
});

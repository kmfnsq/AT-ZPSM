import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Header</Text>
      </View>

      <View style={styles.content}>
          <View style={styles.box}><Text style={styles.calcBtnText}>A</Text></View>
          <View style={styles.box}><Text style={styles.calcBtnText}>B</Text></View>
          <View style={styles.box}><Text style={styles.calcBtnText}>C</Text></View>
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
    backgroundColor: '#fff',
  },
  header: {
    height: 80,
    backgroundColor: `#1a3a5c`,
    alignItems: `flex-start`,
    justifyContent: `center`,
    paddingHorizontal: 12,
  },
  headerText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    justifyContent: `flex-start`,
  },
  content: {
    flex: 1,
    backgroundColor: `#fff`,
    alignItems: `center`,
    paddingHorizontal: 17,
    gap: 10,
    justifyContent: `space-between`,
    flexDirection: `row`,
  },
  box: {
    flex: 1,
    aspectRatio: 1,
    borderRadius: 12,
    width: 100,
    height: 100,
    backgroundColor: `#e8f4f6`,
    alignItems: `center`,
    justifyContent: `center`,
  },
  calcBtnText: {
    color: '#00585c',
    fontSize: 30,
    fontWeight: 'bold',
  },
  footer: {
    height: 72,
    backgroundColor: `#a5d6a7`,
    alignItems: `center`,
    justifyContent: `flex-start`,
    paddingTop: 10,
    paddingHorizontal: 12,
  },
});
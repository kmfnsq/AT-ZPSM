import { useNavigation } from '@react-navigation/native';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { TESTS } from '../data/tests';
import type { HomeNavigation } from '../navigation/types';

export default function HomeScreen() {
  const navigation = useNavigation<HomeNavigation>();
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      <FlatList
        data={TESTS}
        keyExtractor={(test) => test.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <Pressable
            style={styles.item}
            onPress={() => navigation.navigate('Quiz', { testId: item.id })}
          >
            <Text style={styles.name}>{item.name}</Text>
            <Text>{item.description}</Text>
            <Text style={styles.count}>Liczba zadań: {item.numberOfTasks}</Text>
          </Pressable>
        )}
      />
      <Pressable
        style={[styles.footer, { paddingBottom: 18 + insets.bottom }]}
        onPress={() => navigation.navigate('Results')}
      >
        <Text style={styles.footerText}>Zobacz wyniki</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  list: { padding: 16, gap: 12 },
  item: { padding: 16, borderRadius: 8, backgroundColor: '#fff', gap: 4 },
  name: { fontSize: 18, fontWeight: '600' },
  count: { color: '#555' },
  footer: { paddingTop: 18, alignItems: 'center', backgroundColor: '#1f4e8c' },
  footerText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});
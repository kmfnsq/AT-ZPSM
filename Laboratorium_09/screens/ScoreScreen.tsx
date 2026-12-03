import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { findTest } from '../data/tests';
import type { HomeStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<HomeStackParamList, 'Score'>;

export default function ScoreScreen({ route, navigation }: Props) {
  const { testId, score, total } = route.params;
  const test = findTest(testId);

  return (
    <View style={styles.container}>
      <Text style={styles.score}>
        {score} / {total}
      </Text>
      <Text style={styles.testName}>{test?.name ?? ''}</Text>

      <Pressable onPress={() => navigation.popToTop()}>
        <Text style={styles.link}>Wróć do listy testów</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
  score: { fontSize: 56, fontWeight: '800', color: '#1f3a5f' },
  testName: { fontSize: 16, color: '#555', marginBottom: 16 },
  link: { fontSize: 14, color: '#0b6e6e' },
});
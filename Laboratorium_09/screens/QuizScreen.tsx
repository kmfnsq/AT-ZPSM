import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { StyleSheet, Text, View } from 'react-native';

import { findTest } from '../data/tests';
import type { HomeStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<HomeStackParamList, 'Quiz'>;

export default function QuizScreen({ route }: Props) {
  const test = findTest(route.params.testId);

  return (
    <View style={styles.container}>
      <Text style={styles.name}>{test ? test.name : 'Nie znaleziono testu'}</Text>
      <Text>testId: {route.params.testId}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 8 },
  name: { fontSize: 18, fontWeight: '600' },
});
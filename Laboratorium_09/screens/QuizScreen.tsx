import { useIsFocused } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { getTasks } from '../data/tasks';
import type { Task } from '../data/tasks';
import { findTest } from '../data/tests';
import type { HomeStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<HomeStackParamList, 'Quiz'>;

export default function QuizScreen({ route, navigation }: Props) {
  const { testId } = route.params;
  const test = findTest(testId);
  const tasks = getTasks(testId);
  const focused = useIsFocused();

  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [remaining, setRemaining] = useState(tasks[0]?.duration ?? 0);

  const task: Task | undefined = tasks[index];

  function advance(gained: number) {
    const total = score + gained;

    if (index + 1 >= tasks.length) {
      navigation.replace('Score', { testId, score: total, total: tasks.length });
      return;
    }

    setScore(total);
    setIndex(index + 1);
    setRemaining(tasks[index + 1].duration);
  }

  useEffect(() => {
    if (!task || !focused) return;

    const timer = setInterval(() => {
      setRemaining((left) => (left <= 0 ? 0 : left - 1));
    }, 1000);

    return () => clearInterval(timer);
  }, [index, task, focused]);

  useEffect(() => {
    if (task && remaining === 0) advance(0);
  }, [remaining]);

  if (!test) {
    return (
      <View style={styles.center}>
        <Text style={styles.name}>Nie znaleziono testu</Text>
      </View>
    );
  }

  if (!task) {
    return (
      <View style={styles.center}>
        <Text style={styles.name}>Ten test nie ma jeszcze pytań</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.meta}>
        <Text style={styles.metaText}>
          {test.name} · {index + 1} z {tasks.length}
        </Text>
        <Text style={styles.metaText}>{remaining} s</Text>
      </View>

      <Text style={styles.question}>{task.question}</Text>

      {task.answers.map((answer) => (
        <Pressable
          key={answer.content}
          style={styles.answer}
          onPress={() => advance(answer.isCorrect ? 1 : 0)}
        >
          <Text style={styles.answerText}>{answer.content}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  name: { fontSize: 18, fontWeight: '600' },
  container: { flex: 1, padding: 16, gap: 12 },
  meta: { flexDirection: 'row', justifyContent: 'space-between' },
  metaText: { fontSize: 12, color: '#666' },
  question: { fontSize: 20, fontWeight: '500', color: '#1f3a5f', marginBottom: 8 },
  answer: {
    padding: 14,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#c5ced9',
    backgroundColor: '#fff',
  },
  answerText: { fontSize: 14, color: '#1f3a5f' },
});
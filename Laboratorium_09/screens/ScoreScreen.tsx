import React, { useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { saveResult } from '../storage/storage';

export default function ScoreScreen({ route, navigation }: any) {
  const { nick, score, total, type } = route.params ?? {};
  const savedRef = useRef(false);

  useEffect(() => {
    if (savedRef.current) {
      return;
    }
    savedRef.current = true;
    saveResult({
      nick: nick ?? '',
      score: Number(score ?? 0),
      total: Number(total ?? 0),
      type: type ?? '',
    });
  }, [nick, score, total, type]);

  return (
    <View style={styles.container}>
      <Text style={styles.score}>
        {score}/{total}
      </Text>
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Results')}
      >
        <Text style={styles.buttonText}>Lista wyników</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  score: {
    fontSize: 32,
    fontWeight: '700',
    marginBottom: 24,
  },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    backgroundColor: '#1e3a8a',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
});
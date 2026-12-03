import React, { useCallback, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  RefreshControl,
  StyleSheet,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Result } from '../data/results';
import { getResults } from '../storage/storage';

function ResultRow({ result }: { result: Result }) {
  return (
    <View style={styles.row}>
      <View style={styles.rowLeft}>
        <Text style={styles.nick}>{result.nick}</Text>
        <Text style={styles.meta}>
          {result.type} · {result.date}
        </Text>
      </View>
      <Text style={styles.ratio}>
        {result.score}/{result.total}
      </Text>
    </View>
  );
}

export default function ResultsScreen() {
  const [results, setResults] = useState<Result[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  const loadResults = useCallback(async () => {
    const data = await getResults();
    setResults(data);
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadResults();
    }, [loadResults]),
  );

  const refresh = useCallback(async () => {
    setRefreshing(true);
    try {
      await loadResults();
    } finally {
      setRefreshing(false);
    }
  }, [loadResults]);

  return (
    <FlatList
      style={styles.list}
      contentContainerStyle={
        results.length === 0 ? styles.emptyContainer : styles.listContent
      }
      data={results}
      keyExtractor={(item) => item.id}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={refresh} />
      }
      ListEmptyComponent={
        <Text style={styles.emptyText}>Nie ma jeszcze żadnych wyników.</Text>
      }
      renderItem={({ item }) => <ResultRow result={item} />}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    flex: 1,
    backgroundColor: '#f3f4f6',
  },
  listContent: {
    padding: 16,
    gap: 10,
  },
  emptyContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  emptyText: {
    fontSize: 16,
    color: '#4b5563',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#ffffff',
    padding: 14,
    borderRadius: 10,
  },
  rowLeft: {
    gap: 4,
  },
  nick: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  meta: {
    fontSize: 13,
    color: '#6b7280',
  },
  ratio: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1e3a8a',
  },
});
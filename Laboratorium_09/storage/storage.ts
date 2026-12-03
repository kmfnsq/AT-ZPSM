import AsyncStorage from '@react-native-async-storage/async-storage';
import { Result } from '../data/results';

const TERMS_KEY = '@terms_accepted';
const RESULTS_KEY = '@results';

export async function hasAcceptedTerms(): Promise<boolean> {
  const value = await AsyncStorage.getItem(TERMS_KEY);
  return value === 'true';
}

export async function acceptTerms(): Promise<void> {
  await AsyncStorage.setItem(TERMS_KEY, 'true');
}

export async function getResults(): Promise<Result[]> {
  const raw = await AsyncStorage.getItem(RESULTS_KEY);
  if (!raw) {
    return [];
  }
  const parsed: unknown = JSON.parse(raw);
  return Array.isArray(parsed) ? (parsed as Result[]) : [];
}

export async function saveResult(
  entry: Omit<Result, 'id' | 'date'>,
): Promise<Result> {
  const existing = await getResults();
  const today = new Date().toISOString().slice(0, 10);
  const newResult: Result = {
    ...entry,
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
    date: today,
  };
  const updated = [newResult, ...existing];
  await AsyncStorage.setItem(RESULTS_KEY, JSON.stringify(updated));
  return newResult;
}